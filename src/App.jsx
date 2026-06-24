import React, { useState, useEffect } from 'react';
import CharacterForm from './components/CharacterForm.jsx';
import CharacterList from './components/CharacterList.jsx';
import Auth from './components/Auth.jsx';
import './Bestiary.css';

function App() {
  // ==========================================================================
  // 1. STATE DEFINITIONS (THE GLOBAL RUNTIME ENGINE)
  // ==========================================================================
  // [loggedInUser]: Holds the string of the authenticated user's ID. When null,
  // it acts as a gatekeeper, rendering the Auth panel and blocking dashboard layout visibility.
  const [loggedInUser, setLoggedInUser] = useState(null);
  
  // [characters]: The centralized "Single Source of Truth" collection array. 
  // Stores all character objects mapped to the active profile.
  const [characters, setCharacters] = useState([]);
  
  // [editingCharacter]: A pointer state holding a character object reference 
  // when "Configure" is clicked. It places the app context into a mutation state.
  const [editingCharacter, setEditingCharacter] = useState(null);

  // ==========================================================================
  // 2. LIFECYCLE PARSING & ISOLATION HOOKS (useEffect)
  // ==========================================================================
  // INITIALIZATION PASSTHROUGH: An empty dependency array [] triggers this block
  // exactly once upon component mounting. It acts as an automated token check,
  // recovering active sessions from local storage to prevent forced logins on page reloads.
  useEffect(() => {
    const session = localStorage.getItem('genshin_session');
    if (session) setLoggedInUser(session);
  }, []);

  // DATA ISOLATION PIPELINE: Watches changes to the [loggedInUser] state.
  // When a valid user string is found, it selectively pulls down an isolated database key
  // (`genshin_roster_${loggedInUser}`). If logging out (user turns null), the else block
  // triggers an instantaneous runtime memory purge to prevent cross-account data bleeding.
  useEffect(() => {
    if (loggedInUser) {
      const savedData = localStorage.getItem(`genshin_roster_${loggedInUser}`);
      setCharacters(savedData ? JSON.parse(savedData) : []); // Converts JSON string data back to a live iterable array
    } else {
      setCharacters([]); // Secure memory flush sequence
    }
  }, [loggedInUser]);

  // CENTRAL PERSISTENCE HANDLER: Atomically updates the React runtime virtual state 
  // and commits the data downstream into the browser's permanent string-based storage database.
  const saveRoster = (updatedList) => {
    setCharacters(updatedList);
    localStorage.setItem(`genshin_roster_${loggedInUser}`, JSON.stringify(updatedList));
  };

  // ==========================================================================
  // 3. DERIVED ANALYTICAL MATRICES (MEMOIZATION PRINCIPLE)
  // ==========================================================================
  // SYNCHRONIZATION GUARANTEE: These counters execute dynamically on every single component paint cycle.
  // Instead of risking synchronization desync by storing totals in secondary states, linear array sweeps (.filter)
  // are calculated live. This ensures the sidebar counters are always a perfect reflection of the raw data.
  const pyroCount = characters.filter(c => c.vision === 'Pyro').length;
  const hydroCount = characters.filter(c => c.vision === 'Hydro').length;
  const anemoCount = characters.filter(c => c.vision === 'Anemo').length;
  const electroCount = characters.filter(c => c.vision === 'Electro').length;

  const fiveStarCount = characters.filter(c => c.stars === 5).length;
  const fourStarCount = characters.filter(c => c.stars === 4).length;

  // ==========================================================================
  // 4. IMMUTABLE CRUD ARCHITECTURE
  // ==========================================================================
  // CRUD FEATURE: CREATE
  const addCharacter = (newChar) => {
    // ENFORCEMENT GUARD CLAUSE: Rejects execution paths before running expensive state updates if limits are violated.
    if (characters.length >= 6) { 
      alert("ARCHIVE ERROR: Party setup complete (Max 6 active characters).");
      return;
    }
    // IMMUTABILITY RULE: The ES6 Spread Operator (...) completely unrolls old array pointers 
    // into a fresh memory instance before appending the new item chunk, signaling React to trigger clean renders.
    saveRoster([...characters, newChar]); 
  };

  // CRUD FEATURE: UPDATE
  const updateCharacter = (updatedChar) => {
    // ARRAY MAP INTERATION: Scans the entirety of the array. Uses a conditional ternary comparison to locate the matching target ID.
    // When found, it drops the updated property stream into that index slot while leaving the remaining adjacent indices unharmed.
    saveRoster(characters.map(c => c.id === updatedChar.id ? updatedChar : c));
    setEditingCharacter(null); // Structural reset: Safely disengages form configuration edit mode back to default state
  };

  // CRUD FEATURE: DELETE
  const deleteCharacter = (id) => {
    if (window.confirm("Remove this character configuration from your active party setup?")) {
      // EXCLUSION FILTERING: Generates a new array subset containing only item elements that do not match the target exclusion ID.
      saveRoster(characters.filter(c => c.id !== id));
      // EDGE CONTAINER GUARD: If a user deletes the exact character they are currently editing in the form, 
      // this conditional block fires to collapse the form view safely and protect state integrity.
      if (editingCharacter && editingCharacter.id === id) setEditingCharacter(null);
    }
  };

  return (
    <div className="game-app">
      {/* CONDITIONAL BRANCH VIEW: Intercepts unauthenticated navigation patterns and routes to Auth Gateway */}
      {!loggedInUser ? (
        <Auth onLoginSuccess={(user) => setLoggedInUser(user)} />
      ) : (
        <>
          <header className="game-header">
            <div className="user-badge-row">
              <span>TRAVELER ID: <strong style={{ color: 'var(--genshin-gold)' }}>{loggedInUser.toUpperCase()}</strong></span>
              {/* LOGOUT MUTATION LAYER: Completely drops active token markers from local space memory prior to resetting user state flags */}
              <button className="logout-btn" onClick={() => { localStorage.removeItem('genshin_session'); setLoggedInUser(null); }}>[ LOGOUT ENTRY ]</button>
            </div>
            <h1>TRAVELER'S NOTEBOOK</h1>
            <p className="subtitle">[ SUMMON YOUR CUSTOM GACHA PARTY ]</p>
          </header>
          
          <main className="game-main">
            <section className="game-panel">
              <h2>{editingCharacter ? "Modify Character Record" : "Custom Character Gacha Summon"}</h2>
              <CharacterForm 
                onAddCharacter={addCharacter} 
                editingCharacter={editingCharacter}
                onUpdateCharacter={updateCharacter}
                cancelEdit={() => setEditingCharacter(null)}
                partyFull={characters.length >= 6}
                pyroFull={pyroCount >= 2}
                hydroFull={hydroCount >= 2}
                anemoFull={anemoCount >= 2}
                electroFull={electroCount >= 2}
              />
            </section>

            <aside className="game-panel">
              <h2>Roster Attributes</h2>
              <div className="metric-row">
                <span>Party Assembly Size:</span>
                <span className="metric-val">{characters.length} / 6</span>
              </div>
              <div className="metric-row">
                <span>5★ Heroes Deployed:</span>
                <span className="metric-val" style={{ color: 'var(--five-star)' }}>{fiveStarCount}</span>
              </div>
              <div className="metric-row">
                <span>4★ Heroes Deployed:</span>
                <span className="metric-val" style={{ color: 'var(--four-star)' }}>{fourStarCount}</span>
              </div>
              
              <div className="tier-breakdown">
                {/* CONDITIONAL STYLING GROUPS: Applies CSS class allocations dynamically via inline evaluation operators */}
                <div className={`tier-card ${pyroCount >= 2 ? 'at-limit' : ''}`}><span>Pyro</span><strong>{pyroCount}/2</strong></div>
                <div className={`tier-card ${hydroCount >= 2 ? 'at-limit' : ''}`}><span>Hydro</span><strong>{hydroCount}/2</strong></div>
                <div className={`tier-card ${anemoCount >= 2 ? 'at-limit' : ''}`}><span>Anemo</span><strong>{anemoCount}/2</strong></div>
                <div className={`tier-card ${electroCount >= 2 ? 'at-limit' : ''}`}><span>Electro</span><strong>{electroCount}/2</strong></div>
              </div>
            </aside>

            <section className="game-panel list-section">
              <h2>Active Party Configuration</h2>
              <CharacterList 
                characterArray={characters} 
                onDelete={deleteCharacter}
                onEdit={(char) => setEditingCharacter(char)}
              />
            </section>
          </main>
        </>
      )}
    </div>
  );
}

export default App;