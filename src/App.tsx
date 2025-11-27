import { useState } from 'react';
import { Loader } from './components/Loader';
import { GlassEffect } from './components/GlassEffect';
import './App.css';

function App() {
  const [view, setView] = useState<'loader' | 'glass'>('loader');

  return (
    <div className="app">
      <div className="switch-buttons">
        <button
          onClick={() => setView('loader')}
          className={view === 'loader' ? 'active' : ''}
        >
          Part 1: Loader
        </button>
        <button
          onClick={() => setView('glass')}
          className={view === 'glass' ? 'active' : ''}
        >
          Part 2: Glass Effect
        </button>
      </div>

      {view === 'loader' ? <Loader /> : <GlassEffect />}
    </div>
  );
}

export default App;
