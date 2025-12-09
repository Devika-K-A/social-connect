import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import CommentForm from './CommentForm';
import axios from 'axios';
import { HeartIcon, ChatBubbleLeftIcon, ShareIcon, TrashIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';

const Post = ({ post, onNewComment, onLike, onCommentDeleted, onDeletePost }) => {
  const [showComments, setShowComments] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const formatDate = (dateString) => {
    // ... existing formatDate code ...
    // Ensure dateString is treated as UTC
    const date = new Date(dateString.endsWith('Z') ? dateString : dateString + 'Z');
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) {
      return 'just now';
    } else if (diffInSeconds < 3600) {
      return `${Math.floor(diffInSeconds / 60)}m ago`;
    } else if (diffInSeconds < 86400) {
      return `${Math.floor(diffInSeconds / 3600)}h ago`;
    } else if (diffInSeconds < 604800) {
      return `${Math.floor(diffInSeconds / 86400)}d ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const { user } = useAuth();
  // ... existing handlers ...
  const handleLike = () => {
    onLike(post.id);
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      const response = await axios.delete(`http://localhost:5000/comment/${commentId}`);
      if (response.data.success) {
        onCommentDeleted(post.id, commentId);
      }
    } catch (error) {
      alert('Failed to delete comment');
    }
  };

  return (
    <div className="card post">
      <div className="post-header">
        <div className="user-avatar">
          {post.avatar_url ? (
            <img src={post.avatar_url} alt={post.full_name} />
          ) : (
            <span>{post.full_name?.charAt(0) || 'U'}</span>
          )}
        </div>
        <div className="post-info" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3>{post.full_name}</h3>
          <span>@{post.username} • {formatDate(post.created_at)}</span>
        </div>
      </div>

      <div className="post-content">
        <p className="post-text">{post.content}</p>

        {post.image_path && (
          <div className="post-image" onClick={() => setShowModal(true)}>
            <img
              src={`http://localhost:5000/${post.image_path}`}
              alt="Post content"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        )}
      </div>

      <div className="post-actions">
        <button
          className={`action-btn ${post.is_liked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          {post.is_liked ? (
            <HeartIconSolid style={{ width: 20, height: 20 }} />
          ) : (
            <HeartIcon style={{ width: 20, height: 20 }} />
          )}
          <span>{post.likes}</span>
        </button>

        <button
          className="action-btn"
          onClick={() => setShowComments(!showComments)}
        >
          <ChatBubbleLeftIcon style={{ width: 20, height: 20 }} />
          <span>{post.comments.length}</span>
        </button>

        {user && user.id === post.user_id && (
          <button
            className="action-btn"
            onClick={() => onDeletePost(post.id)}
            title="Delete Post"
            style={{ marginLeft: 'auto', color: 'var(--danger)' }}
          >
            <TrashIcon style={{ width: 20, height: 20 }} />
          </button>
        )}
      </div>

      {showComments && (
        <div className="comments-section fade-in">
          <div className="comments-list">
            {post.comments.map((comment) => (
              <div key={comment.id} className="comment">
                <div className="user-avatar" style={{ width: 32, height: 32, fontSize: '0.8rem', alignSelf: 'flex-start', marginTop: '4px' }}>
                  {comment.avatar_url ? (
                    <img src={comment.avatar_url} alt={comment.full_name} />
                  ) : (
                    <span>{comment.full_name?.charAt(0) || 'U'}</span>
                  )}
                </div>

                <div className="comment-bubble">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{comment.full_name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{formatDate(comment.created_at)}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      {comment.vulgarity_score >= 5 && (
                        <span className={`moderation-flag ${comment.vulgarity_score >= 8 ? 'flag-blocked' : 'flag-warning'}`}>
                          {comment.vulgarity_score >= 8 ? 'Toxic' : 'Flagged'}
                        </span>
                      )}

                      {user && user.id === comment.user_id && (
                        <button
                          onClick={() => handleDeleteComment(comment.id)}
                          title="Delete"
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-light)', padding: '2px' }}
                        >
                          <TrashIcon style={{ width: 14, height: 14 }} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div style={{ fontSize: '0.9rem', lineHeight: '1.4' }}>{comment.content}</div>
                </div>
              </div>
            ))}
          </div>

          <CommentForm
            postId={post.id}
            onCommentAdded={onNewComment}
          />
        </div>
      )}

      {showModal && (
        <div className="image-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="image-modal-content" onClick={e => e.stopPropagation()}>
            <img
              src={`http://localhost:5000/${post.image_path}`}
              alt="Full size"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default Post;