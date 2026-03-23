import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { auth, db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import './Home.css';

const ROLES = [
  'Site Supervisor',
  'Project Manager',
  'Purchase Manager',
  'Office/Admin Staff',
  'Intern',
  'Fresher',
  'Rooftop Site Engineer',
  'Rooftop Site Supervisor',
  'Rooftop Project Manager',
  'Ground Mounted Engineer'
];

function Home() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [experience, setExperience] = useState('');
  const [loading, setLoading] = useState(false);
  const [alreadyDone, setAlreadyDone] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    checkIfAlreadyGiven();
  }, []);

  const checkIfAlreadyGiven = async () => {
    try {
      const uid = auth.currentUser?.uid;
      if (!uid) return navigate('/');
      const docRef = doc(db, 'interviews', uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setAlreadyDone(true);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleStart = async () => {
    if (!name || !role || !experience) return toast.error('Please fill all fields!');
    setLoading(true);
    try {
      const uid = auth.currentUser?.uid;
      await setDoc(doc(db, 'interviews', uid), {
        name, role, experience,
        startedAt: new Date().toISOString()
      });
      navigate('/interview', { state: { name, role, experience, resumeURL: '' } });
    } catch (err) {
      toast.error('Error: ' + err.message);
    }
    setLoading(false);
  };

  if (alreadyDone) return (
    <div className="home-container">
      <div className="home-box" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '60px' }}>🚫</div>
        <h2 style={{ color: '#1e3a5f', margin: '15px 0' }}>Already Attempted!</h2>
        <p style={{ color: '#64748b' }}>You have already given this interview. Each candidate can only attempt once.</p>
      </div>
    </div>
  );

  return (
    <div className="home-container">
      <div className="home-box">
        <div className="home-header">
          <span>☀️</span>
          <h1>Candidate Interview</h1>
          <p>Fill your details to start the interview</p>
        </div>

        <div className="form-group">
          <label>Full Name</label>
          <input type="text" placeholder="Enter your full name" value={name} onChange={e => setName(e.target.value)} />
        </div>

        <div className="form-group">
          <label>Job Role / Designation</label>
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="">Select your role</option>
            {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label>Years of Experience</label>
          <select value={experience} onChange={e => setExperience(e.target.value)}>
            <option value="">Select experience</option>
            <option value="0">Fresher (0 years)</option>
            <option value="1">1 Year</option>
            <option value="2">2 Years</option>
            <option value="3">3 Years</option>
            <option value="4">4 Years</option>
            <option value="5">5+ Years</option>
            <option value="10">10+ Years</option>
          </select>
        </div>

        <button onClick={handleStart} disabled={loading}>
          {loading ? 'Please wait...' : 'Start Interview ➜'}
        </button>
      </div>
    </div>
  );
}

export default Home;