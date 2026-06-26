import { useState } from 'react';
import { useTranslation } from '../i18n';
import type { CourtSide, MatchSetup } from '../types';
import { useMatchStore } from '../store/matchStore';
import './SetupScreen.css';

export function SetupScreen() {
  const { t } = useTranslation();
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

    if (!a1Name.trim() || !a2Name.trim() || !b1Name.trim() || !b2Name.trim()) {
      setError(t.setup.errorFillPlayers);
      return;
    }

    const setup: MatchSetup = {
      teamAName: teamAName.trim() || t.setup.teamA,
      teamBName: teamBName.trim() || t.setup.teamB,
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
          <h2>{t.setup.title}</h2>
          <p>{t.setup.subtitle}</p>
        </div>

        <div className="setup-form">
          <div className="team-section team-a">
            <div className="team-section-title">
              <div className="team-badge team-a">A</div>
              <h3>{t.setup.teamA}</h3>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="teamAName">{t.setup.teamNameOptional}</label>
              <input
                id="teamAName"
                className="form-input"
                type="text"
                placeholder={t.setup.teamA}
                value={teamAName}
                onChange={(e) => setTeamAName(e.target.value)}
              />
            </div>
            <div className="player-row">
              <div className="form-group">
                <label className="form-label" htmlFor="a1Name">{t.setup.player1}</label>
                <input
                  id="a1Name"
                  className="form-input"
                  type="text"
                  placeholder={t.setup.playerNamePlaceholder}
                  value={a1Name}
                  onChange={(e) => setA1Name(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.setup.position}</label>
                <div className="position-toggle">
                  <button type="button" className={`position-btn ${a1Pos === 'left' ? 'active' : ''}`} onClick={() => handleA1PosChange('left')}>L</button>
                  <button type="button" className={`position-btn ${a1Pos === 'right' ? 'active' : ''}`} onClick={() => handleA1PosChange('right')}>R</button>
                </div>
              </div>
            </div>
            <div className="player-row">
              <div className="form-group">
                <label className="form-label" htmlFor="a2Name">{t.setup.player2}</label>
                <input
                  id="a2Name"
                  className="form-input"
                  type="text"
                  placeholder={t.setup.playerNamePlaceholder}
                  value={a2Name}
                  onChange={(e) => setA2Name(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.setup.position}</label>
                <div className="position-toggle">
                  <button type="button" className={`position-btn ${a2Pos === 'left' ? 'active' : ''}`} onClick={() => handleA2PosChange('left')}>L</button>
                  <button type="button" className={`position-btn ${a2Pos === 'right' ? 'active' : ''}`} onClick={() => handleA2PosChange('right')}>R</button>
                </div>
              </div>
            </div>
          </div>

          <div className="team-section team-b">
            <div className="team-section-title">
              <div className="team-badge team-b">B</div>
              <h3>{t.setup.teamB}</h3>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="teamBName">{t.setup.teamNameOptional}</label>
              <input
                id="teamBName"
                className="form-input"
                type="text"
                placeholder={t.setup.teamB}
                value={teamBName}
                onChange={(e) => setTeamBName(e.target.value)}
              />
            </div>
            <div className="player-row">
              <div className="form-group">
                <label className="form-label" htmlFor="b1Name">{t.setup.player1}</label>
                <input
                  id="b1Name"
                  className="form-input"
                  type="text"
                  placeholder={t.setup.playerNamePlaceholder}
                  value={b1Name}
                  onChange={(e) => setB1Name(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.setup.position}</label>
                <div className="position-toggle">
                  <button type="button" className={`position-btn ${b1Pos === 'left' ? 'active' : ''}`} onClick={() => handleB1PosChange('left')}>L</button>
                  <button type="button" className={`position-btn ${b1Pos === 'right' ? 'active' : ''}`} onClick={() => handleB1PosChange('right')}>R</button>
                </div>
              </div>
            </div>
            <div className="player-row">
              <div className="form-group">
                <label className="form-label" htmlFor="b2Name">{t.setup.player2}</label>
                <input
                  id="b2Name"
                  className="form-input"
                  type="text"
                  placeholder={t.setup.playerNamePlaceholder}
                  value={b2Name}
                  onChange={(e) => setB2Name(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">{t.setup.position}</label>
                <div className="position-toggle">
                  <button type="button" className={`position-btn ${b2Pos === 'left' ? 'active' : ''}`} onClick={() => handleB2PosChange('left')}>L</button>
                  <button type="button" className={`position-btn ${b2Pos === 'right' ? 'active' : ''}`} onClick={() => handleB2PosChange('right')}>R</button>
                </div>
              </div>
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="start-button">
            🏸 {t.setup.startMatch}
          </button>
        </div>
      </form>
    </div>
  );
}
