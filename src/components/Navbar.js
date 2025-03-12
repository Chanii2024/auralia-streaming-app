import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { auth, checkUserSession, signInWithGoogle, logout } from "../firebase";
import "./Navbar.css";

function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    checkUserSession(setUser);
  }, []);

  return (
    <nav className="navbar">
      <h1 className="logo">Auralia</h1>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>

        {!user ? (
          <li>
            <button onClick={signInWithGoogle} className="login-btn">Sign in with Google</button>
          </li>
        ) : (
          <>
            <li className="user-info">
              {user.photoURL ? <img src={user.photoURL} alt="User" className="user-avatar" /> : null}
              Welcome, {user.displayName || user.email}
            </li>
            <li>
              <button onClick={logout} className="logout-btn">Logout</button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
