import React, { useState } from 'react';
import '../App.css';

function ProductionsPage({ movies, setMovies }) {
  const [showModal, setShowModal] = useState(false);
  const [newMovie, setNewMovie] = useState({ title: '', genre: '', releaseDate: '', status: 'Published', img: '' });

  const handleAddMovie = (e) => {
    e.preventDefault();
    if (!newMovie.title || !newMovie.genre) return;

    const movieToAdd = {
      ...newMovie,
      id: Date.now(),
      img: newMovie.img || `https://picsum.photos/seed/${Date.now()}/40/60`
    };

    setMovies([...movies, movieToAdd]);
    setShowModal(false);
    setNewMovie({ title: '', genre: '', releaseDate: '', status: 'Published', img: '' });
  };

  return (
    <main className="dashboard-main">
      <div className="card-header" style={{ marginBottom: '24px' }}>
        <h1 className="page-title" style={{ margin: 0 }}>Productions</h1>
        <button className="btn-outline" onClick={() => setShowModal(true)} style={{ backgroundColor: 'var(--accent-color)', color: '#000', border: 'none', padding: '10px 20px', fontWeight: 'bold' }}>
          + Add New Movie
        </button>
      </div>

      <div className="card table-card">
        <div className="table-responsive">
          <table className="recent-movies-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Genre</th>
                <th>Release Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {movies.map(movie => (
                <tr key={movie.id}>
                  <td>
                    <div className="movie-title-cell">
                      <img src={movie.img} alt={movie.title} className="movie-thumb" />
                      <span>{movie.title}</span>
                    </div>
                  </td>
                  <td>{movie.genre}</td>
                  <td>{movie.releaseDate}</td>
                  <td>
                    <span className={`status-badge status-${movie.status.toLowerCase()}`}>
                      {movie.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="icon-btn edit-btn">✏️</button>
                      <button className="icon-btn delete-btn" onClick={() => setMovies(movies.filter(m => m.id !== movie.id))}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Movie Modal */}
      {showModal && (
        <div className="sidebar-overlay open" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999 }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', backgroundColor: 'var(--bg-color)' }}>
            <div className="card-header">
              <h2>Add New Movie</h2>
              <button className="icon-btn" onClick={() => setShowModal(false)}>✖</button>
            </div>
            <form onSubmit={handleAddMovie} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Title</label>
                <input 
                  type="text" 
                  value={newMovie.title} 
                  onChange={e => setNewMovie({...newMovie, title: e.target.value})}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--sidebar-bg)', color: 'var(--text-primary)' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Genre</label>
                <input 
                  type="text" 
                  value={newMovie.genre} 
                  onChange={e => setNewMovie({...newMovie, genre: e.target.value})}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--sidebar-bg)', color: 'var(--text-primary)' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Release Date</label>
                <input 
                  type="text" 
                  value={newMovie.releaseDate} 
                  onChange={e => setNewMovie({...newMovie, releaseDate: e.target.value})}
                  placeholder="e.g. 15 Dec 2024"
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--sidebar-bg)', color: 'var(--text-primary)' }}
                  required
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Status</label>
                <select 
                  value={newMovie.status} 
                  onChange={e => setNewMovie({...newMovie, status: e.target.value})}
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid var(--border-color)', background: 'var(--sidebar-bg)', color: 'var(--text-primary)' }}
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                  <option value="Upcoming">Upcoming</option>
                </select>
              </div>
              <button type="submit" style={{ marginTop: '16px', padding: '12px', background: 'var(--accent-color)', color: '#000', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
                Save Movie
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

export default ProductionsPage;
