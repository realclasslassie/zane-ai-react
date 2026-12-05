import { useState } from "react";

// Props use object destructuring: { note, onToggle, onEdit, onDelete }
export default function NoteItem({ note, onToggle, onEdit, onDelete }) {
  // Tracks whether the user clicked this note to edit its text
  const [isEditing, setIsEditing] = useState(false);

  return (
    <li className="flex items-stretch text-white leading-[28px]">
      {/* Left Margin Column with Custom Square Checkbox */}
      <div className="w-8 sm:w-9 shrink-0 flex items-start justify-center pt-[6px] border-r border-white/30">
        <button
          type="button"
          onClick={() => onToggle(note.id)}
          aria-label={note.completed ? "Mark note incomplete" : "Mark note complete"}
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white bg-transparent flex items-center justify-center text-[9px] sm:text-xs font-bold text-white cursor-pointer"
        >
          {note.completed ? "✕" : ""}
        </button>
      </div>

      {/* Right Ruled Column (aligns every line of text to the 28px notebook rules) */}
      <div className="flex-1 min-w-0 flex items-start gap-1 pl-2.5 pr-2">
        {isEditing ? (
          <input
            type="text"
            autoFocus
            value={note.text}
            onChange={(e) => onEdit(note.id, e.target.value)}
            onBlur={() => setIsEditing(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setIsEditing(false);
            }}
            className="flex-1 min-w-0 h-[28px] leading-[28px] bg-black/40 rounded px-1 text-[clamp(10px,1.1vw,13.5px)] font-semibold text-white outline-none border border-white/50"
          />
        ) : (
          <span
            onClick={() => setIsEditing(true)}
            title="Click to edit note"
            className={`flex-1 min-w-0 break-words leading-[28px] text-[clamp(10px,1.1vw,13.5px)] font-semibold cursor-text ${
              note.completed ? "line-through text-white/60" : "text-white"
            }`}
          >
            {note.text}
          </span>
        )}

        {/* Small Delete Button */}
        <button
          type="button"
          onClick={() => onDelete(note.id)}
          aria-label="Delete note"
          className="h-[28px] leading-[28px] text-white/60 hover:text-white text-xs sm:text-sm font-bold px-0.5 cursor-pointer"
        >
          ×
        </button>
      </div>
    </li>
  );
}