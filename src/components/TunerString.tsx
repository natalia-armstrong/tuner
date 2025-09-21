import "./TunerString.css";
import { transpose } from "../utils/transpose";

interface Props {
  note: string;
  octave: number;
  volume: number;
  updateNote: (newNote: string, newOctave: number) => void;
  resetNote: () => void;
}

export default function TunerString({ note, octave, volume, updateNote, resetNote }: Props) {
  const playNote = () => {
    // arquivos no /sounds usam "sharp" em vez de "#"
    const safeNote = note.replace("#", "Sharp");
    const audio = new Audio(`/sounds/${safeNote}${octave}.mp3`);
    audio.volume = volume;
    audio.play();
  };

  const increaseHalf = () => {
    const { note: n, octave: o } = transpose(note, octave, 1);
    updateNote(n, o);
  };

  const decreaseHalf = () => {
    const { note: n, octave: o } = transpose(note, octave, -1);
    updateNote(n, o);
  };

  const increaseWhole = () => {
    const { note: n, octave: o } = transpose(note, octave, 2);
    updateNote(n, o);
  };

  const decreaseWhole = () => {
    const { note: n, octave: o } = transpose(note, octave, -2);
    updateNote(n, o);
  };

  return (
    <div className="tuner-string">
      <span>{note}{octave}</span>
      <button onClick={playNote}>▶</button>
      <button onClick={decreaseWhole}>- 1 tom</button>
      <button onClick={decreaseHalf}>- ½ tom</button>
      <button onClick={increaseHalf}>+ ½ tom</button>
      <button onClick={increaseWhole}>+ 1 tom</button>
      <button onClick={resetNote}>Original</button>
    </div>
  );
}
