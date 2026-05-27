import React from 'react';
import './index.css';

function App() {
  return (
    <div className="app">
      {/* Header Section */}
      <header>
        <div className="logo">FootballHub</div>
        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#players">Players</a></li>
            <li><a href="#matches">Matches</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <h1>Live. Play. Win.</h1>
        <p>Follow your favorite teams and players.</p>
        <button className="cta-button">Explore Matches</button>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Live Scores</h3>
            <p>Get real-time updates from every match across the globe.</p>
          </div>
          <div className="feature-card">
            <h3>Match Statistics</h3>
            <p>Deep dive into player and team performance metrics.</p>
          </div>
          <div className="feature-card">
            <h3>Team Rankings</h3>
            <p>Stay updated with the latest league tables and rankings.</p>
          </div>
          <div className="feature-card">
            <h3>Player Profiles</h3>
            <p>Comprehensive stats and history of your favorite stars.</p>
          </div>
        </div>
      </section>

      {/* Featured Player Section */}
      <section id="players" className="player-section">
        <h2>Featured Player</h2>
        <div className="player-card">
          <div className="player-image">
            ⚽
          </div>
          <div className="player-info">
            <h3>Cristiano Ronaldo</h3>
            <p className="position">Forward</p>
            <div className="player-stats">
              <div className="stat-item">
                <span className="stat-value">25</span>
                <span className="stat-label">Goals</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">12</span>
                <span className="stat-label">Assists</span>
              </div>
              <div className="stat-item">
                <span className="stat-value">850</span>
                <span className="stat-label">Career Goals</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Matches Section */}
      <section id="matches" className="matches-section">
        <h2>Upcoming Matches</h2>
        <div className="matches-list">
          <div className="match-item">
            <span className="team">Manchester United</span>
            <span className="vs">VS</span>
            <span className="team team-right">Liverpool</span>
          </div>
          <div className="match-item">
            <span className="team">Real Madrid</span>
            <span className="vs">VS</span>
            <span className="team team-right">Barcelona</span>
          </div>
          <div className="match-item">
            <span className="team">Bayern Munich</span>
            <span className="vs">VS</span>
            <span className="team team-right">Dortmund</span>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer id="contact">
        <div className="social-links">
          <a href="#">FB</a>
          <a href="#">TW</a>
          <a href="#">IG</a>
          <a href="#">YT</a>
        </div>
        <p className="copyright">&copy; 2026 FootballHub. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
