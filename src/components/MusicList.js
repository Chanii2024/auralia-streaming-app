import React, { useState, useEffect } from "react";
import { database } from "../firebase";
import { ref, onValue } from "firebase/database";
import MusicPlayer from "./MusicPlayer"; // Import the new player

function MusicList() {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    const musicRef = ref(database, "music/");
    onValue(musicRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const songList = Object.values(data);
        setSongs(songList);
      }
    });
  }, []);

  return (
    <div>
      <h2>Available Songs</h2>
      {songs.length === 0 ? (
        <p>No songs available</p>
      ) : (
        <ul>
          {songs.map((song, index) => (
            <li key={index}>
              <MusicPlayer song={song} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default MusicList;
