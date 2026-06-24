import React, { useState, useEffect } from 'react';

function CharacterForm({ 
  onAddCharacter, editingCharacter, onUpdateCharacter, cancelEdit, 
  partyFull, pyroFull, hydroFull, anemoFull, electroFull 
}) {
  const [name, setName] = useState('');
  const [weapon, setWeapon] = useState('Sword');

  // ==========================================================================
  // REACTIVE LIFECYCLE REBINDER HOOK
  // ==========================================================================
  // DATA TUNNEL SYNC: Monitors changes to the `editingCharacter` prop data object. 
  // If an object is found, it intercepts and injects properties directly into the state forms, 
  // binding old records to the user inputs. If the reference drops to null, it implements 
  // a rollback structure to restore forms back to their clean default state configurations.
  useEffect(() => {
    if (editingCharacter) {
      setName(editingCharacter.name);
      setWeapon(editingCharacter.weapon);
    } else {
      setName('');
      setWeapon('Sword');
    }
  }, [editingCharacter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return alert('Please input character identity designation.');

    if (editingCharacter) {
      // MUTATION PROFILE INLINE RE-ASSEMBLY: Reconstructs object layers.
      // Keeps historical properties (vision, level, stars) completely locked and protected from rolling logic cycles.
      onUpdateCharacter({
        id: editingCharacter.id,
        name: name.trim(),
        weapon,
        vision: editingCharacter.vision,
        level: editingCharacter.level,
        stars: editingCharacter.stars 
      });
    } else {
      if (partyFull) return alert("Roster space error.");

      // ==========================================================================
      // SMART EXCLUSION FILTRATION MATRIX (THE AUTOMATED GACHA LAUNCH ENGINE)
      // ==========================================================================
      // POOL FILTER MATRIX: Evaluates parent counter-flag states dynamically.
      // Elements that are flagged as full are excluded from array insertion operations, 
      // preventing overloaded attributes from ever being factored into probability calculations.
      let availableVisions = [];
      if (!pyroFull) availableVisions.push('Pyro');
      if (!hydroFull) availableVisions.push('Hydro');
      if (!anemoFull) availableVisions.push('Anemo');
      if (!electroFull) availableVisions.push('Electro');

      // EXCLUSION TERMINATION GUARD: Halts deployment operations if valid elements have dropped down to 0 choices.
      if (availableVisions.length === 0) {
        return alert("Elemental synergy full! All categories are limited to 2 units maximum.");
      }

      // STOCHASTIC ELEMENT DISTRIBUTION: Maps pseudo-random floating decimals between 0 and 1 via Math.random().
      // 1. VISION: Index-allocates from the dynamic exclusion array bounds using Math.floor rules.
      const randomVision = availableVisions[Math.floor(Math.random() * availableVisions.length)];
      
      // 2. ASCENSION SCALAR: Scales pseudo-random value outputs up across a maximum bound coefficient of 90. 
      // Adds a +1 offset increment to lock integers strictly within a 1 to 90 range.
      const rolledLvl = Math.floor(Math.random() * 90) + 1; 

      // 3. PROBABILITY DISTRIBUTION MATRIX: Evaluates random ranges against a strict float constraint (< 0.30).
      // Instantiates a 30% flat probability allocation for premium 5-Star nodes, defaulting remaining balances to a 4-Star state.
      const rolledStars = Math.random() < 0.30 ? 5 : 4;

      // TELEMETRY TRANSMISSION UPSTREAM: Passes structural schema payload to parent hooks.
      // Implements `Date.now()` to create a high-precision, collision-resistant Unix-timestamp key reference.
      onAddCharacter({
        id: Date.now(),
        name: name.trim(),
        weapon,
        vision: randomVision,
        level: rolledLvl,
        stars: rolledStars
      });
    }
    setName(''); // UI resets values cleanly for subsequent summmons
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-block">
        <label>Character Name</label>
        <input type="text" className="game-input" placeholder="e.g., Diluc, Mona, Jean..." value={name} onChange={(e) => setName(e.target.value)} />
      </div>

      <div className="input-block">
        <label>Weapon Specialty Type</label>
        <select className="game-select" value={weapon} onChange={(e) => setWeapon(e.target.value)}>
          <option value="Sword">Sword</option>
          <option value="Claymore">Claymore</option>
          <option value="Polearm">Polearm</option>
          <option value="Bow">Bow</option>
          <option value="Catalyst">Catalyst</option>
        </select>
      </div>

      {!editingCharacter && (
        <div className="gacha-notice">
          <p>&gt;&gt; Summoning will drop either a 4★ or 5★ variant with random levels (1-90) dynamically filtering filled elemental brackets.</p>
        </div>
      )}

      <button type="submit" className={`game-btn accept ${partyFull && !editingCharacter ? 'disabled-lock' : ''}`}>
        {editingCharacter ? "Save Changes" : partyFull ? "Roster Full" : "Summon Wish"}
      </button>

      {editingCharacter && <button type="button" className="game-btn cancel" onClick={cancelEdit}>Cancel</button>}
    </form>
  );
}

export default CharacterForm;