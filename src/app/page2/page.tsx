
"use client";
import React from 'react';

export default function Page2() {

  // download handler: tries to download /mlauncher-bata.zip from the public folder
  async function downloadInstaller() {
    const url = '/api/download';
    try {
      const res = await fetch(url);
      if (res.status === 404) {
        alert('Installer not found on the server. Place the file next to the project root as "mlauncher-bata.zip" or "mlauncher-bata".');
        return;
      }

      const blob = await res.blob();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.setAttribute('download', 'mlauncher-bata');
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(a.href);
    } catch (err) {
      alert('Download failed: ' + String(err));
    }
  }


  return (
    <main
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        alignItems: 'center',
        position: 'relative',
        background: 'linear-gradient(90deg, #181200 0%, #b98a1d 100%)',
        overflow: 'hidden',
        fontFamily: 'cursive, "Pacifico", "Dancing Script", sans-serif',
        padding: 40,
        boxSizing: 'border-box',
      }}
    >
      {/* Top row: preview (left) + big title (right) */}
      <div style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        gap: 48,
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        maxWidth: 1200,
        boxSizing: 'border-box',
      }}>
        {/* Left: gold framed preview */}
        <div style={{
          background: '#b98a1d',
          borderRadius: 28,
          padding: 20,
          width: 560,
          height: 380,
          boxShadow: '0 12px 40px rgba(0,0,0,0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div style={{
            width: '100%',
            height: '100%',
            borderRadius: 20,
            background: '#0f0f10',
            padding: 18,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}>
            {/* small top empty area (mock header) */}
            <div style={{
              height: 90,
              borderRadius: 12,
              background: '#6d6d6d',
            }} />

            {/* mid card area with VRChat mock card */}
            <div style={{
              background: '#6d6d6d',
              borderRadius: 14,
              padding: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}>
              <div>
                <div style={{fontSize: 28, fontWeight: 800}}>VRChat</div>
                <div style={{fontSize: 12, color: '#222'}}>idk</div>
              </div>
              <div style={{flex: 1}} />
              <div style={{
                background: '#e6e6e6',
                padding: '18px 36px',
                borderRadius: 18,
                fontSize: 36,
                fontWeight: 400,
                color: '#111',
              }}>launch</div>
            </div>

            {/* bottom small pills */}
            <div style={{display: 'flex', gap: 12}}>
              <div style={{background: '#2a2a2a', color: '#eee', padding: '18px 24px', borderRadius: 12, minWidth: 180, textAlign: 'center'}}>
                <div style={{fontWeight: 700}}>VRChat</div>
                <div style={{fontSize: 12, opacity: 0.7}}>m-chat</div>
              </div>
              <div style={{background: '#2a2a2a', color: '#eee', padding: '18px 24px', borderRadius: 12, minWidth: 180, textAlign: 'center'}}>
                <div style={{fontWeight: 700}}>idke</div>
                <div style={{fontSize: 12, opacity: 0.7}}>idk</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: large title */}
        <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <h1 style={{
            color: 'black',
            fontSize: 160,
            fontWeight: 400,
            margin: 0,
            fontFamily: 'cursive, "Pacifico", "Dancing Script", sans-serif',
            letterSpacing: 2,
          }}>m-launcher</h1>
        </div>
      </div>

      {/* Bottom: big install pill and caption */}
      <div style={{width: '100%', display: 'flex', justifyContent: 'center', marginTop: 80}}>
        <div style={{maxWidth: 1100, width: '80%', textAlign: 'center'}}>
          <button onClick={downloadInstaller} style={{
            background: 'linear-gradient(90deg, #ff8a65 0%, #d06bff 50%, #7a63ff 100%)',
            borderRadius: 48,
            padding: '28px 40px',
            fontSize: 64,
            color: 'rgba(255,255,255,0.95)',
            fontWeight: 700,
            boxShadow: '0 12px 40px rgba(0,0,0,0.25)',
            border: 'none',
            cursor: 'pointer',
            width: '100%',
            borderBottom: '4px solid rgba(0,0,0,0.08)',
          }}>install</button>

          <div style={{marginTop: 24, fontSize: 28, fontWeight: 700, color: '#111'}}>it is a bata so it is fucked</div>
        </div>
      </div>
    </main>
  );
}
