import React, { useState, useRef } from "react";
import "../styles/MusicPlayer.css";

function MusicPlayer({ song }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="music-player">
      <strong>{song.name}</strong>
      <button onClick={togglePlay}>
        {isPlaying ? "Pause ⏸️" : "Play ▶️"}
      </button>
      <audio ref={audioRef} src={song.url}></audio>
    </div>
  );
}

export default MusicPlayer;
