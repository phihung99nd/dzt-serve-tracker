import { useState } from 'react';
import type { CourtSide, MatchSetup } from '../types';
import { useMatchStore } from '../store/matchStore';
import './SetupScreen.css';

export function SetupScreen() {
  const startMatch = useMatchStore((s) => s.startMatch);

  const [teamAName, setTeamAName] = useState('');
  const [teamBName, setTeamBName] = useState('');
  const [a1Name, setA1Name] = useState('');
  const [a2Name, setA2Name] = useState('');
  const [b1Name, setB1Name] = useState('');
  const [b2Name, setB2Name] = useState('');
  const [a1Pos, setA1Pos] = useState<CourtSide>('right');
  const [a2Pos, setA2Pos] = useState<CourtSide>('left');
  const [b1Pos, setB1Pos] = useState<CourtSide>('right');
  const [b2Pos, setB2Pos] = useState<CourtSide>('left');
  const [error, setError] = useState('');

  const handleA1PosChange = (side: CourtSide) => {
    setA1Pos(side);
    setA2Pos(side === 'left' ? 'right' : 'left');
  };

  const handleA2PosChange = (side: CourtSide) => {
    setA2Pos(side);
    setA1Pos(side === 'left' ? 'right' : 'left');
  };

  const handleB1PosChange = (side: CourtSide) => {
    setB1Pos(side);
    setB2Pos(side === 'left' ? 'right' : 'left');
  };

  const handleB2PosChange = (side: CourtSide) => {
    setB2Pos(side);
    setB1Pos(side === 'left' ? 'right' : 'left');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!teamAName.trim() || !teamBName.trim() || !a1Name.trim() || !a2Name.trim() || !b1Name.trim() || !b2Name.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    const setup: MatchSetup = {
      teamAName: teamAName.trim(),
      teamBName: teamBName.trim(),
      teamAPlayer1Name: a1Name.trim(),
      teamAPlayer2Name: a2Name.trim(),
      teamBPlayer1Name: b1Name.trim(),
      teamBPlayer2Name: b2Name.trim(),
      teamAPlayer1Position: a1Pos,
      teamAPlayer2Position: a2Pos,
      teamBPlayer1Position: b1Pos,
      teamBPlayer2Position: b2Pos,
    };

    startMatch(setup);
  };

  return (
    <div className="setup-screen">
      <form className="setup-card card" onSubmit={handleSubmit}>
        <div className="setup-header">
          <h2>New Doubles Match</h2>
          <p>Set up your teams and starting positions</p>
        </div>

        <div className="setup-form">
          {/* Team A */}
          <div className="team-section team-a">
            <div className="team-section-title">
              <div className="team-badge team-a">A</div>
              <h3>Team A</h3>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="teamAName">Team Name</label>
              <input
                id="teamAName"
                className="form-input"
                type="text"
                placeholder="e.g. Eagles"
                value={teamAName}
                onChange={(e) => setTeamAName(e.target.value)}
              />
            </div>
            <div className="player-row">
              <div className="form-group">
                <label className="form-label" htmlFor="a1Name">Player 1</label>
                <input
                  id="a1Name"
                  className="form-input"
                  type="text"
                  placeholder="Player name"
                  value={a1Name}
                  onChange={(e) => setA1Name(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Position</label>
                <div className="position-toggle">
                  <button type="button" className={`position-btn ${a1Pos === 'left' ? 'active' : ''}`} onClick={() => handleA1PosChange('left')}>L</button>
                  <button type="button" className={`position-btn ${a1Pos === 'right' ? 'active' : ''}`} onClick={() => handleA1PosChange('right')}>R</button>
                </div>
              </div>
            </div>
            <div className="player-row">
              <div className="form-group">
                <label className="form-label" htmlFor="a2Name">Player 2</label>
                <input
                  id="a2Name"
                  className="form-input"
                  type="text"
                  placeholder="Player name"
                  value={a2Name}
                  onChange={(e) => setA2Name(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Position</label>
                <div className="position-toggle">
                  <button type="button" className={`position-btn ${a2Pos === 'left' ? 'active' : ''}`} onClick={() => handleA2PosChange('left')}>L</button>
                  <button type="button" className={`position-btn ${a2Pos === 'right' ? 'active' : ''}`} onClick={() => handleA2PosChange('right')}>R</button>
                </div>
              </div>
            </div>
          </div>

          {/* Team B */}
          <div className="team-section team-b">
            <div className="team-section-title">
              <div className="team-badge team-b">B</div>
              <h3>Team B</h3>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="teamBName">Team Name</label>
              <input
                id="teamBName"
                className="form-input"
                type="text"
                placeholder="e.g. Hawks"
                value={teamBName}
                onChange={(e) => setTeamBName(e.target.value)}
              />
            </div>
            <div className="player-row">
              <div className="form-group">
                <label className="form-label" htmlFor="b1Name">Player 1</label>
                <input
                  id="b1Name"
                  className="form-input"
                  type="text"
                  placeholder="Player name"
                  value={b1Name}
                  onChange={(e) => setB1Name(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Position</label>
                <div className="position-toggle">
                  <button type="button" className={`position-btn ${b1Pos === 'left' ? 'active' : ''}`} onClick={() => handleB1PosChange('left')}>L</button>
                  <button type="button" className={`position-btn ${b1Pos === 'right' ? 'active' : ''}`} onClick={() => handleB1PosChange('right')}>R</button>
                </div>
              </div>
            </div>
            <div className="player-row">
              <div className="form-group">
                <label className="form-label" htmlFor="b2Name">Player 2</label>
                <input
                  id="b2Name"
                  className="form-input"
                  type="text"
                  placeholder="Player name"
                  value={b2Name}
                  onChange={(e) => setB2Name(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Position</label>
                <div className="position-toggle">
                  <button type="button" className={`position-btn ${b2Pos === 'left' ? 'active' : ''}`} onClick={() => handleB2PosChange('left')}>L</button>
                  <button type="button" className={`position-btn ${b2Pos === 'right' ? 'active' : ''}`} onClick={() => handleB2PosChange('right')}>R</button>
                </div>
              </div>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="start-button">
            🏸 Start Match
          </button>
        </div>
      </form>
    </div>
  );
}
