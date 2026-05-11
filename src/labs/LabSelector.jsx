import React from 'react';
import MusicPlayerCard from './Day1-MusicPlayerCard/MusicPlayerCard';
import MezmurrCard from './Day1-MusicPlayerCard/MezmurrCard';

const LabSelector = () => {
  return (
    <div className="lab-selector">
      <header>
        <h1>Week 1: Foundations</h1>
        <p>Day 1: Music Player Card</p>
      </header>
      
      <main>
        <MusicPlayerCard />
        <br />
        <MezmurrCard />

      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        .lab-selector {
          width: 100%;
        }
        header {
          margin-bottom: 3rem;
          text-align: center;
        }
        header h1 {
          font-size: 2.5rem;
          margin: 0;
          background: linear-gradient(to right, #60a5fa, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        header p {
          color: #94a3b8;
          font-size: 1.1rem;
        }
      `}} />
    </div>
  );
};

export default LabSelector;
