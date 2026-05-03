import ChessGame from '@/components/ChessGame';

export default function PlayPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h1 style={{ marginBottom: '2rem', color: 'var(--neon-green)', textShadow: '0 0 20px rgba(57, 255, 20, 0.3)' }}>THE DOJO</h1>
      <ChessGame />
    </div>
  );
}
