import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { PhotoIcon } from '@heroicons/react/24/outline';

const API_BASE_URL = 'http://localhost:5000';

const PostForm = ({ onPostCreated }) => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      setMessage('Please write something to share');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('content', content);
      if (image) {
        formData.append('image', image);
      }

      const response = await axios.post(`${API_BASE_URL}/posts`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        setMessage('Post shared successfully! 🎉');
        setContent('');
        setImage(null);
        // Reset file input
        const fileInput = document.getElementById('image-input');
        if (fileInput) fileInput.value = '';

        onPostCreated();

        // Clear success message after 3 seconds
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Failed to create post');
      }
    } catch (err) {
      setMessage('Error creating post: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setMessage('Image must be smaller than 5MB');
        return;
      }
      setImage(file);
    }
  };

  return (
    <div className="card post-form">
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', padding: '1rem' }}>
          <div className="user-avatar" style={{ marginTop: '0.25rem' }}>
            {user?.avatar_url ? (
              <img src={user.avatar_url} alt={user.full_name} />
            ) : (
              <span>{user?.full_name?.charAt(0) || 'U'}</span>
            )}
          </div>

          <textarea
            className="input-base"
            placeholder={`What's on your mind, ${user?.full_name?.split(' ')[0]}?`}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows="3"
            style={{ resize: 'none', background: 'transparent', border: 'none', padding: '0.5rem 0', boxShadow: 'none' }}
            required
          />
        </div>

        {image && (
          <div style={{ marginLeft: '3.5rem', marginBottom: '1rem', position: 'relative', maxWidth: '200px' }}>
            <img src={URL.createObjectURL(image)} alt="Preview" style={{ width: '100%', borderRadius: '8px', border: '1px solid var(--border-color)' }} />
            <button
              onClick={() => setImage(null)}
              type="button"
              style={{ position: 'absolute', top: 5, right: 5, background: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', borderRadius: '50%', width: 24, height: 24, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              ×
            </button>
          </div>
        )}

        <div className="form-actions" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginLeft: '3.5rem', borderTop: '1px solid var(--bg-input)', paddingTop: '0.75rem', padding: '1rem' }}>
          <div>
            <label htmlFor="image-input" className="btn btn-ghost btn-sm" style={{ cursor: 'pointer', color: 'var(--primary)' }}>
              <PhotoIcon style={{ width: 20, height: 20 }} />
              <span style={{ fontSize: '0.9rem' }}>Photo</span>
            </label>
            <input
              id="image-input"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              style={{ display: 'none' }}
            />
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '0.4rem 1.25rem' }}>
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>

      {message && (
        <div className={`message ${message.includes('Error') || message.includes('Failed') ? 'error' : 'success'}`} style={{ marginTop: '1rem', padding: '0.75rem', borderRadius: '0.5rem', background: message.includes('Error') ? 'var(--danger-bg)' : 'var(--success-bg)', color: message.includes('Error') ? 'var(--danger)' : 'var(--success-text)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {message}
        </div>
      )}
    </div>
  );
};

export default PostForm;