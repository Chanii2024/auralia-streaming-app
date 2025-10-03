import React, { useState, useEffect } from "react";
import { database, auth } from "../firebase";
import { ref, push, remove, onValue } from "firebase/database";
import { onAuthStateChanged } from "firebase/auth";
import "../styles/Playlists.css";

function Playlists() {
  const [playlists, setPlaylists] = useState([]);
  const [newPlaylist, setNewPlaylist] = useState("");
  const [selectedPlaylists, setSelectedPlaylists] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        const playlistsRef = ref(database, `users/${currentUser.uid}/playlists`);
        const unsubscribeDb = onValue(playlistsRef, (snapshot) => {
          const data = snapshot.val();
          if (data) {
            const playlistArray = Object.entries(data).map(([id, value]) => ({
              id,
              ...value,
            }));
            setPlaylists(playlistArray);
          } else {
            setPlaylists([]);
          }
        });

        return () => unsubscribeDb();
      }
    });

    return () => unsubscribe();
  }, []);

  const handleCreatePlaylist = () => {
    if (!newPlaylist.trim()) return;

    if (user) {
      const playlistsRef = ref(database, `users/${user.uid}/playlists`);
      push(playlistsRef, { name: newPlaylist, songs: [] });
      setNewPlaylist("");
    } else {
      alert("You must be logged in to create a playlist.");
    }
  };

  const toggleSelectPlaylist = (playlistId) => {
    setSelectedPlaylists((prev) =>
      prev.includes(playlistId)
        ? prev.filter((id) => id !== playlistId)
        : [...prev, playlistId]
    );
  };

  const handleDeleteSelectedPlaylists = () => {
    if (selectedPlaylists.length === 0) {
      alert("Please select at least one playlist to delete.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${selectedPlaylists.length} playlist(s)?`
    );

    if (confirmDelete && user) {
      selectedPlaylists.forEach((playlistId) => {
        const playlistRef = ref(database, `users/${user.uid}/playlists/${playlistId}`);
        remove(playlistRef);
      });
      setSelectedPlaylists([]); // Clear selection after deletion
    }
  };

  return (
    <div className="playlist-container">
      <input
        type="text"
        placeholder="New Playlist Name"
        value={newPlaylist}
        onChange={(e) => setNewPlaylist(e.target.value)}
      />
      <button onClick={handleCreatePlaylist}>Create Playlist</button>

      <div className="playlist-list">
        {playlists.length === 0 ? (
          <p>No playlists created yet.</p>
        ) : (
          playlists.map((playlist) => (
            <div key={playlist.id} className="playlist-item">
              <input
                type="checkbox"
                className="playlist-checkbox"
                onChange={() => toggleSelectPlaylist(playlist.id)}
                checked={selectedPlaylists.includes(playlist.id)}
              />
              <span>{playlist.name}</span>
            </div>
          ))
        )}
      </div>

      <button className="confirm-delete-btn" onClick={handleDeleteSelectedPlaylists}>
        Delete Selected
      </button>
    </div>
  );
}

export default Playlists;
