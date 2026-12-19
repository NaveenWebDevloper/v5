import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useServices } from '../../context/ServicesContext.jsx';
import { SERVICE_ICON_OPTIONS } from '../../components/ServiceIcon.jsx';
import { jobApplyLink, jobDetailPath, slugifyJobKey } from '../../data/jobLinks.js';
import {
  DEFAULT_JOB_LOCATIONS,
  normalizeJobLocations,
  withCurrentLocation
} from '../../data/jobLocations.js';

const SERVICE_STATUSES = ['New', 'In Progress', 'Contacted', 'Closed'];
const JOB_STATUSES = ['New', 'Shortlisted', 'Interviewing', 'Rejected', 'Hired'];

let locationItemSeq = 0;
function makeLocationItems(values) {
  return (Array.isArray(values) ? values : DEFAULT_JOB_LOCATIONS).map((value) => ({
    id: `loc-${++locationItemSeq}`,
    value: String(value || ''),
    originalValue: String(value || '')
  }));
}

function blankJobForm(defaultLocation = DEFAULT_JOB_LOCATIONS[0]) {
  return {
    title: '',
    slug: '',
    location: defaultLocation,
    type: 'Full-Time',
    shortDescription: '',
    longDescription: '',
    skills: '',
    isActive: true
  };
}

function blankServiceForm(nextOrder = 1) {
  return {
    name: '',
    slug: '',
    cardTitle: '',
    shortDescription: '',
    heroTitlePrefix: 'Discover',
    heroAccent: '',
    heroLead: '',
    icon: 'sparkles',
    tags: '',
    features: [{ title: '', description: '' }],
    detailLink: '',
    displayOrder: nextOrder,
    featured: false,
    isActive: true
  };
}

function formatDate(val) {
  if (!val) return '—';
  try {
    return new Date(val).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    return String(val);
  }
}

