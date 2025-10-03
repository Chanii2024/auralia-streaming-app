import React, { useState, useEffect } from "react";
import { database, auth } from "../firebase";
import { ref, onValue } from "firebase/database";
import "../styles/RecentlyPlayed.css"; // Import CSS file

function RecentlyPlayed() {
  const [recentSongs, setRecentSongs] = useState([]);

  useEffect(() => {
    if (auth.currentUser) {
      const recentSongsRef = ref(database, `users/${auth.currentUser.uid}/recentlyPlayed`);
      onValue(recentSongsRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const sortedSongs = Object.entries(data)
            .map(([id, value]) => ({ id, ...value }))
            .sort((a, b) => b.timestamp - a.timestamp); // Sort by timestamp (most recent first)
          setRecentSongs(sortedSongs);
        }
      });
    }
  }, []);

  return (
    <div className="recently-played">
      <h3>Recently Played</h3>
      {recentSongs.length === 0 ? (
        <p>No recently played songs.</p>
      ) : (
        <ul className="recently-played-list">
          {recentSongs.map((song) => (
            <li key={song.id}>
              <strong>{song.name}</strong> - {song.artist}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RecentlyPlayed;
