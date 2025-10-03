import React, { useState } from "react";
import { database } from "../firebase";
import { ref, set } from "firebase/database";  // Firebase methods for adding songs
import "../styles/AdminPanel.css";  // Import a new CSS file for styling

function AdminPanel() {
  const [songName, setSongName] = useState("");
  const [songURL, setSongURL] = useState("");
  const [songArtist, setSongArtist] = useState("");

  const handleUpload = () => {
    if (songName && songURL && songArtist) {
      const songId = Date.now().toString(); // Use a unique id for the song
      const songRef = ref(database, "music/" + songId);
      set(songRef, {
        name: songName,
        url: songURL,
        artist: songArtist,
        playCount: 0,
      })
        .then(() => {
          alert("Song uploaded successfully!");
          setSongName("");
          setSongURL("");
          setSongArtist("");
        })
        .catch((error) => {
          console.error("Error uploading song:", error);
          alert("Failed to upload the song.");
        });
    } else {
      alert("Please fill in all fields.");
    }
  };

  return (
    <div className="admin-panel">
      <h2>Welcome to the Admin Panel</h2>
      <p>Here you can upload and manage songs.</p>
      <div className="upload-form">
        <input
          type="text"
          placeholder="Song Name"
          value={songName}
          onChange={(e) => setSongName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Song URL"
          value={songURL}
          onChange={(e) => setSongURL(e.target.value)}
        />
        <input
          type="text"
          placeholder="Artist"
          value={songArtist}
          onChange={(e) => setSongArtist(e.target.value)}
        />
        <button onClick={handleUpload}>Upload Song</button>
      </div>
    </div>
  );
}

export default AdminPanel;
