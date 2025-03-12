import React from "react";
import "../styles/TrendingSongs.css"; // Add CSS if needed

function TrendingSongs() {
  const trending = [
    { name: "Blinding Lights", artist: "The Weeknd" },
    { name: "Levitating", artist: "Dua Lipa" },
    { name: "Industry Baby", artist: "Lil Nas X" },
  ];

  return (
    <ul className="trending-list">
      {trending.map((song, index) => (
        <li key={index}>
          <strong>{song.name}</strong> - {song.artist}
        </li>
      ))}
    </ul>
  );
}

export default TrendingSongs;
