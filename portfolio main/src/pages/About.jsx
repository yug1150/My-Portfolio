import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  'JavaScript',
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'HTML & CSS',
  'Bootstrap',
];

const About = () => {
  return (
    <div id="about" className="page-container" style={{ display: 'flex', alignItems: 'center', minHeight: 'calc(100vh - 80px)' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.5 }}
        style={{ width: '100%' }}
      >
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', display: 'flex', alignItems: 'center' }}>
          <span className="gradient-text" style={{ marginRight: '1rem' }}>01.</span>
          About Me
          <div style={{ content: '""', height: '1px', background: 'var(--border-color)', flex: 1, marginLeft: '2rem' }}></div>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '4rem', alignItems: 'start' }}>
          <div style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            <p style={{ marginBottom: '1.5rem' }}>
              Hello! My name is yug solanki and I enjoy creating things that live on the internet. My interest in web development started back in 2025 when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS taught me a lot about HTML & CSS!
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              Fast-forward to today, and I've had the privilege of working at an advertising agency, a start-up, and a huge corporation. My main focus these days is building accessible, inclusive products and digital experiences for a variety of clients.
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              Here are a few technologies I've been working with recently:
            </p>
            <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(140px, 200px))', gap: '10px 20px', listStyle: 'none', padding: 0 }}>
              {skills.map((skill, i) => (
                <li key={i} style={{ position: 'relative', paddingLeft: '20px', fontSize: '0.9rem' }}>
                  <span style={{ position: 'absolute', left: 0, color: 'var(--accent-blue)', lineHeight: '20px' }}>▹</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ position: 'relative', maxWidth: '300px', margin: '0 auto' }}>
            {/* The wrapper handles the hover effects */}
            <div
              style={{
                position: 'relative',
                borderRadius: '8px',
                background: 'var(--accent-blue)',
                transition: 'all 0.3s ease',
              }}
              className="image-wrapper"
              onMouseEnter={(e) => {
                e.currentTarget.querySelector('.overlay').style.opacity = 0;
                e.currentTarget.nextSibling.style.transform = 'translate(10px, 10px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.querySelector('.overlay').style.opacity = 0.5;
                e.currentTarget.nextSibling.style.transform = 'translate(20px, 20px)';
              }}
            >
              <img
                src="/profile.jpg"
                alt="Yug Solanki"
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '8px',
                  display: 'block',
                  objectFit: 'cover',
                  transition: 'all 0.3s ease'
                }}
              />
              <div
                className="overlay"
                style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0, bottom: 0,
                  backgroundColor: 'var(--accent-blue)',
                  opacity: 0.5,
                  transition: 'opacity 0.3s ease',
                  borderRadius: '8px',
                  mixBlendMode: 'screen'
                }}
              ></div>
            </div>
            {/* The decorative border behind the image */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              border: '2px solid var(--accent-blue)',
              borderRadius: '8px',
              transform: 'translate(20px, 20px)',
              zIndex: -1,
              transition: 'all 0.3s ease'
            }}></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
