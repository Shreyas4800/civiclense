import { useState } from 'react';
import { motion } from 'framer-motion';
import './MapPlaceholder.css';

const MapPlaceholder = ({ issues = [], onMarkerClick, height = '400px' }) => {
  const [hoveredIssue, setHoveredIssue] = useState(null);

  // Dummy marker positions for demo
  const demoMarkers = issues.length > 0 ? issues : [
    { id: 1, x: 25, y: 30, type: 'infrastructure', status: 'open', title: 'Pothole on Main St' },
    { id: 2, x: 45, y: 55, type: 'service', status: 'in-progress', title: 'Street light not working' },
    { id: 3, x: 70, y: 40, type: 'infrastructure', status: 'verified', title: 'Broken sidewalk' },
    { id: 4, x: 60, y: 70, type: 'service', status: 'open', title: 'Garbage not collected' },
    { id: 5, x: 35, y: 75, type: 'infrastructure', status: 'resolved', title: 'Water leakage fixed' },
    { id: 6, x: 80, y: 25, type: 'service', status: 'open', title: 'Park maintenance needed' },
  ];

  const statusColors = {
    open: '#ef4444',
    'in-progress': '#f59e0b',
    resolved: '#10b981',
    verified: '#0d9488',
  };

  return (
    <div className="map-placeholder" style={{ height }}>
      <div className="map-grid">
        {/* Grid lines for visual effect */}
        {[...Array(10)].map((_, i) => (
          <div key={`v-${i}`} className="map-grid-line vertical" style={{ left: `${(i + 1) * 10}%` }} />
        ))}
        {[...Array(10)].map((_, i) => (
          <div key={`h-${i}`} className="map-grid-line horizontal" style={{ top: `${(i + 1) * 10}%` }} />
        ))}
      </div>

      {/* Map markers */}
      {demoMarkers.map((marker, index) => (
        <motion.div
          key={marker.id}
          className="map-marker"
          style={{
            left: `${marker.x}%`,
            top: `${marker.y}%`,
            '--marker-color': statusColors[marker.status],
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.1, type: 'spring', stiffness: 300 }}
          onMouseEnter={() => setHoveredIssue(marker)}
          onMouseLeave={() => setHoveredIssue(null)}
          onClick={() => onMarkerClick?.(marker)}
        >
          <div className="map-marker-dot" />
          <div className="map-marker-pulse" />
        </motion.div>
      ))}

      {/* Tooltip */}
      {hoveredIssue && (
        <motion.div
          className="map-tooltip"
          style={{
            left: `${hoveredIssue.x}%`,
            top: `${hoveredIssue.y}%`,
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="map-tooltip-type">{hoveredIssue.type}</span>
          <p className="map-tooltip-title">{hoveredIssue.title}</p>
        </motion.div>
      )}

      {/* Map controls */}
      <div className="map-controls">
        <button className="map-control-btn">
          <PlusIcon />
        </button>
        <button className="map-control-btn">
          <MinusIcon />
        </button>
        <button className="map-control-btn">
          <LocateIcon />
        </button>
      </div>

      {/* Map legend */}
      <div className="map-legend">
        <div className="map-legend-item">
          <span className="legend-dot" style={{ background: statusColors.open }}></span>
          <span>Open</span>
        </div>
        <div className="map-legend-item">
          <span className="legend-dot" style={{ background: statusColors['in-progress'] }}></span>
          <span>In Progress</span>
        </div>
        <div className="map-legend-item">
          <span className="legend-dot" style={{ background: statusColors.resolved }}></span>
          <span>Resolved</span>
        </div>
      </div>

      {/* Overlay text */}
      <div className="map-overlay-text">
        <MapIcon />
        <span>Interactive Map</span>
        <p>Click on markers to view issues</p>
      </div>
    </div>
  );
};

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const MinusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const LocateIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
  </svg>
);

const MapIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
    <line x1="8" y1="2" x2="8" y2="18" />
    <line x1="16" y1="6" x2="16" y2="22" />
  </svg>
);

export default MapPlaceholder;
