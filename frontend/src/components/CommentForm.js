import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { PaperAirplaneIcon } from '@heroicons/react/24/outline';

const API_BASE_URL = 'http://localhost:5000';

const CommentForm = ({ postId, onCommentAdded }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const response = await axios.post(`${API_BASE_URL}/comment`, {
        post_id: postId,
        content: content
      });

      if (response.data.success) {
        setMessage(response.data.message);
        setMessageType('success');
        setContent('');
        onCommentAdded();

        setTimeout(() => {
          setMessage('');
          setMessageType('');
        }, 3000);
      }
    } catch (err) {
      const errorData = err.response?.data;
      const errorMessage = errorData?.error || 'Error adding comment';

      if (errorData?.blocked) {
        setMessage(errorMessage);
        setMessageType('blocked');
        setTimeout(() => setContent(''), 2000);
      } else if (errorData?.warning) {
        setMessage(errorMessage);
        setMessageType('warning');
      } else {
        setMessage(errorMessage);
        setMessageType('error');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="comment-form" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
      <form onSubmit={handleSubmit} style={{ position: 'relative' }}>
        <input
          type="text"
          className="input-base"
          placeholder="Add a comment..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={messageType === 'blocked'}
          style={{ paddingRight: '2.5rem', borderRadius: '1.5rem' }}
        />
        <button
          type="submit"
          disabled={loading || !content.trim() || messageType === 'blocked'}
          style={{
            position: 'absolute',
            right: '0.5rem',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            color: content.trim() ? 'var(--primary)' : 'var(--text-light)',
            cursor: content.trim() ? 'pointer' : 'default',
            padding: '0.25rem',
            display: 'flex',
            alignItems: 'center'
          }}
        >
          <PaperAirplaneIcon style={{ width: 20, height: 20 }} />
        </button>
      </form>

      {message && (
        <div className={
          messageType === 'blocked' ? 'flag-blocked' :
            messageType === 'warning' ? 'flag-warning' :
              messageType === 'error' ? 'flag-blocked' :
                'status-success'
        } style={{
          marginTop: '0.5rem',
          fontSize: '0.8rem',
          padding: '0.25rem 0.5rem',
          borderRadius: '4px',
          display: 'inline-block'
        }}>
          {messageType === 'blocked' && '🚫 '}
          {messageType === 'warning' && '⚠️ '}
          {message}
        </div>
      )}
    </div>
  );
};

export default CommentForm;