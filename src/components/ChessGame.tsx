'use client';

import { useState, useEffect, useCallback } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { io, Socket } from 'socket.io-client';
import { getBestMove, evaluateBoard, AIStyle } from '../lib/engine';

type GameMode = 'ai' | 'multiplayer' | null;

export default function ChessGame() {
  const [game, setGame] = useState(new Chess());
  const [mode, setMode] = useState<GameMode>(null);
  const [aiStyle, setAiStyle] = useState<AIStyle>('magnus');
  const [roomId, setRoomId] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);
  const [playerColor, setPlayerColor] = useState<'w' | 'b'>('w');
  const [status, setStatus] = useState('Select a game mode');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [gameHistory, setGameHistory] = useState<string[]>([]);
  const [showGameOverModal, setShowGameOverModal] = useState(false);
  const [matchScore, setMatchScore] = useState('0 - 0');

  // Update status based on game state
  const updateStatus = useCallback((cg: Chess) => {
    let stat = '';
    const currentScore = evaluateBoard(cg, aiStyle);

    if (cg.isCheckmate()) {
      stat = `Game over, ${cg.turn() === 'w' ? 'Black' : 'White'} wins by checkmate.`;
      setMatchScore(cg.turn() === 'w' ? '0 - 1' : '1 - 0');
      setShowGameOverModal(true);
    } else if (cg.isDraw()) {
      stat = 'Game over, drawn position.';
      setMatchScore('½ - ½');
      setShowGameOverModal(true);
    } else {
      stat = `${cg.turn() === 'w' ? 'White' : 'Black'} to move`;
      if (cg.inCheck()) stat += ', ' + (cg.turn() === 'w' ? 'White' : 'Black') + ' is in check';
      
      // Live dynamic counting during play (shows advantage in pawns)
      const advantage = currentScore / 100;
      if (advantage > 0.3) {
        setMatchScore(`${Math.max(1, Math.round(advantage))} - 0`);
      } else if (advantage < -0.3) {
        setMatchScore(`0 - ${Math.max(1, Math.round(Math.abs(advantage)))}`);
      } else {
        setMatchScore('0 - 0');
      }
    }
    setStatus(stat);
    setGameHistory(cg.history());
  }, [aiStyle]);

  // Initial setup
  useEffect(() => {
    if (game.history().length === 0) {
      updateStatus(game);
    }
  }, [game, updateStatus]);

  // Handle Multiplayer WebSocket setup
  useEffect(() => {
    if (mode === 'multiplayer') {
      const newSocket = io();
      setSocket(newSocket);

      newSocket.on('connect', () => {
        setStatus('Connected. Create or join a room.');
      });

      newSocket.on('player_joined', (id) => {
        setStatus(`Player joined. You are playing as White.`);
        setPlayerColor('w');
      });

      newSocket.on('opponent_move', (moveInfo) => {
        setGame((g) => {
          const newGame = new Chess(g.fen());
          try {
            newGame.move(moveInfo);
            updateStatus(newGame);
          } catch(e) { console.error(e) }
          return newGame;
        });
      });

      return () => { newSocket.close(); };
    }
  }, [mode, updateStatus]);

  // AI Move logic
  useEffect(() => {
    if (mode === 'ai' && game.turn() === 'b' && !game.isGameOver() && !isAiThinking) {
      setIsAiThinking(true);
      setTimeout(() => {
        const move = getBestMove(game, aiStyle, 2);
        if (move) {
          setGame((g) => {
            const newGame = new Chess(g.fen());
            newGame.move(move);
            updateStatus(newGame);
            return newGame;
          });
        }
        setIsAiThinking(false);
      }, 500);
    }
  }, [game, mode, aiStyle, updateStatus, isAiThinking]);

  function makeMove(move: { from: string; to: string; promotion?: string }) {
    if (game.isGameOver() || (mode === 'ai' && game.turn() === 'b')) return false;
    if (mode === 'multiplayer' && game.turn() !== playerColor) return false;

    try {
      const newGame = new Chess(game.fen());
      const result = newGame.move(move);
      
      if (result) {
        setGame(newGame);
        updateStatus(newGame);
        
        if (mode === 'multiplayer' && socket) {
          socket.emit('make_move', { roomId, move: result });
        }
        return true;
      }
    } catch (e) {
      return false;
    }
    return false;
  }

  function onDrop(sourceSquare: string, targetSquare: string) {
    const move = makeMove({
      from: sourceSquare,
      to: targetSquare,
      promotion: 'q',
    });
    return move;
  }

  const joinRoom = () => {
    if (socket && roomId) {
      socket.emit('join_room', roomId);
      setStatus('Waiting for opponent...');
      setPlayerColor('b');
    }
  };

  const createRoom = () => {
    const newRoomId = Math.random().toString(36).substring(7);
    setRoomId(newRoomId);
    if (socket) {
      socket.emit('join_room', newRoomId);
      setStatus(`Room Created: ${newRoomId}. Waiting for opponent.`);
      setPlayerColor('w');
    }
  };

  const restartGame = () => {
    setGame(new Chess());
    updateStatus(new Chess());
    setShowGameOverModal(false);
  };

  return (
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', maxWidth: '1000px', margin: '0 auto', position: 'relative' }}>
      
      {/* Game Over Modal Overlay */}
      {showGameOverModal && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', zIndex: 100, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderRadius: '12px', backdropFilter: 'blur(5px)' }}>
          <h1 style={{ fontSize: '3rem', color: 'var(--neon-green)', marginBottom: '1rem', textShadow: '0 0 20px var(--neon-green)' }}>
            GAME FINISHED!
          </h1>
          <div style={{ fontSize: '4rem', fontWeight: 'bold', fontFamily: 'monospace', marginBottom: '1rem', letterSpacing: '5px' }}>
            {matchScore}
          </div>
          <p style={{ fontSize: '1.2rem', marginBottom: '2rem', color: '#ccc' }}>{status}</p>
          <button className="btn btn-primary" onClick={restartGame}>PLAY AGAIN</button>
        </div>
      )}

      {!mode ? (
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ marginBottom: '2rem', color: 'var(--neon-green)' }}>CHOOSE GAME MODE</h2>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button className="btn btn-primary" onClick={() => { setMode('ai'); setStatus('Playing vs AI'); }}>Play vs Ninja AI</button>
            <button className="btn btn-outline" onClick={() => { setMode('multiplayer'); setStatus('Connecting to multiplayer...'); }}>Multiplayer</button>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          
          {/* Left Column: Scoreboard + Board */}
          <div style={{ flex: '1', minWidth: '300px', maxWidth: '600px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            
            {/* Match Score Display */}
            <div style={{ padding: '1rem', background: '#111', borderRadius: '8px', border: '1px solid var(--panel-border)', textAlign: 'center', fontSize: '1.5rem', fontWeight: 'bold', fontFamily: 'monospace', letterSpacing: '3px', boxShadow: '0 0 10px rgba(0,0,0,0.5)' }}>
              WHITE <span style={{ color: 'var(--neon-green)', margin: '0 1rem' }}>{matchScore}</span> BLACK
            </div>

            {/* Chessboard */}
            <div style={{ padding: '1rem', background: '#111', borderRadius: '8px', border: '1px solid var(--panel-border)', boxShadow: '0 0 20px rgba(0,0,0,0.5)', overflow: 'hidden' }}>
              <Chessboard 
                position={game.fen()} 
                onPieceDrop={onDrop} 
                boardOrientation={playerColor === 'w' ? 'white' : 'black'}
                customDarkSquareStyle={{ backgroundColor: '#2a2a35' }}
                customLightSquareStyle={{ backgroundColor: '#4a4a5a' }}
                allowDragOffBoard={false} // Fixes the bug of figures floating outside the board
              />
            </div>
          </div>

          {/* Right Column: Controls & Status */}
          <div style={{ flex: '1', display: 'flex', flexDirection: 'column', gap: '1.5rem', minWidth: '250px' }}>
            
            <div className="glass-panel card-green" style={{ padding: '1.5rem' }}>
              <h3 style={{ marginBottom: '1rem', color: 'var(--neon-green)' }}>STATUS</h3>
              <p style={{ fontSize: '1.1rem' }}>{status}</p>
              {isAiThinking && <p style={{ color: 'var(--neon-orange)', marginTop: '0.5rem', animation: 'pulse 1.5s infinite' }}>AI is thinking...</p>}
            </div>

            {mode === 'ai' && (
              <div className="glass-panel card-purple" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', color: 'var(--neon-purple)' }}>AI OPPONENT</h3>
                <select 
                  value={aiStyle} 
                  onChange={(e) => setAiStyle(e.target.value as AIStyle)}
                  style={{ width: '100%', padding: '0.8rem', background: '#222', color: '#fff', border: '1px solid var(--neon-purple)', borderRadius: '4px', fontFamily: 'inherit' }}
                >
                  <option value="magnus">Donatello (Positional/Safe)</option>
                  <option value="kasparov">Raphael (Aggressive)</option>
                  <option value="fischer">Leonardo (Center Control)</option>
                  <option value="tal">Michelangelo (Tactical/Chaos)</option>
                </select>
                <div style={{ marginTop: '1rem' }}>
                  <button className="btn btn-outline" style={{ borderColor: 'var(--neon-red)', color: 'var(--neon-red)' }} onClick={restartGame}>Restart Game</button>
                </div>
              </div>
            )}

            {mode === 'multiplayer' && (
              <div className="glass-panel card-blue" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', color: 'var(--neon-blue)' }}>MULTIPLAYER ROOM</h3>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                  <input 
                    type="text" 
                    value={roomId} 
                    onChange={(e) => setRoomId(e.target.value)} 
                    placeholder="Room Code"
                    style={{ flex: 1, padding: '0.8rem', background: '#222', color: '#fff', border: '1px solid var(--panel-border)', borderRadius: '4px' }}
                  />
                  <button className="btn" style={{ background: 'var(--neon-blue)', color: '#fff' }} onClick={joinRoom}>Join</button>
                </div>
                <button className="btn" style={{ background: 'var(--neon-green)', color: '#000', width: '100%' }} onClick={createRoom}>Create New Room</button>
              </div>
            )}

            <div className="glass-panel" style={{ padding: '1.5rem', flexGrow: 1, overflowY: 'auto', maxHeight: '200px' }}>
              <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>MOVE HISTORY</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', fontSize: '0.9rem' }}>
                {gameHistory.reduce((result: React.ReactNode[], move, index) => {
                  if (index % 2 === 0) {
                    result.push(
                      <div key={index} style={{ display: 'flex', gap: '0.5rem' }}>
                        <span style={{ color: '#666' }}>{Math.floor(index / 2) + 1}.</span>
                        <span>{move}</span>
                      </div>
                    );
                  } else {
                    result.push(<div key={index}>{move}</div>);
                  }
                  return result;
                }, [])}
              </div>
            </div>

          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  );
}
