import React, { useState, useEffect } from "react";
import InstructionModal from "./components/InstructionModal";
import TunerString from "./components/TunerString";
import { baseStrings } from "./utils/frequencies";
import { transposeAll } from "./utils/transpose";
import "./App.css";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [strings, setStrings] = useState(baseStrings);
  const [volume, setVolume] = useState(0.5);

  // ✅ mostra o modal automaticamente só na primeira vez que abre o site
  useEffect(() => {
    if (!localStorage.getItem("visited")) {
      setShowModal(true);
      localStorage.setItem("visited", "true");
    }
  }, []);

  // Restaurar afinação original
  const resetAll = () => {
    setStrings(baseStrings);
  };

  return (
    <div className="app">
      <header>
        <h1>Afinador</h1>
        <button id="button-instructions" onClick={() => setShowModal(true)}>Como utilizar</button>
      </header>

      <main className="app-container">
        <div className="global-buttons">
          <button onClick={() => setStrings(transposeAll(strings, 2))}>
            Subir 1 tom todas
          </button>
          <button onClick={() => setStrings(transposeAll(strings, 1))}>
            Subir ½ tom todas
          </button>
          <button onClick={() => setStrings(transposeAll(strings, -1))}>
            Descer ½ tom todas
          </button>
          <button onClick={() => setStrings(transposeAll(strings, -2))}>
            Descer 1 tom todas
          </button>
          <button onClick={resetAll}>Restaurar original</button>
        </div>

        <div className="volume-control">
          <label>Volume: {Math.round(volume * 100)}%</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
          />
        </div>

        <div className="strings-container">
          {strings.map((s, idx) => (
            <TunerString
              key={idx}
              note={s.note}
              octave={s.octave}
              volume={volume}
              updateNote={(newNote, newOctave) =>
                setStrings((prev) =>
                  prev.map((str, i) =>
                    i === idx ? { ...str, note: newNote, octave: newOctave } : str
                  )
                )
              }
              resetNote={() =>
                setStrings((prev) =>
                  prev.map((str, i) =>
                    i === idx ? { ...baseStrings[i] } : str
                  )
                )
              }
            />
          ))}
        </div>
      </main>

      {showModal && <InstructionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
