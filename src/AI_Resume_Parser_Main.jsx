import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, Sparkles, CheckCircle2, Upload, User, Lightbulb, 
  BarChart3, Mail, Zap, Target, Download, Link as LinkIcon, 
  Info, Star, Phone
} from 'lucide-react';
import * as pdfjs from 'pdfjs-dist';
import mammoth from 'mammoth';

// --- STYLES (Inline for a single file demo) ---
// Note: In a real app, these are in separate CSS files.
const styles = {
  appContainer: "app-container-premium",
  hero: "hero-section-premium",
  card: "glass-card-premium",
  button: "action-button-premium"
};

// --- LOGIC: TEXT EXTRACTION ---
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

const extractText = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  if (file.type === 'application/pdf') {
    const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;
    let text = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      text += content.items.map(item => item.str).join('\n') + '\n';
    }
    return text;
  } else if (file.name.endsWith('.docx')) {
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
  }
  throw new Error('Unsupported file type');
};

// --- LOGIC: LOCAL PARSER ---
const parseResumeLocally = (text) => {
  const textLower = text.toLowerCase();
  const lines = text.trim().split('\n');
  
  // Extract Email
  const emailMatch = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  const email = emailMatch ? emailMatch[0] : "Not found";

  // Extract Phone
  const phoneMatch = text.match(/[\+]?[\d\s\-\(\)]{10,}/);
  const phone = phoneMatch ? phoneMatch[0].trim() : "Not found";

  // Extract Name (Heuristic)
  let firstName = "Candidate", lastName = "";
  const candidateLines = lines.map(l => l.trim()).filter(l => l.length > 2);
  for (const line of candidateLines) {
    const lower = line.toLowerCase();
    if (['resume', 'cv', 'curriculum vitae'].includes(lower) || lower.includes('@') || (line.match(/\d/g) || []).length > 6) continue;
    const parts = line.split(/\s+/).filter(p => p.length > 0);
    if (parts.length >= 2) {
      firstName = parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
      lastName = parts.slice(1, 3).map(p => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase()).join(' ');
      break;
    }
  }

  // Extract Skills
  const skillKeywords = ["Python", "JavaScript", "React", "Node.js", "SQL", "AWS", "Docker", "Git", "Machine Learning"];
  const foundSkills = skillKeywords.filter(skill => textLower.includes(skill.toLowerCase()));

  return { firstName, lastName, email, phone, skills: foundSkills };
};

// --- LOGIC: SCORING ENGINE ---
const calculateScore = (data, text) => {
  const textLower = text.toLowerCase();
  const wordCount = text.split(/\s+/).length;
  
  // Section Detection
  const sections = ["experience", "education", "projects", "skills", "summary"];
  const foundSections = sections.filter(s => textLower.includes(s));
  const sectionsScore = foundSections.length * 5;

  // Impact Verbs
  const verbs = ["developed", "implemented", "managed", "led", "optimized"];
  const actionCount = verbs.filter(v => textLower.includes(v)).length;
  const impactScore = actionCount * 3;

  const totalScore = Math.min(sectionsScore + impactScore + (data.skills.length * 5) + 30, 100);
  
  const tier = totalScore >= 80 ? { name: "Excellent", icon: "🏆", color: "#818cf8" } :
               totalScore >= 60 ? { name: "Great", icon: "✨", color: "#34d399" } :
               { name: "Needs Work", icon: "⚠️", color: "#ef4444" };

  return { score: totalScore, tier, stats: { skillsCount: data.skills.length, wordCount, sectionsCount: foundSections.length } };
};

// --- COMPONENTS ---

const Dashboard = ({ result }) => {
  const { profile, skills, score, tier, stats } = result;
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="dashboard-premium">
      <div className="score-header-premium" style={{ borderColor: tier.color }}>
        <div className="score-circle" style={{ color: tier.color }}>{score}</div>
        <div className="tier-info">
          <h3>{tier.icon} {tier.name} Resume</h3>
          <p>Overall compatibility and impact score</p>
        </div>
      </div>

      <div className="grid-details-premium">
        <div className="glass-card-premium">
          <div className="card-title"><User size={18} /> Profile</div>
          <p><strong>{profile.firstName} {profile.lastName}</strong></p>
          <p>{profile.email}</p>
        </div>
        <div className="glass-card-premium">
          <div className="card-title"><Brain size={18} /> Skills</div>
          <div className="skills-cloud-premium">
            {skills.map((s, i) => <span key={i} className="skill-tag-premium">{s}</span>)}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- MAIN APP COMPONENT ---

export default function AI_Resume_Parser() {
  const [isParsing, setIsParsing] = useState(false);
  const [result, setResult] = useState(null);

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setIsParsing(true);
    try {
      const text = await extractText(file);
      const data = parseResumeLocally(text);
      const score = calculateScore(data, text);
      setResult({ profile: data, skills: data.skills, ...score });
    } catch (err) {
      alert(err.message);
    } finally {
      setIsParsing(false);
    }
  };

  return (
    <div className="app-shell-premium">
      <header className="header-premium">
        <div className="logo-premium"><Sparkles /> AI Resume Parser</div>
        <nav>Local • High Performance • Private</nav>
      </header>

      <main className="content-premium">
        <AnimatePresence mode="wait">
          {!result && !isParsing && (
            <motion.div key="upload" className="hero-premium">
              <h1>Analyze Your Resume with AI</h1>
              <p>Get instant feedback on your resume's impact, skills, and structure.</p>
              <div className="upload-zone-premium">
                <input type="file" onChange={handleFile} id="fileInput" hidden />
                <label htmlFor="fileInput" className="upload-btn-premium">
                  <Upload size={20} /> Upload Resume
                </label>
              </div>
            </motion.div>
          )}

          {isParsing && (
            <motion.div key="loading" className="loading-premium">
              <Brain size={64} className="pulse-icon" />
              <h2>Processing Resume...</h2>
            </motion.div>
          )}

          {result && !isParsing && (
            <div key="result">
              <Dashboard result={result} />
              <button className="reset-btn" onClick={() => setResult(null)}>Analyze Another</button>
            </div>
          )}
        </AnimatePresence>
      </main>

      <footer className="footer-premium">
        Created with ❤️ by Anoop Rath
      </footer>
    </div>
  );
}
