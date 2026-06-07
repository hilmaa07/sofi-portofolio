import { useState, useEffect } from 'react';
import { experienceAPI } from '../api';
import '../styles/Experience.css';

const CATEGORIES = ['PKL', 'Freelance', 'Lomba', 'Ekstrakurikuler'];

const defaultForm = {
  title: '', category: 'PKL', description: '', year: '', image: '',
};

const Alert = ({ type, msg, onClose }) => (
  <div className={`alert-custom alert-${type}`}>
    <span>{type === 'success' ? '✓' : '✕'}</span>
    <span>{msg}</span>
    <button onClick={onClose} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}>×</button>
  </div>
);

// 👇 KOMPONEN BARU: MODAL UNTUK MENAMPILKAN FOTO SECARA FULL
const ExperienceDetail = ({ data, onClose }) => (
  <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
    <div className="modal-box detail-modal-box">
      <button className="close-detail-btn" onClick={onClose}>×</button>
      
      {data.image && (
        <div className="detail-img-wrapper">
          <img src={data.image} alt={data.title} className="detail-img-full" />
        </div>
      )}
      
      <div className="detail-content-wrapper">
        <div className="exp-card-top">
          <span className={`badge-custom badge-${data.category.toLowerCase()}`}>
            {data.category}
          </span>
          <span className="exp-year">{data.year}</span>
        </div>
        <h2 className="detail-title">{data.title}</h2>
        <p className="detail-desc">{data.description}</p>
      </div>
    </div>
  </div>
);

const ExperienceForm = ({ initial, onSave, onCancel, loading }) => {
  const [form, setForm] = useState(initial || defaultForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onCancel()}>
      <div className="modal-box">
        <h3 className="modal-title">
          {initial?.id ? '✏️ Edit Experience' : '➕ Tambah Experience'}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label-custom">Judul Pengalaman *</label>
            <input
              className="form-control-custom"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g., PKL di PT. Digital Nusantara"
              required
            />
          </div>
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label-custom">Kategori *</label>
              <select
                className="form-control-custom form-select-custom"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label-custom">Tahun *</label>
              <input
                className="form-control-custom"
                name="year"
                value={form.year}
                onChange={handleChange}
                placeholder="e.g., 2023"
                required
              />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label-custom">Deskripsi *</label>
            <textarea
              className="form-control-custom"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Ceritakan pengalaman Anda..."
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label-custom">URL Gambar (Optional)</label>
            <input
              className="form-control-custom"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="/nama-file.jpg"
            />
          </div>
          {form.image && (
            <div className="form-preview">
              <img src={form.image} alt="preview" style={{ objectPosition: 'top' }} />
            </div>
          )}
          <div className="form-actions">
            <button type="button" className="btn-outline-custom" onClick={onCancel}>
              Batal
            </button>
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
        <h5>Hapus Experience?</h5>
        <p>Tindakan ini tidak bisa dibatalkan. Data akan dihapus permanen.</p>
        <div className="confirm-actions">
          <button className="btn-outline-custom" onClick={onCancel}>Batal</button>
          <button className="btn-danger" onClick={onConfirm}>Ya, Hapus</button>
        </div>
      </div>
    </div>
  </div>
);

