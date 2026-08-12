import React, { useState } from 'react';

const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    color: '#fff',
    fontFamily: "'Segoe UI', system-ui, sans-serif",
    padding: '20px',
  },
  header: {
    textAlign: 'center',
    marginBottom: '40px',
    paddingTop: '20px',
  },
  logo: {
    fontSize: '2.8rem',
    fontWeight: 800,
    background: 'linear-gradient(90deg, #FF3B5C, #FF8A5C)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: 0,
  },
  tagline: {
    color: '#aaa',
    fontSize: '1.1rem',
    marginTop: '8px',
  },
  feed: {
    maxWidth: '640px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  card: {
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,59,92,0.25)',
    borderRadius: '16px',
    padding: '20px',
    backdropFilter: 'blur(10px)',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px',
  },
  avatar: {
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #FF3B5C, #FF8A5C)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '1.1rem',
  },
  author: {
    fontWeight: 600,
    fontSize: '1rem',
  },
  time: {
    color: '#888',
    fontSize: '0.85rem',
  },
  content: {
    lineHeight: 1.5,
    fontSize: '1.05rem',
  },
  actions: {
    display: 'flex',
    gap: '20px',
    marginTop: '14px',
    color: '#bbb',
    fontSize: '0.9rem',
  },
  btn: {
    background: 'none',
    border: 'none',
    color: 'inherit',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  footer: {
    textAlign: 'center',
    marginTop: '50px',
    color: '#666',
    fontSize: '0.85rem',
  },
};

const initialPosts = [
  {
    id: 1,
    author: 'Amina K.',
    avatar: 'A',
    time: 'il y a 12 min',
    content: 'On dit que le nouveau resto de Plateau est tenu par le cousin d\'un ministre... les prix sont vraiment "spéciaux" 👀',
    likes: 48,
    comments: 12,
  },
  {
    id: 2,
    author: 'Kofi M.',
    avatar: 'K',
    time: 'il y a 45 min',
    content: 'Rumeur confirmée : le match de ce week-end a été "arrangé". Les parieurs savent déjà 💸',
    likes: 89,
    comments: 34,
  },
  {
    id: 3,
    author: 'Fatou S.',
    avatar: 'F',
    time: 'il y a 2h',
    content: 'Qui a vu le nouveau clip de l\'artiste X ? On dirait qu\'il a copié-collé le style de Y... 🔥',
    likes: 156,
    comments: 67,
  },
];

export default function GbairaiZone() {
  const [posts, setPosts] = useState(initialPosts);

  const handleLike = (id) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  };

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.logo}>GbairaiZone 🔥</h1>
        <p style={styles.tagline}>Les ragots qui brûlent • Afrique</p>
      </header>

      <main style={styles.feed}>
        {posts.map((post) => (
          <article key={post.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={styles.avatar}>{post.avatar}</div>
              <div>
                <div style={styles.author}>{post.author}</div>
                <div style={styles.time}>{post.time}</div>
              </div>
            </div>
            <p style={styles.content}>{post.content}</p>
            <div style={styles.actions}>
              <button style={styles.btn} onClick={() => handleLike(post.id)}>
                ❤️ {post.likes}
              </button>
              <button style={styles.btn}>💬 {post.comments}</button>
              <button style={styles.btn}>↗️ Partager</button>
            </div>
          </article>
        ))}
      </main>

      <footer style={styles.footer}>
        GbairaiZone © 2026 — Les ragots qui brûlent
      </footer>
    </div>
  );
}
