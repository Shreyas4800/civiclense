import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import IssueCard from '../components/common/IssueCard';
import StatCard from '../components/common/StatCard';
import MapPlaceholder from '../components/common/MapPlaceholder';
import './PublicFeedPage.css';

const PublicFeedPage = () => {
  const [activeTab, setActiveTab] = useState('feed');
  const [selectedLocation, setSelectedLocation] = useState('All Areas');
  const [filterType, setFilterType] = useState('all');

  // Dummy data
  const locations = ['All Areas', 'Sector 14', 'MG Road', 'Gandhi Nagar', 'Ring Road', 'Civil Lines'];

  const issues = [
    {
      id: '1247',
      type: 'infrastructure',
      title: 'Large pothole on MG Road near City Mall',
      description: 'Deep pothole causing traffic issues and vehicle damage. Multiple accidents reported in the last week.',
      location: 'MG Road, Sector 14',
      date: '2 hours ago',
      image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=400&h=250&fit=crop',
      status: 'verified',
      upvotes: 47,
    },
    {
      id: '1246',
      type: 'service',
      title: 'Street lights not working for 2 weeks',
      description: 'Entire stretch of road is dark at night. Safety concern for pedestrians and commuters.',
      location: 'Ring Road, Ward 23',
      date: '5 hours ago',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop',
      status: 'in-progress',
      upvotes: 32,
    },
    {
      id: '1245',
      type: 'infrastructure',
      title: 'Broken water pipeline flooding street',
      description: 'Water wastage and road damage due to leaking municipal water pipe. Urgent attention required.',
      location: 'Gandhi Nagar, Block C',
      date: '1 day ago',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=250&fit=crop',
      status: 'open',
      upvotes: 89,
    },
    {
      id: '1244',
      type: 'service',
      title: 'Garbage pile-up near market area',
      description: 'No garbage collection for past 5 days. Health hazard for nearby residents and shopkeepers.',
      location: 'Civil Lines Market',
      date: '2 days ago',
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=250&fit=crop',
      status: 'verified',
      upvotes: 124,
    },
    {
      id: '1243',
      type: 'infrastructure',
      title: 'Damaged footpath causing accidents',
      description: 'Broken tiles and uneven surface on main pedestrian walkway. Several injuries reported.',
      location: 'Sector 14, Block B',
      date: '3 days ago',
      status: 'open',
      upvotes: 56,
    },
    {
      id: '1242',
      type: 'service',
      title: 'Public toilet out of order',
      description: 'Main public toilet near bus stand has been non-functional for over a month.',
      location: 'Central Bus Stand',
      date: '4 days ago',
      status: 'in-progress',
      upvotes: 78,
    },
  ];

  const newsletters = [
    {
      id: 1,
      title: 'Weekly Civic Report',
      subtitle: 'Ward 14-18 Analysis',
      date: 'March 18, 2024',
      stats: { reported: 45, resolved: 28, pending: 17 },
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=200&fit=crop',
    },
    {
      id: 2,
      title: 'Infrastructure Alert',
      subtitle: 'Road Safety Update',
      date: 'March 15, 2024',
      stats: { reported: 23, resolved: 12, pending: 11 },
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=200&fit=crop',
    },
    {
      id: 3,
      title: 'Monthly Summary',
      subtitle: 'February 2024',
      date: 'March 1, 2024',
      stats: { reported: 187, resolved: 142, pending: 45 },
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=200&fit=crop',
    },
  ];

  const areaStats = [
    { area: 'Sector 14', issues: 45, resolved: 32, trend: 'up' },
    { area: 'MG Road', issues: 38, resolved: 21, trend: 'down' },
    { area: 'Gandhi Nagar', issues: 27, resolved: 24, trend: 'up' },
    { area: 'Ring Road', issues: 52, resolved: 35, trend: 'down' },
    { area: 'Civil Lines', issues: 19, resolved: 15, trend: 'up' },
  ];

  const history = [
    { id: 1, action: 'Issue #1247 marked as Verified', time: '2 hours ago', type: 'verified' },
    { id: 2, action: 'New issue reported in Ring Road', time: '5 hours ago', type: 'new' },
    { id: 3, action: 'Issue #1241 resolved by Municipal Corp', time: '1 day ago', type: 'resolved' },
    { id: 4, action: '50+ citizens upvoted Issue #1244', time: '2 days ago', type: 'trending' },
    { id: 5, action: 'Weekly report generated for Ward 14', time: '3 days ago', type: 'report' },
    { id: 6, action: 'Issue #1238 escalated to higher authority', time: '4 days ago', type: 'escalated' },
  ];

  const filteredIssues = issues.filter((issue) => {
    if (filterType === 'all') return true;
    return issue.type === filterType;
  });

  return (
    <div className="feed-page">
      <Navbar />

      <main className="feed-main">
        <div className="container">
          {/* Header */}
          <div className="feed-header">
            <div className="feed-header-content">
              <h1>Public Feed</h1>
              <p>Real-time civic issues and community updates</p>
            </div>
            <div className="feed-location">
              <LocationIcon />
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Tabs */}
          <div className="feed-tabs">
            {[
              { id: 'feed', label: 'Live Feed', icon: FeedIcon },
              { id: 'map', label: 'Map View', icon: MapIcon },
              { id: 'analytics', label: 'Analytics', icon: ChartIcon },
              { id: 'history', label: 'History', icon: HistoryIcon },
            ].map((tab) => (
              <button
                key={tab.id}
                className={`feed-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <tab.icon />
                {tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Feed Tab */}
            {activeTab === 'feed' && (
              <motion.div
                key="feed"
                className="feed-content"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="feed-layout">
                  <div className="feed-main-content">
                    <div className="feed-filters">
                      <span>Filter by:</span>
                      <div className="filter-chips">
                        {[
                          { id: 'all', label: 'All Issues' },
                          { id: 'infrastructure', label: 'Infrastructure' },
                          { id: 'service', label: 'Service' },
                        ].map((filter) => (
                          <button
                            key={filter.id}
                            className={`filter-chip ${filterType === filter.id ? 'active' : ''}`}
                            onClick={() => setFilterType(filter.id)}
                          >
                            {filter.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="feed-issues">
                      {filteredIssues.map((issue, index) => (
                        <motion.div
                          key={issue.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                        >
                          <IssueCard {...issue} />
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <aside className="feed-sidebar">
                    <div className="sidebar-section">
                      <h3>Trending Issues</h3>
                      <div className="trending-list">
                        {issues.slice(0, 3).map((issue, index) => (
                          <div key={issue.id} className="trending-item">
                            <span className="trending-rank">{index + 1}</span>
                            <div className="trending-content">
                              <p>{issue.title}</p>
                              <span>{issue.upvotes} supporters</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="sidebar-section">
                      <h3>Recent Newsletters</h3>
                      <div className="newsletter-list">
                        {newsletters.slice(0, 2).map((nl) => (
                          <div key={nl.id} className="newsletter-card">
                            <img src={nl.image} alt={nl.title} />
                            <div className="newsletter-content">
                              <h4>{nl.title}</h4>
                              <p>{nl.subtitle}</p>
                              <span>{nl.date}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </aside>
                </div>
              </motion.div>
            )}

            {/* Map Tab */}
            {activeTab === 'map' && (
              <motion.div
                key="map"
                className="feed-content"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="map-container">
                  <MapPlaceholder height="500px" issues={issues} />
                </div>

                <div className="map-stats">
                  <StatCard
                    title="Total Issues"
                    value={issues.length}
                    icon={IssueIcon}
                    color="primary"
                  />
                  <StatCard
                    title="Verified"
                    value={issues.filter((i) => i.status === 'verified').length}
                    icon={VerifiedIcon}
                    color="success"
                  />
                  <StatCard
                    title="In Progress"
                    value={issues.filter((i) => i.status === 'in-progress').length}
                    icon={ProgressIcon}
                    color="warning"
                  />
                  <StatCard
                    title="Open"
                    value={issues.filter((i) => i.status === 'open').length}
                    icon={OpenIcon}
                    color="danger"
                  />
                </div>
              </motion.div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <motion.div
                key="analytics"
                className="feed-content"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="analytics-grid">
                  {/* Area breakdown */}
                  <div className="analytics-card">
                    <h3>Issues by Area</h3>
                    <div className="area-stats">
                      {areaStats.map((area) => (
                        <div key={area.area} className="area-row">
                          <div className="area-info">
                            <span className="area-name">{area.area}</span>
                            <span className="area-count">{area.issues} issues</span>
                          </div>
                          <div className="area-bar">
                            <div
                              className="area-bar-fill"
                              style={{ width: `${(area.resolved / area.issues) * 100}%` }}
                            />
                          </div>
                          <span className={`area-trend trend-${area.trend}`}>
                            {area.trend === 'up' ? <TrendUpIcon /> : <TrendDownIcon />}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Newsletters / Reports */}
                  <div className="analytics-card">
                    <h3>Published Reports</h3>
                    <div className="reports-grid">
                      {newsletters.map((nl) => (
                        <div key={nl.id} className="report-card">
                          <img src={nl.image} alt={nl.title} />
                          <div className="report-content">
                            <h4>{nl.title}</h4>
                            <p>{nl.subtitle}</p>
                            <div className="report-stats">
                              <span className="stat-item">
                                <span className="stat-dot reported" />
                                {nl.stats.reported} reported
                              </span>
                              <span className="stat-item">
                                <span className="stat-dot resolved" />
                                {nl.stats.resolved} resolved
                              </span>
                            </div>
                            <span className="report-date">{nl.date}</span>
                          </div>
                          <button className="report-download">
                            <DownloadIcon />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Summary Stats */}
                  <div className="analytics-card full-width">
                    <h3>Monthly Overview</h3>
                    <div className="summary-stats">
                      <div className="summary-item">
                        <div className="summary-icon primary">
                          <IssueIcon />
                        </div>
                        <div className="summary-content">
                          <span className="summary-value">248</span>
                          <span className="summary-label">Issues Reported</span>
                        </div>
                      </div>
                      <div className="summary-item">
                        <div className="summary-icon success">
                          <CheckIcon />
                        </div>
                        <div className="summary-content">
                          <span className="summary-value">186</span>
                          <span className="summary-label">Issues Resolved</span>
                        </div>
                      </div>
                      <div className="summary-item">
                        <div className="summary-icon warning">
                          <ClockIcon />
                        </div>
                        <div className="summary-content">
                          <span className="summary-value">4.2 days</span>
                          <span className="summary-label">Avg Resolution Time</span>
                        </div>
                      </div>
                      <div className="summary-item">
                        <div className="summary-icon info">
                          <UsersIcon />
                        </div>
                        <div className="summary-content">
                          <span className="summary-value">1,247</span>
                          <span className="summary-label">Active Citizens</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* History Tab */}
            {activeTab === 'history' && (
              <motion.div
                key="history"
                className="feed-content"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <div className="history-timeline">
                  {history.map((item, index) => (
                    <motion.div
                      key={item.id}
                      className={`history-item type-${item.type}`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <div className="history-icon">
                        {item.type === 'verified' && <VerifiedIcon />}
                        {item.type === 'new' && <PlusIcon />}
                        {item.type === 'resolved' && <CheckIcon />}
                        {item.type === 'trending' && <TrendUpIcon />}
                        {item.type === 'report' && <FileIcon />}
                        {item.type === 'escalated' && <AlertIcon />}
                      </div>
                      <div className="history-content">
                        <p>{item.action}</p>
                        <span>{item.time}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

// Icons
const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const FeedIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 11a9 9 0 0 1 9 9" />
    <path d="M4 4a16 16 0 0 1 16 16" />
    <circle cx="5" cy="19" r="1" />
  </svg>
);

const MapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
    <line x1="8" y1="2" x2="8" y2="18" />
    <line x1="16" y1="6" x2="16" y2="22" />
  </svg>
);

const ChartIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

const HistoryIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const IssueIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const VerifiedIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const ProgressIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const OpenIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const TrendUpIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const TrendDownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
    <polyline points="17 18 23 18 23 12" />
  </svg>
);

const DownloadIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const UsersIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const FileIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
  </svg>
);

const AlertIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

export default PublicFeedPage;
