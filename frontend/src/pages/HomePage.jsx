import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import IssueCard from '../components/common/IssueCard';
import StatCard from '../components/common/StatCard';
import MapPlaceholder from '../components/common/MapPlaceholder';
import './HomePage.css';

const HomePage = () => {
  // Dummy data for demo
  const stats = [
    { title: 'Total Issues', value: '2,847', icon: IssueIcon, color: 'primary', trend: 'up', trendValue: '+12%' },
    { title: 'Resolved', value: '1,923', icon: CheckIcon, color: 'success', trend: 'up', trendValue: '+8%' },
    { title: 'In Progress', value: '624', icon: ClockIcon, color: 'warning' },
    { title: 'High Priority', value: '87', icon: AlertIcon, color: 'danger' },
  ];

  const recentIssues = [
    {
      id: '1247',
      type: 'infrastructure',
      title: 'Large pothole on MG Road near City Mall',
      description: 'Deep pothole causing traffic issues and vehicle damage. Multiple accidents reported.',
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
      description: 'Entire stretch of road is dark at night. Safety concern for pedestrians.',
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
      description: 'Water wastage and road damage due to leaking municipal water pipe.',
      location: 'Gandhi Nagar, Block C',
      date: '1 day ago',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=250&fit=crop',
      status: 'open',
      upvotes: 89,
    },
  ];

  return (
    <div className="home-page">
      <Navbar />

      <main className="home-main">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <motion.div
              className="hero-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="hero-badge">Citizen-Powered Accountability</span>
              <h1>Report. Verify. Transform.</h1>
              <p>
                Document civic issues, build undeniable data, and watch as your collective
                voice drives real change in your community.
              </p>
              <div className="hero-actions">
                <Link to="/report" className="btn btn-primary btn-lg">
                  <ReportIcon />
                  Report an Issue
                </Link>
                <Link to="/feed" className="btn btn-outline btn-lg">
                  <MapIcon />
                  View Public Feed
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <MapPlaceholder height="360px" />
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="container">
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <StatCard
                  key={stat.title}
                  {...stat}
                  delay={index * 0.1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Recent Issues Section */}
        <section className="issues-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Recent Issues in Your Area</h2>
                <p>Stay updated with the latest reports from your community</p>
              </div>
              <Link to="/feed" className="btn btn-secondary">
                View All
                <ArrowRightIcon />
              </Link>
            </div>

            <div className="issues-grid">
              {recentIssues.map((issue, index) => (
                <motion.div
                  key={issue.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <IssueCard {...issue} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-section">
          <div className="container">
            <motion.div
              className="cta-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="cta-content">
                <h2>Ready to make a difference?</h2>
                <p>
                  Every report matters. Join thousands of citizens holding
                  authorities accountable through verified civic data.
                </p>
              </div>
              <div className="cta-actions">
                <Link to="/signup" className="btn btn-primary btn-lg">
                  Get Started Free
                </Link>
                <Link to="/feed" className="btn btn-ghost btn-lg">
                  Learn More
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="brand-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10" strokeLinecap="round" />
                  <path d="M12 8v4l3 3" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <span>CivicLense</span>
            </div>
            <p>&copy; 2024 CivicLense. Empowering citizens through transparency.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Icons
const IssueIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const AlertIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const ReportIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="12" y1="18" x2="12" y2="12" />
    <line x1="9" y1="15" x2="15" y2="15" />
  </svg>
);

const MapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
    <line x1="8" y1="2" x2="8" y2="18" />
    <line x1="16" y1="6" x2="16" y2="22" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export default HomePage;