function downloadCsv(filename, rows, headers) {
  const escape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [
    headers.map((h) => escape(h.label)).join(','),
    ...rows.map((r) => headers.map((h) => escape(h.value ? h.value(r) : r[h.key])).join(','))
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { refresh: refreshServices } = useServices();
  const [admin, setAdmin] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [activeTab, setActiveTab] = useState('service-requests');

  const [serviceRequests, setServiceRequests] = useState([]);
  const [jobRequests, setJobRequests] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Job form state
  const [editingJobId, setEditingJobId] = useState(null);
  const [jobForm, setJobForm] = useState(blankJobForm);
  const [jobMsg, setJobMsg] = useState('');
  const [jobLinkMsg, setJobLinkMsg] = useState('');

  // Location options are managed here and shared with the careers page.
  const [jobLocations, setJobLocations] = useState([...DEFAULT_JOB_LOCATIONS]);
  const [locationItems, setLocationItems] = useState(() => makeLocationItems(DEFAULT_JOB_LOCATIONS));
  const [newLocation, setNewLocation] = useState('');
  const [locationMsg, setLocationMsg] = useState('');
  const [locationSaving, setLocationSaving] = useState(false);

  // Credentials form state
  const [credForm, setCredForm] = useState({
    newName: '',
    newEmail: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [credError, setCredError] = useState('');
  const [credSuccess, setCredSuccess] = useState('');

  // Service catalogue state. The public context only contains visible
  // services, so the admin view loads the full catalogue separately.
  const [catalogServices, setCatalogServices] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [showHiddenServices, setShowHiddenServices] = useState(true);
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [serviceForm, setServiceForm] = useState(() => blankServiceForm(1));
  const [serviceMsg, setServiceMsg] = useState('');
  const [serviceError, setServiceError] = useState('');
  const [serviceSaving, setServiceSaving] = useState(false);

  const loadServiceCatalog = useCallback(async () => {
    try {
      // `all=1` is only honoured for a signed-in admin; public callers still
      // receive active services only.
      const resp = await fetch('/api/services?all=1', { credentials: 'same-origin' });
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.ok && Array.isArray(data.services)) {
        setCatalogServices(data.services);
      }
    } catch (err) {
      console.error('Error loading service catalogue:', err);
    } finally {
      setCatalogLoading(false);
    }
  }, []);

  const loadAllData = useCallback(async () => {
    try {
      const [srRes, jrRes, jobsRes] = await Promise.all([
        fetch('/api/service-requests'),
        fetch('/api/job-requests'),
        fetch('/api/jobs?all=1')
      ]);
      const [srData, jrData, jobsData] = await Promise.all([
        srRes.json(),
        jrRes.json(),
        jobsRes.json()
      ]);
      if (srData.ok) setServiceRequests(srData.requests || []);
      if (jrData.ok) setJobRequests(jrData.requests || []);
      if (jobsData.ok) setJobs(jobsData.jobs || []);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    }
    await loadServiceCatalog();
  }, [loadServiceCatalog]);

  const loadJobLocations = useCallback(async () => {
    try {
      const resp = await fetch('/api/job-locations');
      const data = await resp.json().catch(() => ({}));
      if (resp.ok && data.ok && Array.isArray(data.locations)) {
        setJobLocations(data.locations);
        setLocationItems(makeLocationItems(data.locations));
      }
    } catch (err) {
      console.error('Error loading job locations:', err);
    }
  }, []);

  const updateServiceField = (field, value) => {
    setServiceForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateServiceFeature = (index, field, value) => {
    setServiceForm((prev) => ({
      ...prev,
      features: prev.features.map((feature, i) =>
        i === index ? { ...feature, [field]: value } : feature
      )
    }));
  };

  const addServiceFeature = () => {
    setServiceForm((prev) => ({
      ...prev,
      features: [...prev.features, { title: '', description: '' }]
    }));
  };

  const removeServiceFeature = (index) => {
    setServiceForm((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index)
    }));
  };

  const resetServiceForm = () => {
    setEditingServiceId(null);
    setServiceForm(blankServiceForm(catalogServices.length + 1));
    setServiceMsg('');
    setServiceError('');
  };

  const openServiceForEdit = (service) => {
    setEditingServiceId(service.id);
    setServiceForm({
      name: service.name || '',
      slug: service.slug || '',
      cardTitle: service.cardTitle || '',
      shortDescription: service.shortDescription || '',
      heroTitlePrefix: service.heroTitlePrefix || 'Discover',
      heroAccent: service.heroAccent || '',
      heroLead: service.heroLead || '',
      icon: service.icon || 'sparkles',
      tags: Array.isArray(service.tags) ? service.tags.join(', ') : '',
      features:
        Array.isArray(service.features) && service.features.length
          ? service.features.map((feature) => ({
              title: feature.title || '',
              description: feature.description || ''
            }))
          : [{ title: '', description: '' }],
      detailLink: service.detailLink || '',
      displayOrder: Number.isFinite(Number(service.displayOrder))
        ? Number(service.displayOrder)
        : 0,
      featured: Boolean(service.featured),
      isActive: service.isActive !== false
    });
    setServiceMsg('');
    setServiceError('');
    setActiveTab('services');
  };

  const handleServiceSubmit = async (e) => {
    e.preventDefault();
    setServiceError('');
    setServiceMsg('');
    if (!serviceForm.name.trim()) {
      setServiceError('Please enter a service name.');
      return;
    }

    const payload = {
      ...serviceForm,
      displayOrder: Number(serviceForm.displayOrder) || 0,
      features: serviceForm.features.filter((feature) => feature.title.trim())
    };

    setServiceSaving(true);
    try {
      const resp = await fetch('/api/services', {
        method: editingServiceId ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          editingServiceId ? { ...payload, id: editingServiceId } : payload
        )
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        setServiceError(data.error || 'Unable to save the service.');
        return;
      }
      setServiceMsg(editingServiceId ? 'Service updated.' : 'Service created successfully.');
      resetServiceForm();
      await Promise.all([refreshServices(), loadServiceCatalog()]);
    } catch {
      setServiceError('Network error while saving the service. Please try again.');
    } finally {
      setServiceSaving(false);
    }
  };

  const toggleServiceActive = async (service) => {
    try {
      const resp = await fetch('/api/services', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: service.id, isActive: service.isActive === false })
      });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        setServiceError(data.error || 'Unable to update service visibility.');
        return;
      }
      setServiceMsg(
        service.isActive === false
          ? `${service.name} is visible on the website again.`
          : `${service.name} is hidden from the website.`
      );
      await Promise.all([refreshServices(), loadServiceCatalog()]);
    } catch (err) {
      console.error('Error updating service:', err);
    }
  };

  const deleteServiceRecord = async (id) => {
    if (!window.confirm('Delete this service? It will be removed from the website.')) return;
    try {
      const resp = await fetch(`/api/services?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok || !data.ok) {
        setServiceError(data.error || 'Unable to delete the service.');
        return;
      }
      if (editingServiceId === id) resetServiceForm();
      await Promise.all([refreshServices(), loadServiceCatalog()]);
    } catch (err) {
      console.error('Error deleting service:', err);
    }
  };

  useEffect(() => {
    fetch('/api/admin/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data || !data.ok) {
          navigate('/admin/login', { replace: true });
          return;
        }
        setAdmin(data.admin);
        setCredForm((prev) => ({
          ...prev,
          newName: data.admin.name || '',
          newEmail: data.admin.email || ''
        }));
        setLoadingAuth(false);
        loadAllData();
        loadJobLocations();
      })
      .catch(() => navigate('/admin/login', { replace: true }));
  }, [navigate, loadAllData, loadJobLocations]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    navigate('/admin/login', { replace: true });
  };

  const updateServiceStatus = async (id, status) => {
    await fetch('/api/service-requests', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status })
    });
    setServiceRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const deleteServiceRequest = async (id) => {
    if (!window.confirm('Delete this service request?')) return;
    await fetch(`/api/service-requests?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    setServiceRequests((prev) => prev.filter((r) => r.id !== id));
  };

  const updateJobRequestStatus = async (id, status) => {
    await fetch('/api/job-requests', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status })
    });
    setJobRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const deleteJobRequest = async (id) => {
    if (!window.confirm('Delete this job application?')) return;
    await fetch(`/api/job-requests?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    setJobRequests((prev) => prev.filter((r) => r.id !== id));
  };

  const copyJobApplyLink = async (job) => {
    const link = jobApplyLink(job);
    if (!link) return;
    try {
      await navigator.clipboard.writeText(link);
      setJobLinkMsg(`Copied apply link for ${job.title}.`);
    } catch {
      window.prompt('Copy this job apply link:', link);
      setJobLinkMsg(`Copy the link shown for ${job.title}.`);
    }
    window.setTimeout(() => setJobLinkMsg(''), 2500);
  };

  const updateLocationItem = (id, value) => {
    setLocationItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, value } : item))
    );
    setLocationMsg('');
  };

  const removeLocationItem = (id) => {
    setLocationItems((prev) => prev.filter((item) => item.id !== id));
    setLocationMsg('');
  };

  const addLocationItem = (e) => {
    e.preventDefault();
    const value = newLocation.trim().replace(/\s+/g, ' ');
    if (!value) return;
    if (locationItems.some((item) => item.value.trim().toLowerCase() === value.toLowerCase())) {
      setLocationMsg('That location is already in the list.');
      return;
    }
    setLocationItems((prev) => [
      ...prev,
      { id: `loc-${++locationItemSeq}`, value, originalValue: '' }
    ]);
    setNewLocation('');
    setLocationMsg('');
  };

  const resetLocationItems = () => {
    setLocationItems(makeLocationItems(DEFAULT_JOB_LOCATIONS));
    setNewLocation('');
    setLocationMsg('Defaults loaded. Click Save Changes to apply them.');
  };

  const saveJobLocations = async (e) => {
    e.preventDefault();
    setLocationSaving(true);
    setLocationMsg('');

    const locations = normalizeJobLocations(locationItems.map((item) => item.value));
    const renames = {};
    for (const item of locationItems) {
      const from = item.originalValue.trim();
      const to = item.value.trim().replace(/\s+/g, ' ');
      if (from && to && from !== to) renames[from] = to;
    }

    try {
      const resp = await fetch('/api/job-locations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locations, renames })
      });
      const data = await resp.json();
      if (!resp.ok || !data.ok) {
        setLocationMsg(data.error || 'Unable to save locations.');
        return;
      }
      setJobLocations(data.locations);
      setLocationItems(makeLocationItems(data.locations));
      const renamedCount = Object.keys(renames).length;
      setLocationMsg(
        `Locations saved.${renamedCount ? ` ${renamedCount} renamed location${renamedCount === 1 ? '' : 's'} updated on existing jobs.` : ''}`
      );
      loadAllData();
    } catch {
      setLocationMsg('Network error while saving locations.');
    } finally {
      setLocationSaving(false);
    }
  };

  const handleJobSubmit = async (e) => {
    e.preventDefault();
    setJobMsg('');
    const method = editingJobId ? 'PATCH' : 'POST';
    const payload = editingJobId ? { ...jobForm, id: editingJobId } : jobForm;

    const resp = await fetch('/api/jobs', {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await resp.json();
    if (!resp.ok || !data.ok) {
      setJobMsg(data.error || 'Unable to save job.');
      return;
    }

    setJobMsg(editingJobId ? 'Job updated.' : 'Job posted successfully.');
    setEditingJobId(null);
    setJobForm(blankJobForm(jobLocations[0]));
    loadAllData();
  };

  const toggleJobActive = async (job) => {
    await fetch('/api/jobs', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: job.id, isActive: !job.isActive })
    });
    setJobs((prev) => prev.map((j) => (j.id === job.id ? { ...j, isActive: !j.isActive } : j)));
  };

  const deleteJob = async (id) => {
    if (!window.confirm('Delete this job posting permanently?')) return;
    await fetch(`/api/jobs?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  const handleCredSubmit = async (e) => {
    e.preventDefault();
    setCredError('');
    setCredSuccess('');

    if (!credForm.currentPassword) {
      setCredError('Please enter your current password.');
      return;
    }
    if (credForm.newPassword && credForm.newPassword.length < 8) {
      setCredError('New password must be at least 8 characters.');
      return;
    }
    if (credForm.newPassword && credForm.newPassword !== credForm.confirmPassword) {
      setCredError('New passwords do not match.');
      return;
    }

    const resp = await fetch('/api/admin/credentials', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        currentPassword: credForm.currentPassword,
        newName: credForm.newName,
        newEmail: credForm.newEmail,
        newPassword: credForm.newPassword
      })
    });
    const data = await resp.json();
    if (!resp.ok || !data.ok) {
      setCredError(data.error || 'Unable to update credentials.');
      return;
    }

    setAdmin(data.admin);
    setCredSuccess('Credentials updated successfully.');
    setCredForm((prev) => ({
      ...prev,
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }));
  };

  const filteredServices = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return serviceRequests.filter((r) => {
      const matchStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchQ =
        !q ||
        r.name?.toLowerCase().includes(q) ||
        r.email?.toLowerCase().includes(q) ||
        r.service?.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [serviceRequests, searchTerm, statusFilter]);

  const filteredJobRequests = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return jobRequests.filter((r) => {
      const matchStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchQ =
        !q ||
        r.name?.toLowerCase().includes(q) ||
        r.email?.toLowerCase().includes(q) ||
        r.role?.toLowerCase().includes(q);
      return matchStatus && matchQ;
    });
  }, [jobRequests, searchTerm, statusFilter]);

  const hiddenServiceCount = catalogServices.filter((service) => service.isActive === false).length;

  const filteredServiceCatalog = useMemo(() => {
    const q = searchTerm.toLowerCase();
    return catalogServices.filter((service) => {
      const matchesQuery =
        !q ||
        service.name?.toLowerCase().includes(q) ||
        service.slug?.toLowerCase().includes(q);
      const matchesVisibility = showHiddenServices || service.isActive !== false;
      return matchesQuery && matchesVisibility;
    });
  }, [catalogServices, searchTerm, showHiddenServices]);

  if (loadingAuth) {
    return (
      <section className="admin-section">
        <div className="container">
          <p>Loading admin panel...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="admin-section">
      <div className="container">
        <div className="admin-topbar">
          <div>
            <p className="eyebrow" style={{ marginBottom: '6px' }}>
              <span className="eyebrow-line" aria-hidden="true"></span>
              Admin Dashboard
            </p>
            <h1 className="admin-title">Welcome, {admin?.name || 'Admin'}</h1>
            <p className="admin-subtitle">Signed in as {admin?.email}</p>
          </div>
          <div className="admin-topbar-actions">
            <button type="button" className="btn btn-outline" onClick={loadAllData}>
              Refresh
            </button>
            <button type="button" className="btn btn-primary" onClick={handleLogout}>
              Sign Out
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="admin-stats">
          <div className="admin-stat-card">
            <span className="admin-stat-label">Service Requests</span>
            <strong className="admin-stat-num">{serviceRequests.length}</strong>
          </div>
          <div className="admin-stat-card">
            <span className="admin-stat-label">Job Applications</span>
            <strong className="admin-stat-num">{jobRequests.length}</strong>
          </div>
          <div className="admin-stat-card">
            <span className="admin-stat-label">Services on Website</span>
            <strong className="admin-stat-num">
              {catalogServices.filter((service) => service.isActive !== false).length}
            </strong>
          </div>
          <div className="admin-stat-card">
            <span className="admin-stat-label">Active Job Postings</span>
            <strong className="admin-stat-num">{jobs.filter((j) => j.isActive !== false).length}</strong>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="admin-tabs" role="tablist">
          <button
            type="button"
            className={`job-filter-pill${activeTab === 'service-requests' ? ' is-active' : ''}`}
            onClick={() => {
              setActiveTab('service-requests');
              setStatusFilter('All');
              setSearchTerm('');
            }}
          >
            Service Requests ({serviceRequests.length})
          </button>
          <button
            type="button"
            className={`job-filter-pill${activeTab === 'job-requests' ? ' is-active' : ''}`}
            onClick={() => {
              setActiveTab('job-requests');
              setStatusFilter('All');
              setSearchTerm('');
            }}
          >
            Job Requests ({jobRequests.length})
          </button>
          <button
            type="button"
            className={`job-filter-pill${activeTab === 'services' ? ' is-active' : ''}`}
            onClick={() => {
              setActiveTab('services');
              setSearchTerm('');
            }}
          >
            Services ({catalogServices.length})
          </button>
          <button
            type="button"
            className={`job-filter-pill${activeTab === 'jobs' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            Post &amp; Manage Jobs ({jobs.length})
          </button>
          <button
            type="button"
            className={`job-filter-pill${activeTab === 'credentials' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('credentials')}
          >
            Account &amp; Credentials
          </button>
        </div>

        {/* Tab 1: Service Requests */}
        {activeTab === 'service-requests' && (
          <div className="admin-panel-card">
            <div className="admin-panel-toolbar">
              <input
                className="form-input admin-search"
                type="search"
                placeholder="Search by name, email, or service..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select
                className="form-input form-select admin-filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                {SERVICE_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() =>
                  downloadCsv('v5-service-requests.csv', filteredServices, [
                    { key: 'name', label: 'Name' },
                    { key: 'email', label: 'Email' },
                    { key: 'phone', label: 'Phone' },
                    { key: 'service', label: 'Service' },
                    { key: 'status', label: 'Status' },
                    { key: 'message', label: 'Message' },
                    { key: 'createdAt', label: 'Date' }
                  ])
                }
              >
                Export CSV
              </button>
            </div>

            {filteredServices.length === 0 ? (
              <p className="admin-empty">No service requests found.</p>
            ) : (
              <div className="admin-list">
                {filteredServices.map((item) => (
                  <div className="admin-item-card" key={item.id}>
                    <div className="admin-item-head">
                      <div>
                        <strong>{item.name}</strong> &middot; <span className="admin-muted">{item.email}</span> &middot;{' '}
                        <span className="admin-muted">{item.phone}</span>
                        <div className="admin-item-meta">
                          <span className="job-dept-badge">{item.service}</span>
                          <span className="admin-muted">{formatDate(item.createdAt)}</span>
                        </div>
                      </div>
                      <div className="admin-item-controls">
                        <select
                          className="form-input form-select admin-status-select"
                          value={item.status || 'New'}
                          onChange={(e) => updateServiceStatus(item.id, e.target.value)}
                        >
                          {SERVICE_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <button type="button" className="admin-del-btn" onClick={() => deleteServiceRequest(item.id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                    <p className="admin-item-body">{item.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Job Requests */}
        {activeTab === 'job-requests' && (
          <div className="admin-panel-card">
            <div className="admin-panel-toolbar">
              <input
                className="form-input admin-search"
                type="search"
                placeholder="Search by applicant name, email, or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <select
                className="form-input form-select admin-filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Statuses</option>
                {JOB_STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() =>
                  downloadCsv('v5-job-requests.csv', filteredJobRequests, [
                    { key: 'name', label: 'Name' },
                    { key: 'email', label: 'Email' },
                    { key: 'phone', label: 'Phone' },
                    { key: 'role', label: 'Role' },
                    { key: 'preferredLocation', label: 'Location' },
                    { value: (item) => item.linkedinUrl || item.resumeUrl || '', label: 'LinkedIn URL' },
                    { value: (item) => item.resumeFile?.fileName || '', label: 'Resume file' },
                    { key: 'status', label: 'Status' },
                    { key: 'createdAt', label: 'Date' }
                  ])
                }
              >
                Export CSV
              </button>
            </div>

            {filteredJobRequests.length === 0 ? (
              <p className="admin-empty">No job applications found.</p>
            ) : (
              <div className="admin-list">
                {filteredJobRequests.map((item) => (
                  <div className="admin-item-card" key={item.id}>
                    <div className="admin-item-head">
                      <div>
                        <strong>{item.name}</strong> &middot; <span className="admin-muted">{item.email}</span> &middot;{' '}
                        <span className="admin-muted">{item.phone}</span>
                        <div className="admin-item-meta">
                          <span className="job-dept-badge">{item.role}</span>
                          <span className="admin-muted">{item.preferredLocation}</span>
                          <span className="admin-muted">{formatDate(item.createdAt)}</span>
                          {item.emailNotificationStatus === 'failed' && (
                            <span className="admin-muted">Admin email notification failed</span>
                          )}
                          {item.emailNotificationStatus === 'not_configured' && (
                            <span className="admin-muted">SMTP email is not configured</span>
                          )}
                        </div>
                        {(item.resumeUrl || item.linkedinUrl) && (
                          <div style={{ marginTop: '8px' }}>
                            <a
                              className="inline-wa-link"
                              href={(item.linkedinUrl || item.resumeUrl).startsWith('http')
                                ? (item.linkedinUrl || item.resumeUrl)
                                : `https://${item.linkedinUrl || item.resumeUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.linkedinUrl ? 'View LinkedIn Profile' : 'View Resume / LinkedIn Link'}
                            </a>
                          </div>
                        )}
                        {item.resumeFile?.id && (
                          <div style={{ marginTop: '8px' }}>
                            <a
                              className="inline-wa-link"
                              href={`/api/job-resume?id=${encodeURIComponent(item.id)}`}
                            >
                              Download Resume: {item.resumeFile.fileName}
                            </a>
                          </div>
                        )}
                      </div>
                      <div className="admin-item-controls">
                        <select
                          className="form-input form-select admin-status-select"
                          value={item.status || 'New'}
                          onChange={(e) => updateJobRequestStatus(item.id, e.target.value)}
                        >
                          {JOB_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <button type="button" className="admin-del-btn" onClick={() => deleteJobRequest(item.id)}>
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab: Service catalogue */}
        {activeTab === 'services' && (
          <div className="admin-jobs-layout admin-services-layout">
            <div className="admin-panel-card">
              <h2 className="admin-card-heading">
                {editingServiceId ? 'Edit Service' : 'Create a New Service'}
              </h2>
              <p className="admin-subtitle" style={{ marginBottom: '18px' }}>
                Updates appear on the homepage, navigation, footer, enquiry form and the generated service page.
              </p>
              <form className="enquiry-form" onSubmit={handleServiceSubmit} noValidate>
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="s-name">Service Name <span className="req">*</span></label>
                    <input
                      className="form-input"
                      id="s-name"
                      required
                      placeholder="e.g. Data Analytics"
                      value={serviceForm.name}
                      onChange={(e) => updateServiceField('name', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="s-slug">URL Slug</label>
                    <input
                      className="form-input"
                      id="s-slug"
                      placeholder="data-analytics"
                      value={serviceForm.slug}
                      onChange={(e) => updateServiceField('slug', e.target.value)}
                    />
                    <p className="form-note">Page: /services/{serviceForm.slug || 'your-slug'}</p>
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="s-card-title">Spotlight / Card Title</label>
                  <input
                    className="form-input"
                    id="s-card-title"
                    placeholder="Used on featured homepage cards"
                    value={serviceForm.cardTitle}
                    onChange={(e) => updateServiceField('cardTitle', e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="s-short">Short Description</label>
                  <textarea
                    className="form-input form-textarea"
                    id="s-short"
                    rows="2"
                    placeholder="Shown on homepage cards and in navigation"
                    value={serviceForm.shortDescription}
                    onChange={(e) => updateServiceField('shortDescription', e.target.value)}
                  />
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="s-prefix">Page Title Prefix</label>
                    <input
                      className="form-input"
                      id="s-prefix"
                      placeholder="e.g. Transforming businesses through"
                      value={serviceForm.heroTitlePrefix}
                      onChange={(e) => updateServiceField('heroTitlePrefix', e.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="s-accent">Page Title Highlight</label>
                    <input
                      className="form-input"
                      id="s-accent"
                      placeholder="e.g. intelligent AI solutions"
                      value={serviceForm.heroAccent}
                      onChange={(e) => updateServiceField('heroAccent', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="s-lead">Page Introduction</label>
                  <textarea
                    className="form-input form-textarea"
                    id="s-lead"
                    rows="3"
                    placeholder="Intro paragraph on the generated service page"
                    value={serviceForm.heroLead}
                    onChange={(e) => updateServiceField('heroLead', e.target.value)}
                  />
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="s-icon">Icon</label>
                    <select
                      className="form-input form-select"
                      id="s-icon"
                      value={serviceForm.icon}
                      onChange={(e) => updateServiceField('icon', e.target.value)}
                    >
                      {SERVICE_ICON_OPTIONS.map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="s-order">Display Order</label>
                    <input
                      className="form-input"
                      id="s-order"
                      type="number"
                      value={serviceForm.displayOrder}
                      onChange={(e) => updateServiceField('displayOrder', e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="s-tags">
                    Spotlight Tags <span className="admin-muted">(comma separated)</span>
                  </label>
                  <input
                    className="form-input"
                    id="s-tags"
                    placeholder="Generative AI, RAG, Automation"
                    value={serviceForm.tags}
                    onChange={(e) => updateServiceField('tags', e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="s-link">
                    Existing Page Link <span className="admin-muted">(optional)</span>
                  </label>
                  <input
                    className="form-input"
                    id="s-link"
                    placeholder="/ai-services or https://example.com/service"
                    value={serviceForm.detailLink}
                    onChange={(e) => updateServiceField('detailLink', e.target.value)}
                  />
                  <p className="form-note">Leave blank to use the generated /services/:slug page.</p>
                </div>

                <div className="admin-feature-editor">
                  <div className="admin-feature-editor-head">
                    <h3 className="admin-card-heading">Capabilities / Features</h3>
                    <button type="button" className="btn btn-outline" onClick={addServiceFeature}>
                      Add Feature
                    </button>
                  </div>
                  {serviceForm.features.map((feature, index) => (
                    <div className="admin-feature-row" key={index}>
                      <input
                        className="form-input"
                        placeholder="Feature title"
                        value={feature.title}
                        onChange={(e) => updateServiceFeature(index, 'title', e.target.value)}
                      />
                      <input
                        className="form-input"
                        placeholder="Short description"
                        value={feature.description}
                        onChange={(e) => updateServiceFeature(index, 'description', e.target.value)}
                      />
                      <button
                        type="button"
                        className="admin-del-btn"
                        aria-label="Remove feature"
                        onClick={() => removeServiceFeature(index)}
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>

                <div className="admin-service-flags">
                  <label className="admin-check">
                    <input
                      type="checkbox"
                      checked={serviceForm.featured}
                      onChange={(e) => updateServiceField('featured', e.target.checked)}
                    />
                    Feature on homepage
                  </label>
                  <label className="admin-check">
                    <input
                      type="checkbox"
                      checked={serviceForm.isActive}
                      onChange={(e) => updateServiceField('isActive', e.target.checked)}
                    />
                    Visible on website
                  </label>
                </div>

                {serviceError && <p className="field-error" role="alert">{serviceError}</p>}
                {serviceMsg && <p className="admin-muted"><strong>{serviceMsg}</strong></p>}

                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={serviceSaving}>
                    {serviceSaving
                      ? 'Saving...'
                      : editingServiceId
                        ? 'Save Changes'
                        : 'Create Service'}
                  </button>
                  {editingServiceId && (
                    <button type="button" className="btn btn-outline" onClick={resetServiceForm}>
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="admin-panel-card">
              <div className="admin-panel-toolbar admin-services-toolbar">
                <input
                  className="form-input admin-search"
                  type="search"
                  placeholder="Search services by name or slug..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <label className="admin-check admin-show-hidden">
                  <input
                    type="checkbox"
                    checked={showHiddenServices}
                    onChange={(e) => setShowHiddenServices(e.target.checked)}
                  />
                  Show hidden ({hiddenServiceCount})
                </label>
              </div>
              <p className="admin-muted" style={{ marginTop: '-10px', marginBottom: '18px' }}>
                Hidden services stay here so you can make them visible again with Show.
              </p>
              {catalogLoading ? (
                <p className="admin-muted">Loading services...</p>
              ) : filteredServiceCatalog.length === 0 ? (
                <p className="admin-empty">
                  {showHiddenServices
                    ? 'No services found.'
                    : 'No visible services match. Enable “Show hidden” to include hidden services.'}
                </p>
              ) : (
                <div className="admin-list">
                  {filteredServiceCatalog.map((service) => (
                    <div className="admin-item-card" key={service.id || service.slug}>
                      <div className="admin-item-head">
                        <div>
                          <strong>{service.name}</strong>
                          <div className="admin-item-meta">
                            <span className="job-dept-badge">/{service.slug}</span>
                            <span className="admin-muted">Order {service.displayOrder}</span>
                            {service.featured && <span className="job-dept-badge">Featured</span>}
                            <span
                              className={`admin-service-badge${service.isActive === false ? ' is-inactive' : ''}`}
                            >
                              {service.isActive === false ? 'Hidden' : 'Visible'}
                            </span>
                          </div>
                          <p className="admin-item-body">{service.shortDescription}</p>
                          {service.detailLink && (
                            <p className="admin-muted">Links to {service.detailLink}</p>
                          )}
                        </div>
                        <div className="admin-item-controls admin-service-controls">
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '7px 12px', fontSize: '13px' }}
                            onClick={() => openServiceForEdit(service)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className={`btn ${service.isActive === false ? 'btn-primary' : 'btn-outline'}`}
                            style={{ padding: '7px 12px', fontSize: '13px' }}
                            onClick={() => toggleServiceActive(service)}
                          >
                            {service.isActive === false ? 'Show on Website' : 'Hide'}
                          </button>
                          <button
                            type="button"
                            className="admin-del-btn"
                            onClick={() => deleteServiceRecord(service.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Post & Manage Jobs */}
        {activeTab === 'jobs' && (
          <>
            <div className="admin-panel-card admin-locations-card">
              <h2 className="admin-card-heading">Location Options</h2>
              <p className="admin-muted admin-locations-intro">
                These locations are available when posting jobs and on the careers page (filters and application form).
                Renaming a location also updates existing jobs that use the old name.
              </p>
              <form onSubmit={saveJobLocations}>
                <div className="admin-location-list">
                  {locationItems.map((item, index) => (
                    <div className="admin-location-row" key={item.id}>
                      <span className="admin-location-index">{index + 1}</span>
                      <input
                        className="form-input"
                        aria-label={`Location ${index + 1}`}
                        placeholder="e.g., Remote - USA"
                        value={item.value}
                        onChange={(e) => updateLocationItem(item.id, e.target.value)}
                      />
                      <button
                        type="button"
                        className="admin-del-btn"
                        onClick={() => removeLocationItem(item.id)}
                        disabled={locationItems.length === 1}
                        title="Remove location"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
                <div className="admin-location-add">
                  <input
                    className="form-input"
                    aria-label="New location"
                    placeholder="Add a new location"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                  />
                  <button type="button" className="btn btn-outline" onClick={addLocationItem}>
                    Add Location
                  </button>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={locationSaving}>
                    {locationSaving ? 'Saving...' : 'Save Changes'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={resetLocationItems}>
                    Reset to defaults
                  </button>
                </div>
                {locationMsg && <p className="admin-muted admin-location-msg"><strong>{locationMsg}</strong></p>}
              </form>
            </div>

            <div className="admin-jobs-layout">
            <div className="admin-panel-card">
              <h2 className="admin-card-heading">{editingJobId ? 'Edit Job Posting' : 'Post a New Job'}</h2>
              <form className="enquiry-form" onSubmit={handleJobSubmit}>
                <div className="form-field">
                  <label className="form-label" htmlFor="j-title">Job Title <span className="req">*</span></label>
                  <input
                    className="form-input"
                    id="j-title"
                    required
                    placeholder="e.g., Senior AI / RAG Engineer"
                    value={jobForm.title}
                    onChange={(e) => setJobForm((p) => ({ ...p, title: e.target.value }))}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="j-slug">Apply Link Slug <span className="admin-muted">(optional)</span></label>
                  <input
                    className="form-input"
                    id="j-slug"
                    placeholder="cybersecurity-consultant"
                    value={jobForm.slug}
                    onChange={(e) => setJobForm((p) => ({ ...p, slug: e.target.value }))}
                  />
                  <p className="form-note">
                    Apply link: {typeof window !== 'undefined' ? window.location.origin : 'https://www.v5tech.ai'}/careers?apply={slugifyJobKey(jobForm.slug || jobForm.title) || 'job-slug'}#apply
                    <br />
                    Details link: {typeof window !== 'undefined' ? window.location.origin : 'https://www.v5tech.ai'}/jobs/{slugifyJobKey(jobForm.slug || jobForm.title) || 'job-slug'}
                  </p>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="j-loc">Location</label>
                  <select
                    className="form-input form-select"
                    id="j-loc"
                    value={jobForm.location}
                    onChange={(e) => setJobForm((p) => ({ ...p, location: e.target.value }))}
                  >
                    {withCurrentLocation(jobLocations, jobForm.location).map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                  <p className="form-note">
                    Manage this list in the Location Options panel below.
                  </p>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label" htmlFor="j-type">Employment Type</label>
                    <select
                      className="form-input form-select"
                      id="j-type"
                      value={jobForm.type}
                      onChange={(e) => setJobForm((p) => ({ ...p, type: e.target.value }))}
                    >
                      <option value="Full-Time">Full-Time</option>
                      <option value="Contract">Contract</option>
                      <option value="Full-Time / Contract">Full-Time / Contract</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label" htmlFor="j-skills">Skills (comma-separated)</label>
                    <input
                      className="form-input"
                      id="j-skills"
                      placeholder="Python, LLMs, AWS, React"
                      value={jobForm.skills}
                      onChange={(e) => setJobForm((p) => ({ ...p, skills: e.target.value }))}
                    />
                  </div>
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="j-short-description">Short Description (card preview) <span className="req">*</span></label>
                  <textarea
                    className="form-input form-textarea"
                    id="j-short-description"
                    rows="3"
                    required
                    placeholder="One or two sentences shown on the careers job card..."
                    value={jobForm.shortDescription}
                    onChange={(e) => setJobForm((p) => ({ ...p, shortDescription: e.target.value }))}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="j-long-description">Long Description (job details page) <span className="req">*</span></label>
                  <textarea
                    className="form-input form-textarea"
                    id="j-long-description"
                    rows="10"
                    required
                    placeholder="Full role overview, responsibilities, expectations, and qualifications. Use a blank line between paragraphs..."
                    value={jobForm.longDescription}
                    onChange={(e) => setJobForm((p) => ({ ...p, longDescription: e.target.value }))}
                  />
                  <p className="form-note">Use blank lines to start a new paragraph on the job details page.</p>
                </div>
                {jobMsg && <p className="admin-muted"><strong>{jobMsg}</strong></p>}
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    {editingJobId ? 'Save Changes' : 'Publish Job'}
                  </button>
                  {editingJobId && (
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setEditingJobId(null);
                        setJobForm(blankJobForm(jobLocations[0]));
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="admin-panel-card">
              <h2 className="admin-card-heading">Published Jobs ({jobs.length})</h2>
              {jobLinkMsg && <p className="admin-muted" style={{ marginBottom: '12px' }}><strong>{jobLinkMsg}</strong></p>}
              {jobs.length === 0 ? (
                <p className="admin-empty">No jobs in MongoDB yet. Post your first job on the left.</p>
              ) : (
                <div className="admin-list">
                  {jobs.map((job) => (
                    <div className="admin-item-card" key={job.id}>
                      <div className="admin-item-head">
                        <div>
                          <strong>{job.title}</strong>
                          <div className="admin-item-meta">
                            <span className="admin-muted">{job.location} &middot; {job.type}</span>
                            <span className={`admin-service-badge${job.isActive === false ? ' is-inactive' : ''}`}>{job.isActive === false ? 'Closed' : 'Active'}</span>
                          </div>
                          <p className="admin-muted" style={{ marginTop: '8px', wordBreak: 'break-all' }}>
                            Apply link: {jobApplyLink(job)}
                            <br />
                            Details link: {typeof window !== 'undefined' ? window.location.origin : 'https://www.v5tech.ai'}{jobDetailPath(job)}
                          </p>
                        </div>
                        <div className="admin-item-controls">
                          <button type="button" className="btn btn-outline" style={{ padding: '7px 12px', fontSize: '13px' }} onClick={() => copyJobApplyLink(job)}>
                            Copy Apply Link
                          </button>
                          <a className="btn btn-outline" style={{ padding: '7px 12px', fontSize: '13px' }} href={jobDetailPath(job)} target="_blank" rel="noreferrer">
                            View Details
                          </a>
                          <button type="button" className="btn btn-outline" style={{ padding: '7px 12px', fontSize: '13px' }} onClick={() => toggleJobActive(job)}>
                            {job.isActive === false ? 'Reopen' : 'Close'}
                          </button>
                          <button
                            type="button"
                            className="btn btn-outline"
                            style={{ padding: '7px 12px', fontSize: '13px' }}
                            onClick={() => {
                              setEditingJobId(job.id);
                              setJobForm({
                                title: job.title || '',
                                slug: job.slug || '',
                                location: job.location || jobLocations[0] || DEFAULT_JOB_LOCATIONS[0],
                                type: job.type || 'Full-Time',
                                shortDescription: job.shortDescription || job.summary || '',
                                longDescription: job.longDescription || job.shortDescription || job.summary || '',
                                skills: Array.isArray(job.skills) ? job.skills.join(', ') : '',
                                isActive: job.isActive !== false
                              });
                              setJobMsg('');
                            }}
                          >
                            Edit
                          </button>
                          <button type="button" className="admin-del-btn" onClick={() => deleteJob(job.id)}>
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="admin-item-body">{job.shortDescription || job.summary}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
            </div>
          </>
        )}

        {/* Tab 4: Account & Credentials */}
        {activeTab === 'credentials' && (
          <div className="admin-panel-card" style={{ maxWidth: '640px' }}>
            <h2 className="admin-card-heading">Update Admin Credentials</h2>
            <p className="admin-subtitle" style={{ marginBottom: '20px' }}>
              Verify your current password to update your admin name, login email, or password.
            </p>
            <form className="enquiry-form" onSubmit={handleCredSubmit} noValidate>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="cred-name">Admin Name</label>
                  <input
                    className="form-input"
                    id="cred-name"
                    type="text"
                    value={credForm.newName}
                    onChange={(e) => setCredForm((p) => ({ ...p, newName: e.target.value }))}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="cred-email">Login Email</label>
                  <input
                    className="form-input"
                    id="cred-email"
                    type="email"
                    value={credForm.newEmail}
                    onChange={(e) => setCredForm((p) => ({ ...p, newEmail: e.target.value }))}
                  />
                </div>
              </div>

              <div className="form-field">
                <label className="form-label" htmlFor="cred-cur">Current Password <span className="req">*</span></label>
                <input
                  className="form-input"
                  id="cred-cur"
                  type="password"
                  required
                  placeholder="Enter current password"
                  value={credForm.currentPassword}
                  onChange={(e) => setCredForm((p) => ({ ...p, currentPassword: e.target.value }))}
                />
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label className="form-label" htmlFor="cred-new">New Password (optional)</label>
                  <input
                    className="form-input"
                    id="cred-new"
                    type="password"
                    placeholder="Minimum 8 characters"
                    value={credForm.newPassword}
                    onChange={(e) => setCredForm((p) => ({ ...p, newPassword: e.target.value }))}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label" htmlFor="cred-conf">Confirm New Password</label>
                  <input
                    className="form-input"
                    id="cred-conf"
                    type="password"
                    placeholder="Re-enter new password"
                    value={credForm.confirmPassword}
                    onChange={(e) => setCredForm((p) => ({ ...p, confirmPassword: e.target.value }))}
                  />
                </div>
              </div>

              {credError && <p className="field-error" role="alert">{credError}</p>}
              {credSuccess && (
                <div className="form-feedback form-feedback-success show" role="status">
                  <strong>{credSuccess}</strong>
                </div>
              )}

              <button type="submit" className="btn btn-primary">
                Save Credentials
              </button>
            </form>
          </div>
        )}
      </div>
    </section>
  );
}

