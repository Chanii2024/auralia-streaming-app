import React, { useEffect, useState } from "react";
import { auth, signInWithGoogle, logout } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import "../styles/GoogleLogin.css";

function GoogleLogin() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  return (
    <div className="google-login">
      {user ? (
        <>
          <p>Welcome, {user.displayName}</p>
          <button onClick={logout} className="logout-btn">Logout</button>
        </>
      ) : (
        <button onClick={signInWithGoogle} className="login-btn">Sign in with Google</button>
      )}
    </div>
  );
}

export default GoogleLogin;