const getBadgeClass = (cat) => {
  const map = { PKL: 'badge-pkl', Freelance: 'badge-freelance', Lomba: 'badge-lomba', Ekstrakurikuler: 'badge-ekstrakurikuler' };
  return map[cat] || 'badge-pkl';
};

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [viewItem, setViewItem] = useState(null); // 👇 State baru untuk menyimpan data card yang diklik
  const [alert, setAlert] = useState(null);
  const [filter, setFilter] = useState('All');

  const showAlert = (type, msg) => {
    setAlert({ type, msg });
    setTimeout(() => setAlert(null), 3500);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await experienceAPI.getAll();
      setExperiences(Array.isArray(res.data) ? res.data : []);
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
      await experienceAPI.create(form);
      await fetchData();
      setShowForm(false);
      showAlert('success', 'Experience berhasil ditambahkan! 🎉');
    } catch {
      showAlert('danger', 'Gagal menambahkan experience.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdate = async (form) => {
    setFormLoading(true);
    try {
      await experienceAPI.update(editItem.id, form);
      await fetchData();
      setEditItem(null);
      showAlert('success', 'Experience berhasil diupdate! ✓');
    } catch {
      showAlert('danger', 'Gagal mengupdate experience.');
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await experienceAPI.delete(deleteId);
      await fetchData();
      setDeleteId(null);
      showAlert('success', 'Experience berhasil dihapus.');
    } catch {
      showAlert('danger', 'Gagal menghapus experience.');
    }
  };

  const filtered = filter === 'All' 
    ? (experiences || []) 
    : (experiences?.filter(e => e.category === filter) || []);

  return (
    <div className="page-wrapper">
      <div className="exp-page">
        <div className="exp-header">
          <div className="exp-header-content">
            <p className="section-subtitle">My Journey</p>
            <h1 className="section-title">Experience</h1>
            <p className="exp-desc">Kumpulan pengalaman dan pencapaian dalam perjalanan belajar saya di SMK.</p>
          </div>
          <button className="btn-primary-custom" onClick={() => setShowForm(true)}>
            + Tambah Experience
          </button>
        </div>

        {alert && <Alert type={alert.type} msg={alert.msg} onClose={() => setAlert(null)} />}

        <div className="filter-tabs">
          {['All', ...CATEGORIES].map(cat => (
            <button
              key={cat}
              className={`filter-tab ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
              {cat !== 'All' && (
                <span className="filter-count">
                  {experiences?.filter(e => e.category === cat).length || 0}
                </span>
              )}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-wrapper">
            <div className="spinner-custom"></div>
            <span style={{ color: 'var(--text-muted)' }}>Memuat data...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>Belum ada experience</h3>
            <p>Mulai tambahkan pengalaman pertama Anda</p>
            <button className="btn-primary-custom" onClick={() => setShowForm(true)}>
              + Tambah Sekarang
            </button>
          </div>
        ) : (
          <div className="exp-grid">
            {filtered.map((exp, i) => (
              <div 
                key={exp.id} 
                className="exp-card fade-in-up clickable-card" // 👈 Ditambahkan class clickable-card
                style={{ animationDelay: `${i * 0.08}s`, cursor: 'pointer' }}
                onClick={() => setViewItem(exp)} // 👈 Memicu modal detail tampil saat seluruh area card diklik
              >
                {exp.image && (
                  <div className="exp-card-img">
                    <img 
                      src={exp.image} 
                      alt={exp.title} 
                      style={{ objectPosition: 'top' }}
                    />
                    <div className="exp-card-img-overlay" />
                  </div>
                )}
                <div className="exp-card-body">
                  <div className="exp-card-top">
                    <span className={`badge-custom ${getBadgeClass(exp.category)}`}>
                      {exp.category}
                    </span>
                    <span className="exp-year">{exp.year}</span>
                  </div>
                  <h3 className="exp-card-title">{exp.title}</h3>
                  <p className="exp-card-desc">{exp.description}</p>
                  
                  {/* stopPropagation digunakan agar klik tombol Edit/Hapus tidak ikut membuka modal detail */}
                  <div className="exp-card-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      className="btn-action btn-edit"
                      onClick={() => setEditItem(exp)}
                      title="Edit"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn-action btn-del"
                      onClick={() => setDeleteId(exp.id)}
                      title="Hapus"
                    >
                      🗑️ Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showForm && (
        <ExperienceForm
          onSave={handleCreate}
          onCancel={() => setShowForm(false)}
          loading={formLoading}
        />
      )}

      {editItem && (
        <ExperienceForm
          initial={editItem}
          onSave={handleUpdate}
          onCancel={() => setEditItem(null)}
          loading={formLoading}
        />
      )}

      {deleteId && (
        <ConfirmDelete
          onConfirm={handleDelete}
          onCancel={() => setDeleteId(null)}
        />
      )}

      {/* 👇 JIKA STATE VIEWITEM BERISI DATA, TAMPILKAN MODAL DETAIL FOTO UTUH */}
      {viewItem && (
        <ExperienceDetail
          data={viewItem}
          onClose={() => setViewItem(null)}
        />
      )}
    </div>
  );
};

export default Experience;