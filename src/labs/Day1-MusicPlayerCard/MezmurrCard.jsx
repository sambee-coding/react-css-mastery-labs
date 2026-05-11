import React from "react";
import './MezmurCard.css';
import Mezmurimage from '../../assets/holy.jpg'
function MezmurrCard() {
    return(
<>
<div className="Mezmur-player-contianer">
    <div className="Mezmur-player">
        <div className="Mezmur-image">
<img src={Mezmurimage} alt="" />
        </div>
        <div className="Mezmur-deatiales">
            <h1 className="Mezmur-Name"> ያዳነኝን አውቀዋለሁ </h1>
            <p className="Mezmur-singer-name">   ሊቀ መዘምራን ቴዎድሮስ </p>
        </div>
          <div className='progress-container'>
          <div className='progress-bar'>
            <div className='progress-fill-mezmur'>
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

</>
    )
}

export default MezmurrCard;