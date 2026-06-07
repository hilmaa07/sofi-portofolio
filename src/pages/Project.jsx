import { useState, useEffect } from 'react';
import { projectAPI } from '../api';
import '../styles/Project.css';

const defaultForm = {
  name: '', description: '', image: '',
  technologies: '', demoUrl: '', githubUrl: '', featured: false,
};

const Alert = ({ type, msg, onClose }) => (
  <div className={`alert-custom alert-${type}`}>
    <span>{type === 'success' ? '✓' : '✕'}</span>
    <span>{msg}</span>
    <button onClick={onClose} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>×</button>
  </div>
);

// 👇 KOMPONEN BARU: POP-UP MODAL DETAIL UNTUK MELIHAT FOTO UTUH & DETAIL PROJECT
const ProjectDetail = ({ data, onClose }) => (
  <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div className="modal-box detail-modal-box">
      <button className="close-detail-btn" onClick={onClose}>×</button>
      
      {data.image && (
        <div className="detail-img-wrapper">
          <img src={data.image} alt={data.name} className="detail-img-full" />
        </div>
      )}
      
      <div className="detail-content-wrapper">
        <div className="proj-detail-top">
          {data.featured && <span className="featured-badge" style={{ position: 'static' }}>⭐ Featured</span>}
        </div>
        <h2 className="detail-title">{data.name}</h2>
        <p className="detail-desc">{data.description}</p>
        
        <div className="proj-tech" style={{ marginBottom: '1.5rem' }}>
          {(Array.isArray(data.technologies) ? data.technologies : []).map((tech, i) => (
            <span key={i} className="tech-tag">{tech}</span>
          ))}
        </div>

        <div className="detail-links">
          {data.demoUrl && (
            <a href={data.demoUrl} target="_blank" rel="noopener noreferrer" className="proj-link btn-link-active">
              🌐 Live Demo
            </a>
          )}
          {data.githubUrl && (
            <a href={data.githubUrl} target="_blank" rel="noopener noreferrer" className="proj-link btn-link-active">
              📦 GitHub Repository
            </a>
          )}
        </div>
      </div>
    </div>
  </div>
);

const ProjectForm = ({ initial, onSave, onCancel, loading }) => {
  const [form, setForm] = useState(
    initial
      ? { ...initial, technologies: Array.isArray(initial.technologies) ? initial.technologies.join(', ') : initial.technologies }
      : defaultForm
  );

  const handleChange = (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm({ ...form, [e.target.name]: val });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const techArray = form.technologies.split(',').map(t => t.trim()).filter(Boolean);
    onSave({ ...form, technologies: techArray });
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal-box" style={{ maxWidth: 640 }}>
        <h3 className="modal-title">
          {initial?.id ? '✏️ Edit Project' : '➕ Tambah Project'}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label-custom">Nama Project *</label>
            <input className="form-control-custom" name="name" value={form.name} onChange={handleChange} placeholder="e.g., E-Commerce Platform" required />
          </div>
          <div className="form-group">
            <label className="form-label-custom">Deskripsi *</label>
            <textarea className="form-control-custom" name="description" value={form.description} onChange={handleChange} placeholder="Deskripsi project..." required />
          </div>
          <div className="form-group">
            <label className="form-label-custom">Teknologi (pisahkan dengan koma) *</label>
            <input className="form-control-custom" name="technologies" value={form.technologies} onChange={handleChange} placeholder="React.js, Node.js, MongoDB" required />
          </div>
          <div className="form-group">
            <label className="form-label-custom">URL Gambar</label>
            <input className="form-control-custom" name="image" value={form.image} onChange={handleChange} placeholder="https://..." />
          </div>
          {form.image && (
            <div className="form-preview"><img src={form.image} alt="preview" /></div>
          )}
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label-custom">Demo URL</label>
              <input className="form-control-custom" name="demoUrl" value={form.demoUrl} onChange={handleChange} placeholder="https://..." />
            </div>
            <div className="form-group">
              <label className="form-label-custom">GitHub URL</label>
              <input className="form-control-custom" name="githubUrl" value={form.githubUrl} onChange={handleChange} placeholder="https://github.com/..." />
            </div>
          </div>
          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} />
              <span>Tandai sebagai Featured Project</span>
            </label>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-outline-custom" onClick={onCancel}>Batal</button>
            <button type="submit" className="btn-primary-custom" disabled={loading}>
              {loading ? 'Menyimpan...' : (initial?.id ? 'Update' : 'Simpan')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const ConfirmDelete = ({ onConfirm, onCancel }) => (
  <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
    <div className="modal-box" style={{ maxWidth: 400 }}>
      <div className="confirm-box">
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗑️</div>
        <h5>Hapus Project?</h5>
        <p>Data project akan dihapus secara permanen.</p>
        <div className="confirm-actions">
          <button className="btn-outline-custom" onClick={onCancel}>Batal</button>
          <button className="btn-danger" onClick={onConfirm}>Ya, Hapus</button>
        </div>
      </div>
    </div>
  </div>
);

// 👇 DITAMBAHKAN PROP onView UNTUK MEMICU MODAL DETAIL
const ProjectCard = ({ project, onEdit, onDelete, onView }) => (
  <div className="proj-card" onClick={() => onView(project)} style={{ cursor: 'pointer' }}>
    {project.featured && <div className="featured-badge">⭐ Featured</div>}
    <div className="proj-img">
      <img src={project.image || 'https://via.placeholder.com/600x350'} alt={project.name} />
      <div className="proj-img-overlay">
        {/* stopPropagation agar klik link demo/github tidak membuka modal secara tidak sengaja */}
        <div className="proj-links" onClick={(e) => e.stopPropagation()}>
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="proj-link">
              🌐 Demo
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="proj-link">
              📦 GitHub
            </a>
          )}
        </div>
      </div>
    </div>
    <div className="proj-body">
      <h3 className="proj-name">{project.name}</h3>
      <p className="proj-desc">{project.description}</p>
      <div className="proj-tech">
        {(Array.isArray(project.technologies) ? project.technologies : []).map((tech, i) => (
          <span key={i} className="tech-tag">{tech}</span>
        ))}
      </div>
      {/* stopPropagation agar klik tombol Edit/Hapus tidak membuka modal secara tidak sengaja */}
      <div className="proj-actions" onClick={(e) => e.stopPropagation()}>
        <button className="btn-action btn-edit" onClick={() => onEdit(project)}>✏️ Edit</button>
        <button className="btn-action btn-del" onClick={() => onDelete(project.id)}>🗑️ Hapus</button>
      </div>
    </div>
  </div>
);

