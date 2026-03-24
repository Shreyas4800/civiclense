import { motion } from 'framer-motion';
import './IssueCard.css';

const IssueCard = ({
  id,
  type = 'infrastructure',
  title,
  description,
  location,
  date,
  image,
  status = 'open',
  upvotes = 0,
  isUpvoted = false,
  onUpvote,
  onShare,
}) => {
  const statusConfig = {
    open: { label: 'Open', className: 'status-open' },
    'in-progress': { label: 'In Progress', className: 'status-progress' },
    resolved: { label: 'Resolved', className: 'status-resolved' },
    verified: { label: 'Verified', className: 'status-verified' },
  };

  const typeConfig = {
    infrastructure: { label: 'Infrastructure', icon: InfraIcon },
    service: { label: 'Service Issue', icon: ServiceIcon },
  };

  const currentStatus = statusConfig[status] || statusConfig.open;
  const currentType = typeConfig[type] || typeConfig.infrastructure;
  const TypeIcon = currentType.icon;

  return (
    <motion.div
      className="issue-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      {image && (
        <div className="issue-card-image">
          <img src={image} alt={title} />
          <div className={`issue-card-status ${currentStatus.className}`}>
            {currentStatus.label}
          </div>
        </div>
      )}

      <div className="issue-card-content">
        <div className="issue-card-header">
          <span className="issue-card-type">
            <TypeIcon />
            {currentType.label}
          </span>
          <span className="issue-card-id">#{id}</span>
        </div>

        <h3 className="issue-card-title">{title}</h3>
        <p className="issue-card-description">{description}</p>

        <div className="issue-card-meta">
          <div className="issue-card-location">
            <LocationIcon />
            <span>{location}</span>
          </div>
          <div className="issue-card-date">
            <CalendarIcon />
            <span>{date}</span>
          </div>
        </div>

        <div className="issue-card-actions">
          <button
            className={`issue-card-upvote ${isUpvoted ? 'upvoted' : ''}`}
            onClick={() => onUpvote?.(id)}
          >
            <UpvoteIcon />
            <span>Me Too</span>
            <span className="upvote-count">{upvotes}</span>
          </button>
          <button className="issue-card-share" onClick={() => onShare?.(id)}>
            <ShareIcon />
            <span>Share</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const InfraIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 20h20" />
    <path d="M5 20V8l7-5 7 5v12" />
    <path d="M9 20v-6h6v6" />
  </svg>
);

const ServiceIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const UpvoteIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
  </svg>
);

const ShareIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
);

export default IssueCard;
