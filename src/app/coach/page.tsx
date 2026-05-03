'use client';

import { useState } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { evaluateBoard } from '@/lib/engine';
import { BrainCircuit, AlertTriangle, ArrowRight } from 'lucide-react';

export default function CoachPage() {
  const [pgn, setPgn] = useState('');
  const [analysis, setAnalysis] = useState<{ moveNumber: number, move: string, evalDiff: number, isBlunder: boolean, fenBefore: string, fenAfter: string }[] | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentPreviewFen, setCurrentPreviewFen] = useState<string | null>(null);

  const analyzeGame = () => {
    setIsAnalyzing(true);
    setAnalysis(null);
    setCurrentPreviewFen(null);
    
    setTimeout(() => {
      try {
        const game = new Chess();
        game.loadPgn(pgn);
        const moves = game.history();
        
        const tempGame = new Chess();
        const results = [];
        let prevEval = evaluateBoard(tempGame, 'magnus'); // use magnus as base for objective eval
        
        for (let i = 0; i < moves.length; i++) {
          const fenBefore = tempGame.fen();
          tempGame.move(moves[i]);
          const fenAfter = tempGame.fen();
          
          let currentEval = evaluateBoard(tempGame, 'magnus');
          // Since eval is from white's perspective, if black moved, we want to see if white's eval went UP a lot (black blunder)
          // If white moved, we want to see if white's eval went DOWN a lot (white blunder)
          
          let evalDiff = 0;
          if (i % 2 === 0) {
            // White's move
            evalDiff = currentEval - prevEval; // negative means bad for white
          } else {
            // Black's move
            evalDiff = prevEval - currentEval; // negative means bad for black
          }
          
          results.push({
            moveNumber: Math.floor(i / 2) + 1,
            move: moves[i],
            evalDiff: evalDiff,
            isBlunder: evalDiff < -100, // heuristic threshold for blunder
            fenBefore,
            fenAfter
          });
          
          prevEval = currentEval;
        }
        
        setAnalysis(results);
      } catch (e) {
        alert("Invalid PGN provided.");
      }
      setIsAnalyzing(false);
    }, 500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ color: 'var(--neon-orange)', textShadow: '0 0 20px rgba(255, 94, 0, 0.3)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <BrainCircuit size={40} /> AI SENSEI
      </h1>
      
      <div className="glass-panel" style={{ padding: '2rem', width: '100%' }}>
        <p style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Paste your text 2 text game PGN below for Sensei Analysis. The AI Sensei will review your moves and identify blunders.</p>
        <textarea 
          value={pgn}
          onChange={(e) => setPgn(e.target.value)}
          placeholder="[Event &quot;Casual Game&quot;]..."
          style={{ width: '100%', height: '150px', background: '#111', color: '#fff', border: '1px solid var(--panel-border)', borderRadius: '8px', padding: '1rem', fontFamily: 'monospace', marginBottom: '1rem' }}
        />
        <button 
          className="btn btn-orange" 
          onClick={analyzeGame} 
          disabled={isAnalyzing || !pgn}
          style={{ background: isAnalyzing ? '#333' : 'transparent', borderColor: 'var(--neon-orange)', color: '#fff' }}
        >
          {isAnalyzing ? 'Analyzing...' : 'Analyze Game'}
        </button>
      </div>

      {analysis && (
        <div style={{ display: 'flex', gap: '2rem', width: '100%', flexWrap: 'wrap' }}>
          
          {/* Analysis Results List */}
          <div className="glass-panel" style={{ flex: '1', minWidth: '300px', padding: '2rem', maxHeight: '500px', overflowY: 'auto' }}>
            <h2 style={{ marginBottom: '1.5rem' }}>Analysis Report</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {analysis.filter(a => a.isBlunder).length === 0 && (
                <p style={{ color: 'var(--neon-green)' }}>Perfect game! No major blunders detected.</p>
              )}
              {analysis.map((step, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    padding: '1rem', 
                    background: step.isBlunder ? 'rgba(255,0,60,0.1)' : 'rgba(255,255,255,0.02)', 
                    borderLeft: step.isBlunder ? '4px solid var(--neon-red)' : '4px solid #444',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                  onMouseEnter={() => setCurrentPreviewFen(step.fenBefore)}
                  onMouseLeave={() => setCurrentPreviewFen(null)}
                >
                  <div>
                    <span style={{ fontWeight: 'bold', color: '#888', marginRight: '1rem' }}>{step.moveNumber}.</span>
                    <span style={{ fontSize: '1.2rem', color: step.isBlunder ? 'var(--neon-red)' : '#fff' }}>
                      {idx % 2 === 0 ? 'White' : 'Black'} played {step.move}
                    </span>
                  </div>
                  {step.isBlunder && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--neon-red)' }}>
                      <AlertTriangle size={18} /> BLUNDER ({step.evalDiff})
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Board Preview */}
          <div style={{ flex: '1', minWidth: '300px' }}>
            <div style={{ position: 'sticky', top: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)', textAlign: 'center' }}>
                {currentPreviewFen ? 'Position Before Move' : 'Hover over a move to see the board'}
              </h3>
              <div style={{ padding: '1rem', background: '#111', borderRadius: '8px', border: '1px solid var(--panel-border)', boxShadow: '0 0 20px rgba(0,0,0,0.5)' }}>
                <Chessboard 
                  position={currentPreviewFen || 'empty'} 
                  customDarkSquareStyle={{ backgroundColor: '#2a2a35' }}
                  customLightSquareStyle={{ backgroundColor: '#4a4a5a' }}
                />
              </div>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
