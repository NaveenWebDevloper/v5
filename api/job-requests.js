import { GridFSBucket, ObjectId } from 'mongodb';
import nodemailer from 'nodemailer';
import { getDb } from './_lib/db.js';
import { readJsonBody, requireAdmin } from './_lib/auth.js';
import { USA_OFFICE_ADDRESS } from '../src/data/companyInfo.js';

const MAX_RESUME_SIZE = 3 * 1024 * 1024;
const RESUME_TYPES = {
  pdf: {
    contentType: 'application/pdf',
    matches: (buffer) => buffer.subarray(0, 5).toString('ascii') === '%PDF-'
  },
  doc: {
    contentType: 'application/msword',
    matches: (buffer) => buffer.subarray(0, 8).toString('hex') === 'd0cf11e0a1b11ae1'
  },
  docx: {
    contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    matches: (buffer) => buffer.subarray(0, 4).toString('hex') === '504b0304'
  }
};

function cleanFileName(value) {
  const baseName = String(value || 'resume').replace(/\\/g, '/').split('/').pop();
  return baseName
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/[^\p{L}\p{N}._ -]/gu, '_')
    .trim()
    .slice(0, 160) || 'resume';
}

function parseResumeFile(file) {
  if (!file) return null;
  if (typeof file !== 'object' || typeof file.data !== 'string' || typeof file.fileName !== 'string') {
    throw new Error('The resume file upload is invalid. Please choose the file again.');
  }

  const fileName = cleanFileName(file.fileName);
  const extension = fileName.split('.').pop().toLowerCase();
  const type = RESUME_TYPES[extension];
  if (!type) {
    throw new Error('Please upload a PDF, DOC, or DOCX resume.');
  }
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(file.data) || file.data.length % 4 !== 0) {
    throw new Error('The resume file upload is invalid. Please choose the file again.');
  }

  const estimatedSize = Math.floor((file.data.length * 3) / 4) - (file.data.endsWith('==') ? 2 : file.data.endsWith('=') ? 1 : 0);
  if (estimatedSize > MAX_RESUME_SIZE) {
    throw new Error('Resume files must be 3 MB or smaller.');
  }

  const buffer = Buffer.from(file.data, 'base64');
  if (!buffer.length || buffer.length > MAX_RESUME_SIZE || buffer.toString('base64') !== file.data) {
    throw new Error('The resume file upload is invalid or exceeds the 3 MB limit.');
  }
  if (!type.matches(buffer)) {
    throw new Error('The file contents do not match a valid PDF, DOC, or DOCX resume.');
  }

  return { fileName, contentType: type.contentType, buffer };
}

function validLinkedInUrl(value) {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function getTransporter() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) return null;
  const port = Number(process.env.SMTP_PORT || 465);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

function saveToGridFS(bucket, file, requestId) {
  return new Promise((resolve, reject) => {
    const upload = bucket.openUploadStream(file.fileName, {
      metadata: {
        applicationId: requestId,
        originalFileName: file.fileName,
        contentType: file.contentType
      }
    });
    upload.once('error', reject);
    upload.once('finish', () => resolve(upload.id));
    upload.end(file.buffer);
  });
}

async function notifyAdmin(db, application, file, requestId) {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn('Job application saved, but SMTP is not configured; admin notification was not sent.');
    return 'not_configured';
  }

  const admin = await db.collection('admins').findOne({}, { projection: { email: 1 } });
  const toEmail = process.env.JOB_APPLICATION_TO_EMAIL ||
    process.env.ENQUIRY_TO_EMAIL ||
    admin?.email ||
    process.env.ADMIN_DEFAULT_EMAIL ||
    'hr@v5tech.ai';
  const text = [
    'New job application from the V5 Tech Innovations website',
    '-------------------------------------------------------',
    `Name: ${application.name}`,
    `Email: ${application.email}`,
    `Phone: ${application.phone}`,
    `Role: ${application.role}`,
    `Preferred location: ${application.preferredLocation}`,
    `LinkedIn profile: ${application.linkedinUrl || application.resumeUrl || 'Not provided'}`,
    `Resume file: ${file?.fileName || 'Not provided'}`,
    `Application ID: ${requestId.toString()}`
  ].join('\n');

  await transporter.sendMail({
    from: process.env.JOB_APPLICATION_FROM_EMAIL || process.env.ENQUIRY_FROM_EMAIL ||
      `"V5 Tech Website" <${process.env.SMTP_USER}>`,
    to: toEmail,
    replyTo: application.email,
    subject: `New Job Application - ${application.role} - ${application.name}`,
    text,
    ...(file ? {
      attachments: [{
        filename: file.fileName,
        content: file.buffer,
        contentType: file.contentType
      }]
    } : {})
  });
  return 'sent';
}

