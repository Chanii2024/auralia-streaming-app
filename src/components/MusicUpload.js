import React, { useState } from "react";
import { database } from "../firebase";
import { ref, push } from "firebase/database";

function MusicUpload() {
  const [songName, setSongName] = useState("");
  const [musicURL, setMusicURL] = useState("");

  const handleUpload = () => {
    if (!songName || !musicURL) {
      alert("Please enter both song name and URL!");
      return;
    }

    const musicRef = ref(database, "music/");
    push(musicRef, {
      name: songName,
      url: musicURL
    }).then(() => {
      alert("Music URL added successfully!");
      setSongName("");
      setMusicURL("");
    });
  };

  return (
    <div>
      <h2>Add a Song</h2>
      <input
        type="text"
        placeholder="Song Name"
        value={songName}
        onChange={(e) => setSongName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Music URL"
        value={musicURL}
        onChange={(e) => setMusicURL(e.target.value)}
      />
      <button onClick={handleUpload}>Save Song</button>
    </div>
  );
}

export default MusicUpload;