const Project = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [viewItem, setViewItem] = useState(null); // 👇 State baru untuk menampung data card project yang diklik
  const [alert, setAlert] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

  const showAlert = (type, msg) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3500);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await projectAPI.getAll();
      setProjects(res.data);
    } catch {
      showAlert('danger', 'Gagal memuat data. Pastikan API server berjalan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleCreate = async (form) => {
    setFormLoading(true);
    try {
      await projectAPI.create(form);
      await fetchData();
      setShowForm(false);
      showAlert('success', 'Project berhasil ditambahkan! 🎉');
    } catch {
      showAlert('danger', 'Gagal menambahkan project.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (form) => {
    setFormLoading(true);
    try {
      await projectAPI.update(editItem.id, form);
      await fetchData();
      setEditItem(null);
      showAlert('success', 'Project berhasil diupdate! ✓');
    } catch {
      showAlert('danger', 'Gagal mengupdate project.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await projectAPI.delete(deleteId);
      await fetchData();
      setDeleteId(null);
      showAlert('success', 'Project berhasil dihapus.');
    } catch {
      showAlert('danger', 'Gagal menghapus project.');
    }
  };

  return (
    <div className="page-wrapper">
      <div className="proj-page">
        <div className="proj-header">
          <div>
            <p className="section-subtitle">My Work</p>
            <h1 className="section-title">Projects</h1>
            <p className="proj-subtitle">Koleksi project yang pernah saya kerjakan.</p>
          </div>
          <div className="proj-header-actions">
            <div className="view-toggle">
              <button
                className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >⊞</button>
              <button
                className={`toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >☰</button>
            </div>
            <button className="btn-primary-custom" onClick={() => setShowForm(true)}>
              + Tambah Project
            </button>
          </div>
        </div>

        {alert && <Alert type={alert.type} msg={alert.msg} onClose={() => setAlert(null)} />}

        {loading ? (
          <div className="loading-wrapper">
            <div className="spinner-custom"></div>
            <span style={{ color: 'var(--text-muted)' }}>Memuat projects...</span>
          </div>
        ) : projects.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💻</div>
            <h3>Belum ada project</h3>
            <p>Tambahkan project pertama Anda</p>
            <button className="btn-primary-custom" onClick={() => setShowForm(true)}>
              + Tambah Sekarang
            </button>
          </div>
        ) : (
          <div className={`proj-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
            {projects.map((p, i) => (
              <div key={p.id} style={{ animationDelay: `${i * 0.08}s` }}>
                <ProjectCard
                  project={p}
                  onEdit={setEditItem}
                  onDelete={setDeleteId}
                  onView={setViewItem} // 👇 Pass state setter ke Card
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <ProjectForm onSave={handleCreate} onCancel={() => setShowForm(false)} loading={formLoading} />
      )}
      {editItem && (
        <ProjectForm initial={editItem} onSave={handleUpdate} onCancel={() => setEditItem(null)} loading={formLoading} />
      )}
      {deleteId && (
        <ConfirmDelete onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
      )}
      
      {/* 👇 TAMPILKAN POP-UP FOTO DETAIL JIKA CARD DIKLIK */}
      {viewItem && (
        <ProjectDetail data={viewItem} onClose={() => setViewItem(null)} />
      )}
    </div>
  );
};

export default Project;