import React, { useState, useEffect } from 'react';
import { Search, User, Calendar, MessageSquare, Clock, ArrowLeft } from 'lucide-react';
import { API_BASE } from '../context/AuthContext';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBlogId, setSelectedBlogId] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  // Comment Form state
  const [commentForm, setCommentForm] = useState({ user: '', text: '' });
  const [submittingComment, setSubmittingComment] = useState(false);

  const categories = ['All', 'MultiVendor', 'Security', 'R & S / Enterprise'];

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/api/blogs`);
      const data = await res.json();
      if (data.success) {
        setBlogs(data.blogs);
        setFilteredBlogs(data.blogs);
      }
    } catch (err) {
      console.error("Error loading blogs:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSingleBlog = async (id) => {
    try {
      const res = await fetch(`${API_BASE}/api/blogs/${id}`);
      const data = await res.json();
      if (data.success) {
        setSelectedBlog(data.blog);
      }
    } catch (err) {
      console.error("Error loading blog details:", err);
    }
  };

  useEffect(() => {
    if (selectedBlogId) {
      fetchSingleBlog(selectedBlogId);
    } else {
      setSelectedBlog(null);
    }
  }, [selectedBlogId]);

  useEffect(() => {
    let temp = [...blogs];
    if (searchQuery.trim()) {
      temp = temp.filter(b => 
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        b.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCategory !== 'All') {
      temp = temp.filter(b => b.category === selectedCategory);
    }
    setFilteredBlogs(temp);
  }, [searchQuery, selectedCategory, blogs]);

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!commentForm.user || !commentForm.text) return;
    setSubmittingComment(true);

    try {
      const res = await fetch(`${API_BASE}/api/blogs/${selectedBlogId}/comments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(commentForm)
      });
      const data = await res.json();
      if (data.success) {
        setSelectedBlog(data.blog);
        setCommentForm({ user: '', text: '' });
        // Refresh full blogs list in background
        fetchBlogs();
      }
    } catch (err) {
      console.error("Error posting comment:", err);
    } finally {
      setSubmittingComment(false);
    }
  };

  if (selectedBlog) {
    return (
      <div className="container section-padding animate-fade-in" style={{ maxWidth: '800px' }}>
        <button 
          onClick={() => setSelectedBlogId(null)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: 'none',
            border: 'none',
            color: 'var(--text-secondary)',
            cursor: 'pointer',
            fontSize: '14px',
            marginBottom: '30px',
            transition: 'color 0.2s ease'
          }}
          className="back-btn"
        >
          <ArrowLeft size={16} /> Back to Blog List
        </button>

        <span style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {selectedBlog.category}
        </span>
        <h1 style={{ fontSize: '36px', marginTop: '10px', marginBottom: '20px', fontFamily: 'var(--font-display)' }}>{selectedBlog.title}</h1>
        
        <div style={{ display: 'flex', gap: '20px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '40px', borderBottom: '1px solid var(--border-light)', paddingBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <User size={14} />
            <span>{selectedBlog.author}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Calendar size={14} />
            <span>{selectedBlog.date}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <Clock size={14} />
            <span>{selectedBlog.readTime}</span>
          </div>
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '16px', lineHeight: '1.8', whiteSpace: 'pre-line', marginBottom: '50px' }}>
          {selectedBlog.content}
        </p>

        {/* Comments Section */}
        <section style={{ borderTop: '1px solid var(--border-light)', paddingTop: '40px' }}>
          <h3 style={{ fontSize: '20px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MessageSquare size={20} style={{ color: 'var(--accent)' }} />
            Comments ({selectedBlog.comments ? selectedBlog.comments.length : 0})
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
            {(!selectedBlog.comments || selectedBlog.comments.length === 0) ? (
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic', fontSize: '14px' }}>No comments yet. Start the conversation!</p>
            ) : (
              selectedBlog.comments.map((comment, idx) => (
                <div key={idx} className="glass-panel" style={{ padding: '20px', border: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px' }}>
                    <strong style={{ color: 'white' }}>{comment.user}</strong>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {comment.date ? new Date(comment.date).toLocaleDateString() : 'Just now'}
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px' }}>{comment.text}</p>
                </div>
              ))
            )}
          </div>

          {/* Comment Form */}
          <div className="glass-panel" style={{ padding: '30px' }}>
            <h4 style={{ fontSize: '16px', marginBottom: '15px' }}>Post a Comment</h4>
            <form onSubmit={handleCommentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input 
                type="text" 
                placeholder="Your Display Name"
                value={commentForm.user}
                onChange={(e) => setCommentForm({ ...commentForm, user: e.target.value })}
                required
                style={{ width: '100%', padding: '10px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13px' }}
              />
              <textarea 
                rows="4" 
                placeholder="Write your comment here..."
                value={commentForm.text}
                onChange={(e) => setCommentForm({ ...commentForm, text: e.target.value })}
                required
                style={{ width: '100%', padding: '10px 15px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-light)', color: 'white', outline: 'none', fontSize: '13px', resize: 'vertical' }}
              ></textarea>
              <button 
                type="submit" 
                disabled={submittingComment}
                className="hero-btn" 
                style={{ padding: '10px 25px', fontSize: '13px', width: 'fit-content', borderRadius: 'var(--radius-sm)' }}
              >
                {submittingComment ? 'Posting...' : 'Post Comment'}
              </button>
            </form>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="container section-padding animate-fade-in" style={{ position: 'relative' }}>
      <div className="glow-spot" style={{ left: '10%', top: '20%' }}></div>

      <div className="section-header">
        <span className="section-tag">Academy Tech Blog</span>
        <h2 className="section-title">Networking Knowledge</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Stay updated with tutorial logs, network design patterns, and firewall configuration cheatsheets.</p>
      </div>

      {/* Search and Category Filter Strip */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', margin: '40px 0 30px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {categories.map((cat, idx) => (
            <button 
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '8px 16px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid',
                borderColor: selectedCategory === cat ? 'var(--primary)' : 'var(--border-light)',
                backgroundColor: selectedCategory === cat ? 'var(--primary)' : 'transparent',
                color: selectedCategory === cat ? 'white' : 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '13px',
                transition: 'all 0.2s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', width: '280px' }}>
          <input 
            type="text" 
            placeholder="Search blogs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 15px 10px 40px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-light)',
              color: 'white',
              outline: 'none',
              fontSize: '13px'
            }}
          />
          <Search size={16} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
        </div>
      </div>

      {/* Blogs Listing */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '60px' }}>
          <div className="spinner" style={{ border: '4px solid rgba(255,255,255,0.1)', borderLeftColor: 'var(--accent)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite', margin: '0 auto 20px' }}></div>
          <p style={{ color: 'var(--text-secondary)' }}>Loading articles...</p>
        </div>
      ) : filteredBlogs.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 40px', color: 'var(--text-secondary)' }}>
          <h3>No articles found</h3>
          <p style={{ marginTop: '10px' }}>No blog posts matched your query. Try clearing search fields or filters.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
          {filteredBlogs.map((blog) => (
            <article 
              key={blog._id}
              className="glass-panel"
              style={{
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '15px',
                cursor: 'pointer',
                border: '1px solid var(--border-light)'
              }}
              onClick={() => setSelectedBlogId(blog._id || blog.id)}
            >
              <div>
                <span style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{blog.category}</span>
                <h3 style={{ fontSize: '20px', marginTop: '5px', marginBottom: '10px', color: 'white', lineHeight: '1.3' }}>{blog.title}</h3>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {blog.content}
                </p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '15px', marginTop: '10px', fontSize: '12px', color: 'var(--text-muted)' }}>
                <span>{blog.date}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <MessageSquare size={13} />
                  <span>{blog.comments ? blog.comments.length : 0} Comments</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Blog;
