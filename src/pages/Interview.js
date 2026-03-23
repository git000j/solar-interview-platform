import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { generateQuestions, scoreAnswer } from '../utils/claudeAI';
import './Interview.css';

function Interview() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [userAnswer, setUserAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!state) return navigate('/');
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    try {
      const qs = await generateQuestions(state.role, state.experience);
      setQuestions(qs);
      setLoading(false);
    } catch (err) {
      toast.error('Error loading questions!');
    }
  };

  const handleNext = async () => {
    if (!userAnswer.trim()) return toast.error('Please write an answer!');
    setSubmitting(true);
    try {
      const q = questions[current];
      const result = await scoreAnswer(q.question, q.answer, userAnswer);
      const newAnswers = [...answers, {
        question: q.question,
        userAnswer,
        correctAnswer: q.answer,
        score: result.score,
        feedback: result.feedback
      }];
      setAnswers(newAnswers);
      setUserAnswer('');

      if (current + 1 === questions.length) {
        navigate('/result', { state: { ...state, answers: newAnswers } });
      } else {
        setCurrent(current + 1);
      }
    } catch (err) {
      toast.error('Error scoring answer!');
    }
    setSubmitting(false);
  };

  if (loading) return (
    <div className="loading-screen">
      <div className="spinner"></div>
      <p>AI is generating your questions...</p>
    </div>
  );

  const q = questions[current];

  return (
    <div className="interview-container">
      <div className="interview-box">
        <div className="interview-header">
          <span>☀️ candidate Interview</span>
          <span>{state.name} | {state.role}</span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${((current) / questions.length) * 100}%` }}></div>
        </div>
        <p className="progress-text">Question {current + 1} of {questions.length}</p>

        <div className="question-box">
          <h3>Q{current + 1}. {q.question}</h3>
        </div>

        <textarea
          placeholder="Type your answer here..."
          value={userAnswer}
          onChange={e => setUserAnswer(e.target.value)}
          rows={5}
        />

        <button onClick={handleNext} disabled={submitting}>
          {submitting ? 'Scoring...' : current + 1 === questions.length ? 'Submit Interview ✓' : 'Next Question ➜'}
        </button>
      </div>
    </div>
  );
}

export default Interview;