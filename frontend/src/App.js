import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthForm from './components/AuthForm';
import Header from './components/Header';
import PostForm from './components/PostForm';
import PostList from './components/PostList';
import LoadingSpinner from './components/LoadingSpinner';

const API_BASE_URL = 'http://localhost:5000';

function AppContent() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated, loading: authLoading } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchPosts();
    }
  }, [isAuthenticated]);

  const fetchPosts = async (background = false) => {
    try {
      if (!background) setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/posts`);
      if (response.data.success) {
        setPosts(response.data.posts);
      } else {
        setError('Failed to fetch posts');
      }
    } catch (err) {
      setError('Error connecting to server');
      console.error('Error fetching posts:', err);
    } finally {
      if (!background) setLoading(false);
    }
  };

  const handleNewPost = () => {
    fetchPosts(true);
  };

  const handleNewComment = () => {
    fetchPosts(true);
  };

  const handleLike = async (postId) => {
    // Optimistic update
    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === postId) {
          const newLiked = !post.is_liked;
          return {
            ...post,
            is_liked: newLiked,
            likes: newLiked ? post.likes + 1 : post.likes - 1
          };
        }
        return post;
      })
    );

    try {
      const response = await axios.post(`${API_BASE_URL}/like/${postId}`);

      // Update with actual server data to ensure consistency
      if (response.data.success) {
        setPosts(prevPosts =>
          prevPosts.map(post => {
            if (post.id === postId) {
              return {
                ...post,
                is_liked: response.data.liked,
                likes: response.data.likes
              };
            }
            return post;
          })
        );
      }
    } catch (err) {
      console.error('Error liking post:', err);
      // Revert optimistic update on error
      fetchPosts();
    }
  };

  const handleCommentDeleted = (postId, commentId) => {
    setPosts(prevPosts =>
      prevPosts.map(post =>
        post.id === postId
          ? { ...post, comments: post.comments.filter(comment => comment.id !== commentId) }
          : post
      )
    );
  };

  const handleDeletePost = async (postId) => {
    if (!window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await axios.delete(`${API_BASE_URL}/posts/${postId}`);
      if (response.data.success) {
        setPosts(prevPosts => prevPosts.filter(post => post.id !== postId));
      }
    } catch (err) {
      console.error('Error deleting post:', err);
      setError('Failed to delete post');
      setTimeout(() => setError(null), 3000);
    }
  };

  const createSeedData = async () => {
    try {
      await axios.post(`${API_BASE_URL}/seed`);
      fetchPosts();
    } catch (err) {
      console.error('Error creating seed data:', err);
    }
  };

  if (authLoading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <AuthForm />;
  }

  if (loading) {
    return (
      <div className="App">
        <Header />
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="App">
      <Header />

      {error && (
        <div className="card" style={{ background: 'var(--danger-bg)', borderColor: 'var(--danger)', color: 'var(--danger)', padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>{error}</span>
          <button onClick={fetchPosts} className="btn" style={{ background: 'white', border: '1px solid var(--danger)', color: 'var(--danger)' }}>Retry</button>
        </div>
      )}

      <main className="main-content">
        {posts.length === 0 && !loading && (
          <div className="card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👋</div>
            <h2 style={{ color: 'var(--text-main)', marginBottom: '0.5rem' }}>Welcome to Social Connect!</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '400px', margin: '0 auto 2rem' }}>
              You're all set to start sharing. Create your first post or load some sample data to see how it looks.
            </p>
            <button onClick={createSeedData} className="btn btn-primary">
              Load Sample Posts
            </button>
          </div>
        )}

        <PostForm onPostCreated={handleNewPost} />
        <PostList
          posts={posts}
          onNewComment={handleNewComment}
          onLike={handleLike}
          onCommentDeleted={handleCommentDeleted}
          onDeletePost={handleDeletePost}
        />
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
