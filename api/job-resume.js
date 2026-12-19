import { GridFSBucket, ObjectId } from 'mongodb';
import { getDb } from './_lib/db.js';
import { requireAdmin } from './_lib/auth.js';

function safeDownloadName(value) {
  return String(value || 'resume')
    .replace(/[\r\n\u0000-\u001f\u007f]/g, '_')
    .replace(/["\\]/g, '_')
    .slice(0, 160) || 'resume';
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const admin = requireAdmin(req, res);
  if (!admin) return;

  try {
    const requestId = String(req.query?.id || '').trim();
    if (!ObjectId.isValid(requestId)) {
      return res.status(400).json({ ok: false, error: 'Valid application ID is required.' });
    }

    const db = await getDb();
    const application = await db.collection('job_requests').findOne({ _id: new ObjectId(requestId) });
    const resumeId = application?.resumeFile?.id;
    if (!resumeId || !ObjectId.isValid(resumeId)) {
      return res.status(404).json({ ok: false, error: 'No resume file is attached to this application.' });
    }

    const fileId = new ObjectId(resumeId);
    const file = await db.collection('job_resumes.files').findOne({ _id: fileId });
    if (!file) {
      return res.status(404).json({ ok: false, error: 'The resume file could not be found.' });
    }

    const fileName = safeDownloadName(application.resumeFile.fileName || file.filename);
    const asciiFileName = fileName.replace(/[^\x20-\x7e]/g, '_');
    const contentType = application.resumeFile.contentType || 'application/octet-stream';
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', String(file.length));
    res.setHeader('Content-Disposition', `attachment; filename="${asciiFileName}"; filename*=UTF-8''${encodeURIComponent(fileName)}`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'private, no-store');

    const download = new GridFSBucket(db, { bucketName: 'job_resumes' }).openDownloadStream(fileId);
    download.on('error', (error) => {
      console.error('Resume download failed:', error);
      if (!res.headersSent) {
        res.status(500).json({ ok: false, error: 'Unable to download the resume file.' });
      } else {
        res.destroy(error);
      }
    });
    download.pipe(res);
  } catch (error) {
    console.error('Resume download API error:', error);
    if (!res.headersSent) {
      return res.status(500).json({ ok: false, error: 'Unable to download the resume file.' });
    }
    res.destroy(error);
  }
}
