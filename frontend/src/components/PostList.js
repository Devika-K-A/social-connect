import React from 'react';
import Post from './Post';

const PostList = ({ posts, onNewComment, onLike, onCommentDeleted, onDeletePost }) => {
  if (!posts || posts.length === 0) {
    return (
      <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        <h3 style={{ marginTop: 0, color: 'var(--text-main)' }}>No posts yet</h3>
        <p>Be the first to share something!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-main)' }}>Recent Posts</h2>
      <div className="post-list">
        {posts.map((post) => (
          <Post
            key={post.id}
            post={post}
            onNewComment={onNewComment}
            onLike={onLike}
            onCommentDeleted={onCommentDeleted}
            onDeletePost={onDeletePost}
          />
        ))}
      </div>
    </div>
  );
};

export default PostList;