export default async function handler(req, res) {
  try {
    const db = await getDb();
    const collection = db.collection('job_requests');
    const bucket = new GridFSBucket(db, { bucketName: 'job_resumes' });

    if (req.method === 'POST') {
      const body = readJsonBody(req);
      const name = String(body.fullName || body.name || '').trim();
      const email = String(body.email || '').trim();
      const phone = String(body.phone || '').trim();
      const role = String(body.role || '').trim();
      const preferredLocation = String(body.preferredLocation || '').trim();
      const linkedinUrl = String(body.linkedinUrl || body.resumeUrl || '').trim();

      if (!name || !email || !phone || !role) {
        return res.status(400).json({ ok: false, error: 'Please complete all required fields.' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
      }
      if (!validLinkedInUrl(linkedinUrl)) {
        return res.status(400).json({ ok: false, error: 'Please enter a valid LinkedIn profile URL.' });
      }

      let resumeFile;
      try {
        resumeFile = parseResumeFile(body.resumeFile);
      } catch (error) {
        return res.status(400).json({ ok: false, error: error.message });
      }
      if (!resumeFile) {
        return res.status(400).json({ ok: false, error: 'Please upload your resume.' });
      }

      const requestId = new ObjectId();
      let gridFileId = null;
      try {
        if (resumeFile) {
          gridFileId = await saveToGridFS(bucket, resumeFile, requestId);
        }

        const application = {
          _id: requestId,
          name,
          email,
          phone,
          role,
          preferredLocation: preferredLocation || USA_OFFICE_ADDRESS,
          linkedinUrl,
          resumeFile: gridFileId ? {
            id: gridFileId.toString(),
            fileName: resumeFile.fileName,
            contentType: resumeFile.contentType,
            size: resumeFile.buffer.length
          } : null,
          status: 'New',
          notes: '',
          emailNotificationStatus: 'pending',
          createdAt: new Date()
        };
        await collection.insertOne(application);

        let emailNotificationStatus = 'not_configured';
        try {
          emailNotificationStatus = await notifyAdmin(db, application, resumeFile, requestId);
        } catch (mailError) {
          emailNotificationStatus = 'failed';
          console.error('Job application email notification failed:', mailError);
        }
        await collection.updateOne(
          { _id: requestId },
          { $set: { emailNotificationStatus } }
        ).catch((updateError) => console.error('Unable to save job application email status:', updateError));

        return res.status(201).json({
          ok: true,
          id: requestId.toString(),
          message: 'Thank you for applying to V5 Tech Innovations. Our HR team will review your application.'
        });
      } catch (error) {
        if (gridFileId) {
          await bucket.delete(gridFileId).catch((deleteError) => {
            console.error('Unable to clean up an incomplete resume upload:', deleteError);
          });
        }
        throw error;
      }
    }

    const admin = requireAdmin(req, res);
    if (!admin) return;

    if (req.method === 'GET') {
      const list = await collection.find({}).sort({ createdAt: -1 }).toArray();
      return res.status(200).json({
        ok: true,
        requests: list.map((item) => ({ ...item, id: item._id.toString() }))
      });
    }

    if (req.method === 'PATCH') {
      const body = readJsonBody(req);
      const id = String(body.id || '').trim();
      if (!ObjectId.isValid(id)) {
        return res.status(400).json({ ok: false, error: 'Valid request ID is required.' });
      }
      const updates = {};
      if (body.status !== undefined) updates.status = String(body.status).trim();
      if (body.notes !== undefined) updates.notes = String(body.notes);

      await collection.updateOne({ _id: new ObjectId(id) }, { $set: updates });
      return res.status(200).json({ ok: true });
    }

    if (req.method === 'DELETE') {
      const id = String(req.query?.id || readJsonBody(req).id || '').trim();
      if (!ObjectId.isValid(id)) {
        return res.status(400).json({ ok: false, error: 'Valid request ID is required.' });
      }
      const request = await collection.findOneAndDelete({ _id: new ObjectId(id) });
      if (request?.resumeFile?.id && ObjectId.isValid(request.resumeFile.id)) {
        await bucket.delete(new ObjectId(request.resumeFile.id)).catch((error) => {
          console.error('Unable to delete the stored resume file:', error);
        });
      }
      return res.status(200).json({ ok: true });
    }

    res.setHeader('Allow', 'GET, POST, PATCH, DELETE');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    console.error('Job requests API error:', err);
    return res.status(500).json({ ok: false, error: err.message || 'Server error.' });
  }
}
