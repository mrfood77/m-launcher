
"use client";
import React from 'react';

export default function Page2() {

  return (
    <main
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'flex-start',
        alignItems: 'center',
        position: 'relative',
        background: 'linear-gradient(90deg, #181200 0%, #b98a1d 100%)',
        overflow: 'hidden',
        fontFamily: 'cursive, "Pacifico", "Dancing Script", sans-serif',
      }}
    >
      {/* hero images removed per user request */}

      <div style={{
        marginLeft: 64,
        marginTop: 32,
        background: '#b98a1d',
        borderRadius: 40,
        padding: 0,
        width: 520,
        height: 320,
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          background: '#fff',
          borderRadius: 24,
          width: 480,
          height: 260,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          position: 'relative',
          padding: 20,
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        }}>
          {/* VRChat banner fills the top of the card */}
          <div style={{
            width: '100%',
            height: 120,
            borderRadius: 16,
            overflow: 'hidden',
            background: '#eee',
            boxShadow: '0 2px 8px rgba(0,0,0,0.10)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <img
              src="/vrchat-banner.png"
              alt="VRChat Banner"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </div>

          {/* Buttons */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: 20,
            width: '100%',
            gap: 20,
          }}>
            <div style={{
              background: '#353535',
              color: '#111',
              fontWeight: 700,
              fontSize: 32,
              borderRadius: 36,
              padding: '10px 44px',
              fontFamily: 'cursive, "Comic Sans MS", "Dancing Script", sans-serif',
              boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
            }}>vrchat</div>

            <button style={{
              background: 'linear-gradient(90deg, #3ad1e6 0%, #ffe066 100%)',
              color: 'white',
              fontWeight: 700,
              fontSize: 28,
              borderRadius: 36,
              border: 'none',
              padding: '10px 40px',
              cursor: 'pointer',
              fontFamily: 'cursive, "Comic Sans MS", "Dancing Script", sans-serif',
              boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
            }}>play</button>
          </div>
        </div>
      </div>

      {/* Title Section */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <h1 style={{
          color: 'black',
          fontSize: 96,
          fontWeight: 400,
          marginBottom: 64,
          fontFamily: 'cursive, "Comic Sans MS", "Dancing Script", sans-serif',
        }}>m-chat</h1>

        {/* Info Bar */}
        <div style={{
          marginTop: 32,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <div style={{
            background: 'linear-gradient(90deg, #ffb07c 0%, #a47be7 100%)',
            borderRadius: 48,
            padding: '24px 64px',
            fontSize: 48,
            color: '#d3d3d3',
            fontWeight: 700,
            marginBottom: 8,
            textAlign: 'center',
            width: 600,
            maxWidth: '90vw',
            fontFamily: 'cursive, "Comic Sans MS", "Dancing Script", sans-serif',
          }}>
            Idk when it comes out
          </div>
          <div style={{
            fontSize: 32,
            fontWeight: 700,
            color: 'black',
            textAlign: 'center',
            fontFamily: 'cursive, "Comic Sans MS", "Dancing Script", sans-serif',
          }}>
            but it going to be free!!
          </div>
        </div>
      </div>
    </main>
  );
}
