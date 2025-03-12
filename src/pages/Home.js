import React from "react";
import MusicUpload from "../components/MusicUpload";
import MusicList from "../components/MusicList";
import TrendingSongs from "../components/TrendingSongs"; // New Component
import RecentlyPlayed from "../components/RecentlyPlayed"; // New Component
import "../styles/Home.css";

function Home() {
  return (
    <div className="home-container">
      <header className="hero">
        <div className="overlay">
          <h1 className="title">Auralia Music Streaming</h1>
          <p className="subtitle">Upload, Stream & Enjoy Unlimited Music</p>
        </div>
      </header>

      {/* Two-column layout */}
      <div className="content-wrapper">
        {/* Left Section */}
        <div className="left-section">
          <section className="upload-section">
            <h2>Upload Your Music</h2>
            <p className="description">Share your music with the world.</p>
            <MusicUpload />
          </section>

          <section className="songs-section">
            <h2>Your Playlist</h2>
            <p className="description">Enjoy the latest tracks from your collection.</p>
            <MusicList />
          </section>
        </div>

        {/* Right Section */}
        <div className="right-section">
          <section className="trending-section">
            <h2>🔥 Trending Songs</h2>
            <TrendingSongs />
          </section>

          <section className="recently-played-section">
            <h2>🎧 Recently Played</h2>
            <RecentlyPlayed />
          </section>
        </div>
      </div>
    </div>
  );
}

export default Home;
