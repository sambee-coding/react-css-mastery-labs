import React from 'react';
import './MusicPlayerCard.css';
import songImage from "../../assets/calm.jpg"

const MusicPlayerCard = () => {
  return (
    <div className="music-player-container">
      {/* Step 1: Create the card container */}
      <div className='player-card'>
        <div className='album-image'>
          <img src={songImage} alt="song image" />
        </div>
        <div className='song-details'>
          <h1 className='song-titile'>Melodies of Wind</h1>
          <p className='artist-name'> Unknown-track</p>

        </div>
        <div className='progress-container'>
          <div className='progress-bar'>
            <div className='progress-fill'>
            </div>
          </div>
          <div className='time-info'>
            <span>1:24</span>
            <span>3:43</span>
          </div>

        </div>
        <div className='controls'>
          <button className='play-button'>
            <div className='play-icon'></div>
          </button>

        </div>

      </div>
    
       
        
      </div>
   
  );
};

export default MusicPlayerCard;
