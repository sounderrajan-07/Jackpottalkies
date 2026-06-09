import React from 'react';
import '../App.css';
import { 
  statsData, 
  messagesData, 
  upcomingMovies, 
  latestReleases, 
  galleryOverview 
} from '../data/mockData';

function DashboardPage({ movies, team }) {
  // Calculate dynamic stats
  const totalProductions = statsData.totalProductions + movies.length - 5; // Adjust based on initial mock diff
  const dynamicTeamMembers = statsData.teamMembers + team.length;

  return (
    <main className="dashboard-main">
      <h1 className="page-title">Dashboard</h1>

      {/* Stats Row */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Total Productions</span>
            <span className="stat-value">{movies.length}</span>
            <a href="/productions" className="stat-link">View all</a>
          </div>
          <div className="stat-icon-wrapper bg-red">
            <span>🎬</span>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Upcoming Movies</span>
            <span className="stat-value">{statsData.upcomingMovies < 10 ? `0${statsData.upcomingMovies}` : statsData.upcomingMovies}</span>
            <a href="/upcoming" className="stat-link">View all</a>
          </div>
          <div className="stat-icon-wrapper bg-purple">
            <span>📅</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Team Members</span>
            <span className="stat-value">{dynamicTeamMembers}</span>
            <a href="/team" className="stat-link">View all</a>
          </div>
          <div className="stat-icon-wrapper bg-green">
            <span>👥</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Gallery Images</span>
            <span className="stat-value">{statsData.galleryImages}</span>
            <a href="/gallery" className="stat-link">View all</a>
          </div>
          <div className="stat-icon-wrapper bg-blue">
            <span>🖼️</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-info">
            <span className="stat-label">Messages Received</span>
            <span className="stat-value">{statsData.messagesReceived}</span>
            <a href="/messages" className="stat-link">View all</a>
          </div>
          <div className="stat-icon-wrapper bg-orange">
            <span>✉️</span>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Left Column */}
        <div className="content-left">
          {/* Recent Movies Table */}
          <div className="card table-card">
            <div className="card-header">
              <h2>Recent Movies</h2>
              <a href="/productions" className="btn-outline" style={{ textDecoration: 'none', display: 'inline-block' }}>View All</a>
            </div>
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
                  {movies.slice().reverse().slice(0, 5).map(movie => (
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
                          <button className="icon-btn delete-btn">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom row (Upcoming, Latest) */}
          <div className="lists-row">
            <div className="card list-card">
              <div className="card-header">
                <h2>Upcoming Movies</h2>
                <a href="/upcoming" className="view-all-link">View All</a>
              </div>
              <ul className="movie-list">
                {upcomingMovies.map(movie => (
                  <li key={movie.id} className="movie-list-item">
                    <img src={movie.img} alt={movie.title} className="movie-thumb" />
                    <div className="movie-list-info">
                      <h4>{movie.title}</h4>
                      <p>{movie.releaseDate}</p>
                    </div>
                    <span className="status-badge status-upcoming">{movie.status}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card list-card">
              <div className="card-header">
                <h2>Latest Releases</h2>
                <a href="/latest" className="view-all-link">View All</a>
              </div>
              <ul className="movie-list">
                {latestReleases.map(movie => (
                  <li key={movie.id} className="movie-list-item">
                    <img src={movie.img} alt={movie.title} className="movie-thumb" />
                    <div className="movie-list-info">
                      <h4>{movie.title}</h4>
                      <p>{movie.releaseDate}</p>
                    </div>
                    <span className="status-badge status-published">{movie.status}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="content-right">
          {/* Quick Actions */}
          <div className="card quick-actions">
            <h2>Quick Actions</h2>
            <a href="/productions" className="quick-action-btn" style={{ textDecoration: 'none' }}>
              <span>➕</span> Add New Movie
            </a>
            <a href="/team" className="quick-action-btn" style={{ textDecoration: 'none' }}>
              <span>👤</span> Add Team Member
            </a>
            <button className="quick-action-btn">
              <span>☁️</span> Upload Images
            </button>
          </div>

          {/* Messages */}
          <div className="card messages-card">
            <div className="card-header">
              <h2>Messages</h2>
              <a href="/messages" className="view-all-link">View All</a>
            </div>
            <ul className="messages-list">
              {messagesData.map(msg => (
                <li key={msg.id} className="message-item">
                  <img src={msg.avatar} alt={msg.name} className="avatar" />
                  <div className="message-info">
                    <div className="message-header">
                      <h4>{msg.name}</h4>
                      <span className="message-time">{msg.time}</span>
                    </div>
                    <p>{msg.preview}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Gallery Overview */}
          <div className="card gallery-card">
            <div className="card-header">
              <h2>Gallery Overview</h2>
              <a href="/gallery" className="view-all-link">View All</a>
            </div>
            <div className="gallery-grid">
              {galleryOverview.map((img, idx) => (
                <img key={idx} src={img} alt={`Gallery ${idx + 1}`} className="gallery-thumb" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default DashboardPage;
