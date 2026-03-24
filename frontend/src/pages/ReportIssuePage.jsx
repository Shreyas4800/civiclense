import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import './ReportIssuePage.css';

const ReportIssuePage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [issueType, setIssueType] = useState('');
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
    location: '',
    image: null,
    imagePreview: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const issueTypes = [
    {
      id: 'infrastructure',
      label: 'Infrastructure Issue',
      description: 'Roads, bridges, buildings, water supply, drainage',
      icon: InfraIcon,
      categories: ['Pothole', 'Broken Road', 'Damaged Bridge', 'Water Leakage', 'Drainage Problem', 'Building Safety'],
    },
    {
      id: 'service',
      label: 'Service Issue',
      description: 'Electricity, garbage, public transport, cleanliness',
      icon: ServiceIcon,
      categories: ['Street Light', 'Garbage Collection', 'Public Transport', 'Park Maintenance', 'Public Toilet', 'Traffic Signal'],
    },
  ];

  const handleTypeSelect = (type) => {
    setIssueType(type);
    setFormData({ ...formData, category: '' });
    setStep(2);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData({
          ...formData,
          image: file,
          imagePreview: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log('Issue submitted:', { issueType, ...formData });
    setIsSubmitting(false);
    setStep(4); // Success step
  };

  const selectedType = issueTypes.find((t) => t.id === issueType);

  return (
    <div className="report-page">
      <Navbar />

      <main className="report-main">
        <div className="container">
          {/* Progress Bar */}
          <div className="report-progress">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
            <div className="progress-steps">
              {['Type', 'Details', 'Review', 'Done'].map((label, index) => (
                <div
                  key={label}
                  className={`progress-step ${step > index ? 'completed' : ''} ${step === index + 1 ? 'active' : ''}`}
                >
                  <div className="step-circle">{step > index + 1 ? <CheckIcon /> : index + 1}</div>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Select Type */}
            {step === 1 && (
              <motion.div
                key="step1"
                className="report-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="step-header">
                  <h1>What type of issue are you reporting?</h1>
                  <p>Select the category that best describes your civic concern</p>
                </div>

                <div className="type-cards">
                  {issueTypes.map((type) => (
                    <motion.button
                      key={type.id}
                      className="type-card"
                      onClick={() => handleTypeSelect(type.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="type-icon">
                        <type.icon />
                      </div>
                      <div className="type-content">
                        <h3>{type.label}</h3>
                        <p>{type.description}</p>
                      </div>
                      <ArrowIcon />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Details */}
            {step === 2 && (
              <motion.div
                key="step2"
                className="report-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="step-header">
                  <button className="back-btn" onClick={() => setStep(1)}>
                    <BackIcon />
                    Back
                  </button>
                  <h1>Provide issue details</h1>
                  <p>Help us understand the problem better</p>
                </div>

                <form className="report-form" onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
                  <div className="form-group">
                    <label>Category</label>
                    <div className="category-chips">
                      {selectedType?.categories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          className={`category-chip ${formData.category === cat ? 'selected' : ''}`}
                          onClick={() => setFormData({ ...formData, category: cat })}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input
                      id="title"
                      type="text"
                      className="input"
                      placeholder="Brief description of the issue"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                      id="description"
                      className="input"
                      placeholder="Provide more details about the issue, its impact, and how long it has been present..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="location">Location</label>
                    <div className="location-input">
                      <LocationIcon />
                      <input
                        id="location"
                        type="text"
                        className="input"
                        placeholder="Enter address or use current location"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        required
                      />
                      <button type="button" className="locate-btn">
                        <LocateIcon />
                      </button>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Photo Evidence</label>
                    <div className="image-upload">
                      {formData.imagePreview ? (
                        <div className="image-preview">
                          <img src={formData.imagePreview} alt="Preview" />
                          <button
                            type="button"
                            className="remove-image"
                            onClick={() => setFormData({ ...formData, image: null, imagePreview: null })}
                          >
                            <CloseIcon />
                          </button>
                        </div>
                      ) : (
                        <label className="upload-zone">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            hidden
                          />
                          <CameraIcon />
                          <span>Click to upload or drag and drop</span>
                          <span className="upload-hint">PNG, JPG up to 10MB</span>
                        </label>
                      )}
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn btn-primary btn-lg">
                      Continue to Review
                      <ArrowIcon />
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Step 3: Review */}
            {step === 3 && (
              <motion.div
                key="step3"
                className="report-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className="step-header">
                  <button className="back-btn" onClick={() => setStep(2)}>
                    <BackIcon />
                    Back
                  </button>
                  <h1>Review your report</h1>
                  <p>Make sure everything looks correct before submitting</p>
                </div>

                <div className="review-card">
                  <div className="review-section">
                    <span className="review-label">Issue Type</span>
                    <span className="review-value">
                      <span className={`type-badge ${issueType}`}>
                        {selectedType?.label}
                      </span>
                    </span>
                  </div>

                  <div className="review-section">
                    <span className="review-label">Category</span>
                    <span className="review-value">{formData.category}</span>
                  </div>

                  <div className="review-section">
                    <span className="review-label">Title</span>
                    <span className="review-value">{formData.title}</span>
                  </div>

                  <div className="review-section">
                    <span className="review-label">Description</span>
                    <span className="review-value description">{formData.description}</span>
                  </div>

                  <div className="review-section">
                    <span className="review-label">Location</span>
                    <span className="review-value">
                      <LocationIcon />
                      {formData.location}
                    </span>
                  </div>

                  {formData.imagePreview && (
                    <div className="review-section">
                      <span className="review-label">Photo Evidence</span>
                      <div className="review-image">
                        <img src={formData.imagePreview} alt="Evidence" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="form-actions">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Report
                        <SendIcon />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Success */}
            {step === 4 && (
              <motion.div
                key="step4"
                className="report-step success-step"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                <div className="success-icon">
                  <CheckCircleIcon />
                </div>
                <h1>Report Submitted Successfully!</h1>
                <p>
                  Your issue has been recorded and will be verified by our community.
                  You&apos;ll receive updates as the status changes.
                </p>
                <div className="success-info">
                  <div className="info-item">
                    <span>Report ID</span>
                    <strong>#CL-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</strong>
                  </div>
                  <div className="info-item">
                    <span>Status</span>
                    <span className="status-badge">Pending Verification</span>
                  </div>
                </div>
                <div className="success-actions">
                  <button className="btn btn-primary btn-lg" onClick={() => navigate('/feed')}>
                    View Public Feed
                  </button>
                  <button className="btn btn-secondary btn-lg" onClick={() => { setStep(1); setIssueType(''); setFormData({ category: '', title: '', description: '', location: '', image: null, imagePreview: null }); }}>
                    Report Another Issue
                  </button>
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

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const BackIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const LocationIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const LocateIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
  </svg>
);

const CameraIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

export default ReportIssuePage;
