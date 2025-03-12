import React from "react";
import "../styles/RecentlyPlayed.css"; // Import CSS file

function RecentlyPlayed() {
  const recent = [
    { name: "Save Your Tears", artist: "The Weeknd" },
    { name: "Peaches", artist: "Justin Bieber" },
  ];

  return (
    <ul className="recently-played-list">
      {recent.map((song, index) => (
        <li key={index}>
          <strong>{song.name}</strong> - {song.artist}
        </li>
      ))}
    </ul>
  );
}

export default RecentlyPlayed;
