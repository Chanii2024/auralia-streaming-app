import React, { useState, useEffect } from "react";
import { database } from "../firebase";
import { ref, onValue } from "firebase/database";  // Importing Firebase's ref and onValue for real-time data

function TrendingSongs() {
  const [trendingSongs, setTrendingSongs] = useState([]);

  useEffect(() => {
    // Fetch songs sorted by play count in real-time
    const songsRef = ref(database, "music");
    onValue(songsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const songsArray = Object.entries(data).map(([id, value]) => ({
          id,
          ...value,
        }));
        // Sort songs by play count (highest first)
        songsArray.sort((a, b) => (b.playCount || 0) - (a.playCount || 0));
        setTrendingSongs(songsArray);  // Update state with sorted songs
      }
    });
  }, []);

  return (
    <div className="trending-list">
      
      {trendingSongs.length === 0 ? (
        <p>No trending songs available.</p>
      ) : (
        trendingSongs.slice(0, 5).map((song) => (
          <li key={song.id}>
            <strong>{song.name}</strong> - {song.artist} ({song.playCount || 0} plays)
          </li>
        ))
      )}
    </div>
  );
}

export default TrendingSongs;
