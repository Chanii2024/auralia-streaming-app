import React, { useState } from "react";
import { database } from "../firebase";
import { ref, set } from "firebase/database";
import "../styles/AdminDashboard.css";

function AdminDashboard() {
  const [songName, setSongName] = useState("");
  const [songURL, setSongURL] = useState("");

  const handleAddSong = () => {
    const songsRef = ref(database, "music/" + new Date().toISOString()); // Unique ID for each song
    set(songsRef, {
      name: songName,
      url: songURL,
    }).then(() => {
      alert("Song added successfully!");
      setSongName("");
      setSongURL("");
    }).catch((error) => {
      alert("Error adding song: " + error.message);
    });
  };

  return (
    <div className="admin-dashboard-container">
      <h2>Admin Dashboard</h2>
      <div className="add-song-form">
        <input
          type="text"
          placeholder="Song Name"
          value={songName}
          onChange={(e) => setSongName(e.target.value)}
        />
        <input
          type="url"
          placeholder="Song URL"
          value={songURL}
          onChange={(e) => setSongURL(e.target.value)}
        />
        <button onClick={handleAddSong}>Add Song</button>
      </div>
    </div>
  );
}

export default AdminDashboard;
