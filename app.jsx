import React from 'react';
import ProfileCard from './ProfileCard';

function App() {
  return (
    <div style={{
      padding: '60px 40px',
      background: `url('https://media.giphy.com/media/xT9IgEx8SbQ1VdXlYk/giphy.gif') center/cover fixed,
                   linear-gradient(135deg, rgba(13, 31, 13, 0.85) 0%, rgba(27, 94, 32, 0.85) 25%, rgba(46, 125, 50, 0.85) 50%, rgba(27, 94, 32, 0.85) 75%, rgba(13, 31, 13, 0.85) 100%)`,
      backgroundBlendMode: 'multiply',
      backgroundAttachment: 'fixed',
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 20% 50%, rgba(76, 175, 80, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(76, 175, 80, 0.05) 0%, transparent 50%)',
        pointerEvents: 'none'
      }} />
      <h1 style={{
        marginBottom: '50px',
        fontFamily: 'Arial, sans-serif',
        fontSize: '48px',
        fontWeight: '800',
        color: '#76ff03',
        textShadow: '0 0 20px rgba(118, 255, 3, 0.8), 0 0 40px rgba(76, 175, 80, 0.5)',
        letterSpacing: '2px',
        textAlign: 'center',
        position: 'relative',
        zIndex: 1,
        textTransform: 'uppercase'
      }}>
        🟢 TEAM PROFILES 🟢
      </h1>

      <div style={{
        display: 'flex',
        gap: '30px',
        flexWrap: 'wrap',
        justifyContent: 'center',
        position: 'relative',
        zIndex: 1
      }}>

        <ProfileCard
          name="Vijay"
          age={22}
          role="Frontend Developer Intern"
          location="Chennai"
          skills={['React', 'HTML', 'CSS', 'JavaScript']}
        />

        <ProfileCard
          name="Priya"
          age={25}
          role="UI/UX Designer"
          location="Bangalore"
          skills={['Figma', 'Tailwind', 'Prototyping']}
        />

        <ProfileCard
          name="Arjun"
          age={28}
          role="Full Stack Developer"
          location="Mumbai"
          skills={['Node.js', 'MongoDB', 'React', 'Express']}
        />

      </div>
    </div>
  );
}

export default App;