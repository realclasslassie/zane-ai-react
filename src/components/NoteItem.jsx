// Props use object destructuring: { note, onToggle, onEdit, onDelete }
export default function NoteItem({ note, onToggle, onEdit, onDelete }) {
  return (
    <li className="flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3.5 py-2 border-b border-white/25 text-white">
      {/* Custom Square Checkbox matching your USERDES ruled notebook */}
      <button
        type="button"
        onClick={() => onToggle(note.id)}
        aria-label={note.completed ? "Mark note incomplete" : "Mark note complete"}
        className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 border-2 border-white bg-transparent flex items-center justify-center text-[9px] sm:text-xs font-bold text-white cursor-pointer"
      >
        {note.completed ? "✕" : ""}
      </button>

      {/* Editable Note Text (crosses out when checked) */}
      <input
        type="text"
        value={note.text}
        onChange={(e) => onEdit(note.id, e.target.value)}
        placeholder="Write a note..."
        className={`flex-1 min-w-0 bg-transparent border-none outline-none text-[10px] sm:text-xs md:text-sm font-semibold placeholder-white/45 ${
          note.completed ? "line-through text-white/60" : "text-white"
        }`}
      />

      {/* Small Delete Button */}
      <button
        type="button"
        onClick={() => onDelete(note.id)}
        aria-label="Delete note"
        className="text-white/60 hover:text-white text-xs sm:text-sm font-bold px-1 cursor-pointer"
      >
        ×
      </button>
    </li>
  );
}