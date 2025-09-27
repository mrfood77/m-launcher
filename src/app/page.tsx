
'use client';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  return (
    <main
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        background: 'linear-gradient(90deg, #181200 0%, #b98a1d 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Logo */}
      <div style={{
        position: 'absolute',
        top: 32,
        left: 32,
        color: '#a47be7',
        fontWeight: 700,
        fontFamily: 'sans-serif',
        fontSize: 64,
        lineHeight: '0.8',
        letterSpacing: '-2px',
        textAlign: 'left',
      }}>
        <span style={{ display: 'block' }}>m-</span>
        <span style={{ fontSize: 56, marginTop: -16, display: 'block' }}>Launcher</span>
      </div>

      {/* Welcome text */}
      <h1
        style={{
          color: 'white',
          fontFamily: 'cursive, "Pacifico", "Dancing Script", sans-serif',
          fontSize: 96,
          fontWeight: 400,
          margin: 0,
          zIndex: 1,
        }}
      >
        welcome
      </h1>

      {/* Continue button */}
      <button
        style={{
          marginTop: 48,
          padding: '24px 64px',
          borderRadius: 48,
          background: '#353535',
          color: 'white',
          fontSize: 40,
          fontFamily: 'cursive, "Pacifico", "Dancing Script", sans-serif',
          border: 'none',
          cursor: 'pointer',
          boxShadow: '0 4px 24px rgba(0,0,0,0.2)',
        }}
        onClick={() => router.push('/page2')}
      >
        continue
      </button>
    </main>
  );
}
