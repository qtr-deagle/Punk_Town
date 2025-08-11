import { useEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';
import Navbar from './components/Navbar';

function App() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/punk_town_bg.png')" }}
      />

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center min-h-screen text-white">
        {/* Header with Animated Logos */}
        <header className="flex items-center justify-between w-full p-4 bg-black bg-opacity-50">
          <a
            href="/vite"
            style={{
              pointerEvents: visible ? 'auto' : 'none', // Disable click until visible
            }}
          >
            <img
              src={viteLogo}
              className="logo"
              alt="Vite logo"
              style={{
                transition: 'transform 0.7s ease-out, opacity 0.7s ease-out',
                transitionDelay: '700ms',
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                opacity: visible ? 1 : 0,
                cursor: visible ? 'pointer' : 'default', // Optional visual cue
              }}
            />
          </a>

          <a
            href="/react"
            style={{
              pointerEvents: visible ? 'auto' : 'none',
            }}
          >
            <img
              src={reactLogo}
              className="logo react"
              alt="React logo"
              style={{
                transition: 'transform 0.7s ease-out, opacity 0.7s ease-out',
                transitionDelay: '700ms',
                transform: visible ? 'translateY(0)' : 'translateY(40px)',
                opacity: visible ? 1 : 0,
                cursor: visible ? 'pointer' : 'default', // Optional visual cue
              }}
            />
          </a>
        </header>

        {/* Main Section */}
        <main className="flex flex-col items-center justify-center flex-1 p-4">
          <h1 className="text-4xl font-bold mb-4">Welcome to Punk_Town</h1>
          <p className="text-lg">Your adventure starts here!</p>
        </main>

        {/* Footer */}
        <footer className="w-full p-4 bg-black bg-opacity-50 text-center">
          <p className="text-sm">© 2023 Punk_Town. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}

export default App;