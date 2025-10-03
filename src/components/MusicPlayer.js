import React, { useState, useRef } from "react";

function MusicPlayer({ song }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Toggle play and pause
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
      <strong>{song.name} - {song.artist}</strong>
      <button onClick={togglePlay}>
        {isPlaying ? "Pause ⏸️" : "Play ▶️"}
      </button>
      {/* Add key to force reset the audio when a new song is selected */}
      <audio ref={audioRef} key={song.id} src={song.url} />
    </div>
  );
}

export default MusicPlayer;
