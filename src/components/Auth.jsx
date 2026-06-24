import React, { useState } from 'react';

function Auth({ onLoginSuccess }) {
  // CONTROLLED COMPONENT INPUT STATES
  const [isLogin, setIsLogin] = useState(true);
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  const handleSubmit = (e) => {
    // INTERCEPTION DEVIATION: Halts the browser's native document refresh cycles, 
    // routing submission operations through React state handlers.
    e.preventDefault();
    
    // INPUT SCRUBBING PASSTHROUGH: Normalizes properties via string operations. 
    // Strips accidental trailing whitespaces using .trim() and kills case sensitivity variations with .toLowerCase().
    const cleanUser = user.trim().toLowerCase();
    
    // DEFENSIVE GUARDS: Aborts submission execution strings if field parameters resolve to blank values.
    if (!cleanUser || !pass) return alert("Error: Fields cannot be blank.");

    // LOCAL REGISTRY PARSING: Queries memory keys. Reconstructs string data blocks into readable objects. 
    // Short-circuits (|| {}) to create a clean wrapper dictionary map instantly if the profile collection database is empty.
    const accounts = JSON.parse(localStorage.getItem('genshin_accounts')) || {};

    if (isLogin) {
      // ACCOUNT VALIDATION PATHWAY: Cross-references the unique user key map dictionary. 
      // Employs a strict equality operator (!==) to test and reject invalid input pairings.
      if (accounts[cleanUser] !== pass) return alert("Login Failed: Invalid ID or Password");
    } else {
      // PROFILE REGISTRATION MUTATION: Confirms non-existence of identical user keys before recording data.
      if (accounts[cleanUser]) return alert("Registration Failed: ID already in registry database.");
      
      // Updates the object map index cache layer and serializes the state to string format back inside browser memory blocks.
      accounts[cleanUser] = pass;
      localStorage.setItem('genshin_accounts', JSON.stringify(accounts));
    }
    
    // GLOBAL STATE TRANSITION LIFTER: Commits session cookie parameters and fires callback hooks 
    // to shift parent rendering trees out of the gate configuration.
    localStorage.setItem('genshin_session', cleanUser);
    onLoginSuccess(cleanUser);
  };

  return (
    <div className="auth-wrapper">
      <div className="game-panel auth-panel">
        <h2 style={{ textAlign: 'center' }}>{isLogin ? "Traveler Portal" : "Register Traveler Profile"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-block">
            <label>Traveler Username</label>
            <input type="text" className="game-input" value={user} onChange={(e) => setUser(e.target.value)} />
          </div>
          <div className="input-block">
            <label>Security Password</label>
            <input type="password" className="game-input" value={pass} onChange={(e) => setPass(e.target.value)} />
          </div>
          <button type="submit" className="game-btn accept">
            {isLogin ? "Log in" : "Sign Up"}
          </button>
        </form>
        <div className="auth-toggle-zone">
          <button className="toggle-auth-btn" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Need a new account? Register" : "Already registered? Login here"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Auth;