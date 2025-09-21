import { chromaticNotes } from "./notes";

const minNote = { note: "D", octave: 2 };
const maxNote = { note: "E", octave: 5 };

export function transpose(note: string, octave: number, semitones: number) {
  const noteIndex = chromaticNotes.indexOf(note);
if (noteIndex === -1) return { note, octave };
  let newIndex = noteIndex + semitones;
  let newOctave = octave;

  while (newIndex < 0) {
    newIndex += chromaticNotes.length;
    newOctave -= 1;
  }
  while (newIndex >= chromaticNotes.length) {
    newIndex -= chromaticNotes.length;
    newOctave += 1;
  }

  const newNote = chromaticNotes[newIndex];

  if (
    (newOctave < minNote.octave ||
      (newOctave === minNote.octave &&
        chromaticNotes.indexOf(newNote) < chromaticNotes.indexOf(minNote.note))) ||
    (newOctave > maxNote.octave ||
      (newOctave === maxNote.octave &&
        chromaticNotes.indexOf(newNote) > chromaticNotes.indexOf(maxNote.note)))
  ) {
    return { note, octave }; 
  }

  return { note: newNote, octave: newOctave };
}

export function transposeAll(strings: any, semitones: any) {
  return strings.map(s => {
    const { note, octave } = transpose(s.note, s.octave, semitones);
    return { note, octave };
  });
}