import React, { useState, useEffect } from 'react';
import { User, Lightbulb, BarChart3, Star, Mail, Zap, Target, Download, Link as LinkIcon, Info } from 'lucide-react';
import './Dashboard.css';

const Dashboard = ({ data }) => {
  const { profile, skills, score, tier, breakdown, stats } = data;
  const [jdText, setJdText] = useState("");
  const [matchPercent, setMatchPercent] = useState(0);

  const [isMatching, setIsMatching] = useState(false);

  const recommendedSkills = ["Docker", "AWS", "Kubernetes", "React", "Node.js", "Git"].filter(s => !skills.includes(s));

  const handleCheckCompatibility = () => {
    if (!jdText) {
      setMatchPercent(0);
      return;
    }
    
    setIsMatching(true);
    // Simulate a brief analysis delay for better UX
    setTimeout(() => {
      const matchCount = skills.filter(skill => jdText.toLowerCase().includes(skill.toLowerCase())).length;
      const percent = skills.length > 0 ? Math.round((matchCount / skills.length) * 100) : 0;
      setMatchPercent(percent);
      setIsMatching(false);
    }, 800);
  };

  // Circular Gauge Math
  const radius = 88;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (score / 100) * circumference;

  const handleDownload = () => {
    const reportData = JSON.stringify(data, null, 2);
    const blob = new Blob([reportData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'resume_report.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="dashboard">
      {/* Profile and Skills Summary */}
      <div className="dashboard-top-grid">
        <div className="glass-card profile-card">
          <div className="section-header">
            <User size={20} className="card-icon-blue" style={{ color: '#6366f1' }} />
            <h3>Candidate Profile</h3>
          </div>
          <div className="profile-details">
            <div className="detail-item">
              <p className="detail-label">Full Name</p>
              <p className="detail-value">{profile.firstName} {profile.lastName}</p>
            </div>
            <div className="detail-item">
              <p className="detail-label">Email Address</p>
              <p className="detail-value">{profile.email}</p>
            </div>
          </div>
        </div>

        <div className="glass-card skills-card">
          <div className="section-header">
            <Lightbulb size={20} className="card-icon-yellow" style={{ color: '#fbbf24' }} />
            <h3>Skills Detected</h3>
          </div>
          <div className="skills-grid">
            {skills.length > 0 ? (
              skills.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))
            ) : (
              <p style={{ color: '#94a3b8' }}>No skills detected.</p>
            )}
          </div>
        </div>
      </div>

      {/* Premium Score Section */}
      <div className="glass-card-accent">
        <div className="score-section">
          <div className="score-hero">
            <div className="score-gauge-wrapper">
              <svg className="score-gauge-svg" viewBox="0 0 200 200">
                <circle className="score-gauge-bg" cx="100" cy="100" r={radius} />
                <circle 
                  className="score-gauge-fill" 
                  cx="100" 
                  cy="100" 
                  r={radius}
                  stroke={tier.color}
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ filter: `drop-shadow(0 0 8px ${tier.color})` }}
                />
              </svg>
              <div className="score-gauge-center">
                <div className="score-gauge-number" style={{ color: tier.color }}>{score}</div>
                <div className="score-gauge-label">out of 100</div>
                <div className={`score-tier-badge tier-${tier.name.toLowerCase().replace(' ', '-')}`}>
                  {tier.icon} {tier.name}
                </div>
              </div>
            </div>
            <div className="score-info-panel">
              <div className="score-info-title" style={{ color: tier.color }}>{tier.icon} {tier.name} Resume</div>
              <div className="score-info-desc">{tier.desc}</div>
              <div className="score-quick-stats">
                <div className="score-quick-stat">
                  <div className="score-quick-stat-value">{stats.skillsCount}</div>
                  <div className="score-quick-stat-label">Skills</div>
                </div>
                <div className="score-quick-stat">
                  <div className="score-quick-stat-value">{stats.sectionsCount}/6</div>
                  <div className="score-quick-stat-label">Sections</div>
                </div>

                <div className="score-quick-stat">
                  <div className="score-quick-stat-value">{stats.actionCount}</div>
                  <div className="score-quick-stat-label">Action Verbs</div>
                </div>
                <div className="score-quick-stat">
                  <div className="score-quick-stat-value">{stats.wordCount}</div>
                  <div className="score-quick-stat-label">Words</div>
                </div>
              </div>
            </div>
          </div>
          <div className="score-breakdown">
            {breakdown.map((cat, i) => {
              const pct = (cat.score / cat.max) * 100;
              return (
                <div key={i} className="score-category">
                  <div className="score-cat-header">
                    <div className="score-cat-left">
                      <div className="score-cat-icon" style={{ background: `${cat.color}1f` }}>{cat.icon}</div>
                      <div className="score-cat-name">{cat.name}</div>
                    </div>
                    <div className="score-cat-points" style={{ color: cat.color }}>{cat.score}/{cat.max}</div>
                  </div>
                  <div className="score-cat-bar-track">
                    <div 
                      className="score-cat-bar-fill" 
                      style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${cat.color}, ${cat.color}88)` }}
                    ></div>
                  </div>
                  <div className="score-cat-detail">
                    {cat.score === cat.max ? "Excellent performance!" : `Matched ${cat.score} out of ${cat.max} points.`}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="premium-divider"></div>

      {/* Metrics Dashboard */}
      <div className="metrics-grid">
        <div className="metric-box">
          <div className="metric-label"><Lightbulb size={16} style={{ color: '#fbbf24' }} /> Total Skills</div>
          <div className="metric-value">{stats.skillsCount}</div>
        </div>
        <div className="metric-box">
          <div className="metric-label"><BarChart3 size={16} style={{ color: '#6366f1' }} /> Overall Score</div>
          <div className="metric-value">{score}/100</div>
        </div>
        <div className="metric-box">
          <div className="metric-label"><Mail size={16} style={{ color: '#34d399' }} /> Contact Info</div>
          <div className="metric-value">✓ Found</div>
        </div>
      </div>

      {/* Skill Distribution */}
      <div className="glass-card chart-container">
        <div className="section-header">
          <BarChart3 size={24} style={{ color: '#6366f1' }} />
          <h3>Skill Distribution</h3>
        </div>
        <div className="bar-chart">
          {skills.slice(0, 10).map((skill, i) => (
            <div key={i} className="bar-item">
              <div className="bar-column">
                <div className="bar-fill" style={{ height: '100%' }}></div>
              </div>
              <div className="bar-label">{skill}</div>
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="glass-card">
        <div className="section-header">
          <Zap size={24} style={{ color: '#fbbf24' }} />
          <h3>AI Recommendations</h3>
        </div>
        <div className="recommendations-box">
          <p className="jd-text-info">Consider adding these in-demand skills to boost your profile:</p>
          <div className="skills-grid">
            {recommendedSkills.map((skill, i) => (
              <span key={i} className="skill-tag" style={{ borderColor: 'rgba(251,146,60,0.3)', color: '#fdba74' }}>{skill}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Job Description Match */}
      <div className="premium-divider"></div>
      <div className="glass-card">
        <div className="section-header">
          <Target size={24} style={{ color: '#34d399' }} />
          <h3>Job Description Match</h3>
        </div>
        <div className="jd-match-container">
          <p className="jd-text-info">Paste a job description to check compatibility</p>
          <textarea 
            className="jd-textarea" 
            placeholder="Paste the job description here..."
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
          ></textarea>
          
          <button 
            className="check-compatibility-button"
            onClick={handleCheckCompatibility}
            disabled={!jdText || isMatching}
          >
            {isMatching ? (
              <>
                <div className="spinner-small"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Target size={18} />
                Check Compatibility
              </>
            )}
          </button>
          
          {(matchPercent > 0 || isMatching) && (
            <div className="match-result">
              <div className="match-progress-bar">
                <div className="match-progress-fill" style={{ width: `${matchPercent}%` }}></div>
              </div>
              <div className="match-score-display">
                <div className="match-score-number">{matchPercent}%</div>
                <div className="match-score-label">match rate</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Download Section */}
      <div className="glass-card" style={{ textAlign: 'center' }}>
        <p className="jd-text-info" style={{ marginBottom: '12px' }}>
          📥 Export your parsed resume data as a JSON report
        </p>
        <button className="download-button-premium" onClick={handleDownload}>
          <Download size={18} />
          Download Resume Report
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
