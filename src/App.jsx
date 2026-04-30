import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sparkles, CheckCircle2, Upload, User, Lightbulb, BarChart3, Mail } from 'lucide-react';
import './App.css';

// Components
import BackgroundParticles from './components/BackgroundParticles';
import Header from './components/Header';
import FileUploader from './components/FileUploader';
import Dashboard from './components/Dashboard';

import { extractText } from './utils/parser';
import { calculateScore } from './utils/scoring';
import { parseResumeLocally } from './services/localParser';

function App() {
  const [isParsing, setIsParsing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileSelect = async (file) => {
    setIsParsing(true);
    setError(null);
    try {
      // 1. Extract text
      const text = await extractText(file);
      console.log("Extracted Text Length:", text.length);
      
      // 2. Parse Locally (No API required)
      const data = parseResumeLocally(text);
      
      // 3. Calculate Score
      const scoringResult = calculateScore(data, text);

      
      setResult({
        profile: {
          firstName: data.firstName,
          lastName: data.lastName,
          email: data.email
        },
        skills: data.skills,
        ...scoringResult
      });

    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to process resume. Please try again.");
    } finally {
      setIsParsing(false);
    }

  };

  return (
    <div className="app-container">
      <BackgroundParticles />
      
      <Header />

      <main className="main-content">
        <AnimatePresence mode="wait">
          {!result && !isParsing && (
            <motion.div 
              key="uploader"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="upload-wrapper-premium"
            >
              <div className="hero-text-premium">
                <p>Drop your resume below and let AI do the magic ✨</p>
              </div>
              <div className="upload-label-text">Upload Resume (PDF or DOCX)</div>
              {error && <div className="error-message">{error}</div>}
              <FileUploader onFileSelect={handleFileSelect} />
            </motion.div>
          )}

          {isParsing && (
            <motion.div 
              key="parsing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="parsing-state"
            >
              <div className="brain-animation">
                <Brain size={64} className="pulse-icon" />
              </div>
              <h3>Analyzing your resume...</h3>
              <p>Extracting skills and calculating impact</p>
            </motion.div>
          )}

          {result && !isParsing && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="result-wrapper-premium"
            >
              <div className="success-banner-premium">
                <CheckCircle2 size={18} />
                <span>Resume parsed successfully!</span>
              </div>
              
              <Dashboard data={result} />
              
              <button 
                className="reset-button-premium"
                onClick={() => setResult(null)}
              >
                Analyze Another Resume
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="footer-premium-new">
        <div className="footer-brand-new">AI Resume Parser</div>
        <div className="footer-crafted">
          Crafted with ❤️ by <span>Anoop Rath</span>
        </div>
        <div className="footer-meta">
          <span>React</span> 
          <span className="footer-dot">●</span>   
          <span>Vite</span>
          <span className="footer-dot">●</span>
          <span>Local Engine</span>    
          <span className="footer-dot">●</span>
          <span>© 2026</span>
        </div>

      </footer>

    </div>
  );
}

export default App;
