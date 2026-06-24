import React from 'react';

function CharacterList({ characterArray, onDelete, onEdit }) {
  // CONDITIONAL RENDERING BRANCH GUARD: Evaluates source list lengths prior to running DOM node builds.
  // If array collections compute to exactly 0 records, it skips expensive table architecture operations entirely 
  // and splits execution directions to print a clean empty fallback layout view.
  if (characterArray.length === 0) {
    return <p className="terminal-empty-msg">No active team members deployed. Perform a summon above.</p>;
  }

  return (
    <div className="game-table-wrap">
      <table className="game-table">
        <thead>
          <tr>
            <th>Rarity</th>
            <th>Character Name</th>
            <th>Weapon</th>
            <th>Vision Element</th>
            <th>Ascension Level</th>
            <th style={{ textAlign: 'right' }}>Management</th>
          </tr>
        </thead>
        <tbody>
          {/* ===================================================================
            VIRTUAL DOM RECONCILIATION KEYS
            ===================================================================
            MAP COLLECTION RENDERING: Loops and flattens data streams directly onto HTML document layouts. 
            CRITICAL DESIGN REQUIREMENT: Every mapped loop index row MUST host a strict unique key reference assignment (`key={char.id}`).
            This token allows React's Virtual DOM Diffing Engine to index rows explicitly. When list structures mutate, 
            React can modify, swap, or delete precisely that targeted browser DOM node point instantly. This avoids 
            expensive global structural rewrites and ensures optimal rendering speed.
          */}
          {characterArray.map((char) => (
            <tr key={char.id}>
              <td>
                <span className={`stars-badge ${char.stars === 5 ? 'five-star' : 'four-star'}`}>
                  {char.stars === 5 ? '★★★★★' : '★★★★'}
                </span>
              </td>
              <td style={{ fontWeight: '600' }}>{char.name}</td>
              <td style={{ color: 'var(--text-dim)' }}>{char.weapon}</td>
              <td>
                <span className={`vision-badge ${char.vision.toLowerCase()}`}>
                  {char.vision}
                </span>
              </td>
              <td>
                <span className="level-badge">Lvl {char.level}/90</span>
              </td>
              <td style={{ textAlign: 'right' }}>
                {/* DELEGATION ACTION CALLBACKS: Passes individual object metadata blocks safely back up parent function handles when clicked */}
                <button className="row-action-btn" onClick={() => onEdit(char)}>Configure</button>
                <button className="row-action-btn delete" onClick={() => onDelete(char.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CharacterList;