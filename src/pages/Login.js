import React, { useState } from 'react';
import { auth } from '../firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './Login.css';

function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast.success('Login Successful!');
      navigate('/home');
    } catch (err) {
      toast.error('Login Failed: ' + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="logo">☀️</div>
        <h1>Candidate Interview</h1>
        <p>Sign in to start your interview</p>
        <button className="google-btn" onClick={handleGoogleLogin} disabled={loading}>
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" width="22" />
          {loading ? 'Signing in...' : 'Sign in with Google'}
        </button>
        <p className="note">⚠️ Use your real Google account for identity verification</p>
      </div>
    </div>
  );
}

export default Login;