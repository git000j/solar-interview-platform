import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import './Result.css';

function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [emailSent, setEmailSent] = useState(false);

  const totalScore = state?.answers?.reduce((sum, a) => sum + a.score, 0) || 0;

  useEffect(() => {
    if (!state) return navigate('/');
    if (totalScore >= 70) sendEmail();
  }, []);

  const sendEmail = async () => {
    try {
      await emailjs.send(
        'service_hi42nta',
        'template_wz8ccue',
        {
          to_email: 'tapb13954@gmail.com',
          candidate_name: state.name,
          candidate_role: state.role,
          candidate_experience: state.experience,
          candidate_score: totalScore,
        },
        'HsXERbDtgyCK5w8IW'
      );
      setEmailSent(true);
    } catch (err) {
      console.error('Email error:', err);
    }
  };

  const getGrade = () => {
    if (totalScore >= 90) return { grade: 'Excellent', color: '#22c55e' };
    if (totalScore >= 70) return { grade: 'Good', color: '#f97316' };
    if (totalScore >= 50) return { grade: 'Average', color: '#eab308' };
    return { grade: 'Needs Improvement', color: '#ef4444' };
  };

  const { grade, color } = getGrade();

  return (
    <div className="result-container">
      <div className="result-box">
        <div className="result-header">
          <span>☀️</span>
          <h1>Interview Complete!</h1>
          <p>{state?.name} | {state?.role}</p>
        </div>

        <div className="score-circle" style={{ borderColor: color }}>
          <span className="score-number" style={{ color }}>{totalScore}</span>
          <span className="score-total">/100</span>
          <span className="score-grade" style={{ color }}>{grade}</span>
        </div>

        {totalScore >= 70 && (
          <div className="success-msg">
            🎉 Congratulations! You passed! {emailSent ? 'HR has been notified.' : ''}
          </div>
        )}
        {totalScore < 70 && (
          <div className="fail-msg">
            Keep practicing! You need 70+ to pass.
          </div>
        )}

        <div className="answers-list">
          <h3>Review Your Answers:</h3>
          {state?.answers?.map((a, i) => (
            <div className="answer-card" key={i}>
              <p className="q-text">Q{i + 1}. {a.question}</p>
              <p className="your-ans">Your Answer: {a.userAnswer}</p>
              <p className="correct-ans">Correct Answer: {a.correctAnswer}</p>
              <p className="feedback">Feedback: {a.feedback}</p>
              <span className="mark-badge">{a.score}/5</span>
            </div>
          ))}
        </div>

        <button onClick={() => navigate('/home')}>Go Back</button>
      </div>
    </div>
  );
}

export default Result;