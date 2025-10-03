import React, { useState, useEffect, useRef } from "react";
import { database, auth } from "../firebase"; // Make sure these are imported from your firebase.js file
import { ref, onValue, remove, set, update } from "firebase/database"; // Import these from Firebase
import "../styles/MusicList.css";

function MusicList() {
  const [songs, setSongs] = useState([]);
  const [playingSong, setPlayingSong] = useState(null); // To highlight the currently playing song
  const [deletedSong, setDeletedSong] = useState(null); // To track the recently deleted song
  const [showUndoModal, setShowUndoModal] = useState(false); // To control the modal visibility
  const [songToDelete, setSongToDelete] = useState(null); // To store the song to be deleted
  const audioRef = useRef(null); // Ref to control the audio element

  // Fetch songs data from Firebase on component mount
  useEffect(() => {
    if (auth.currentUser) {
      const songsRef = ref(database, "music");
      onValue(songsRef, (snapshot) => {
        const data = snapshot.val();
        console.log("Fetched data: ", data);  // Debugging: check if data is being fetched correctly

        if (data) {
          const songList = Object.entries(data).map(([id, value]) => ({
            id,
            ...value,
          }));
          songList.sort((a, b) => (b.playCount || 0) - (a.playCount || 0)); // Sort by play count (most played first)
          setSongs(songList); // Set the state with the sorted songs
        } else {
          console.log("No songs found.");
        }
      });
    }
  }, []);

  // Handle song click to play or pause
  const handleSongClick = (song) => {
    // Validate that song name and artist are available
    if (!song.name || !song.artist) {
      console.error("Invalid song data:", song);
      return; // Exit early if song data is missing
    }

    // Increment play count in Firebase
    const songRef = ref(database, `music/${song.id}`);
    update(songRef, {
      playCount: (song.playCount || 0) + 1, // Increment play count
    });

    // Save the song as recently played if the song data is valid
    const recentSongRef = ref(database, `users/${auth.currentUser.uid}/recentlyPlayed/${song.id}`);
    set(recentSongRef, {
      name: song.name,
      artist: song.artist,
      timestamp: Date.now(),
    });

    // Play the audio directly when the song is clicked
    setPlayingSong(song.id); // Set the clicked song as the one being played

    if (audioRef.current) {
      // Change the audio source only if it is a new song
      if (audioRef.current.src !== song.url) {
        audioRef.current.src = song.url;
        audioRef.current.play();
      } else if (audioRef.current.paused) {
        audioRef.current.play(); // If the song is clicked again, play it
      } else {
        audioRef.current.pause(); // Pause if the song is already playing
      }
    }
  };

  // Handle the delete song click
  const handleDeleteSong = (songId) => {
    const song = songs.find((song) => song.id === songId);
    setSongToDelete(song); // Store the song to be deleted
    setShowUndoModal(true); // Show the undo modal for confirmation
  };

  // Confirm song deletion
  const confirmDelete = () => {
    if (songToDelete) {
      const songRef = ref(database, `music/${songToDelete.id}`);
      remove(songRef)  // Remove the song from Firebase
        .then(() => {
          alert("Song deleted successfully!");
          setDeletedSong(songToDelete); // Track the deleted song
          setShowUndoModal(false); // Close the modal after confirming
        })
        .catch((error) => {
          console.error("Error deleting song:", error);
          alert("There was an error deleting the song.");
        });
    }
  };

  // Undo song deletion
  const handleUndoDelete = () => {
    if (deletedSong) {
      const songRef = ref(database, `music/${deletedSong.id}`);
      set(songRef, deletedSong)  // Restore the deleted song in Firebase
        .then(() => {
          alert("Song restored successfully!");
          setDeletedSong(null); // Clear the deleted song state
          setShowUndoModal(false); // Close the undo modal
        })
        .catch((error) => {
          console.error("Error restoring song:", error);
          alert("There was an error restoring the song.");
        });
    }
  };

  return (
    <div className="music-list">
      {songs.length === 0 ? (
        <p>No songs available.</p>
      ) : (
        songs.map((song) => (
          <div
            key={song.id}
            className={`song-item ${playingSong === song.id ? "playing" : ""}`}
          >
            {/* Left Side: Play Button */}
            <div className="song-name" onClick={() => handleSongClick(song)}>
              <span>{song.name} - {song.artist}</span>
              <span> ({song.playCount || 0} plays)</span> {/* Display play count */}
            </div>

            {/* Right Side: Delete Button */}
            <div className="delete-btn">
              <button onClick={(e) => { e.stopPropagation(); handleDeleteSong(song.id); }}>Delete</button>
            </div>
          </div>
        ))
      )}

      <audio ref={audioRef} /> {/* Hidden audio element to play the song */}

      {/* Undo Modal Popup */}
      {showUndoModal && (
        <div className="undo-modal">
          <div className="undo-modal-content">
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to delete this song?</p>
            <button onClick={confirmDelete}>Confirm</button>
            <button onClick={() => setShowUndoModal(false)}>Cancel</button>
          </div>
        </div>
      )}

      {/* Undo Button Section */}
      {deletedSong && !showUndoModal && (
        <div className="undo-section">
          <button onClick={handleUndoDelete}>Undo</button>
        </div>
      )}
    </div>
  );
}

export default MusicList;
