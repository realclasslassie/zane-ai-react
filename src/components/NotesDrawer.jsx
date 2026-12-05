import { useState } from "react";
import NoteItem from "./NoteItem";

// Props use object destructuring to receive notes data & actions from App.jsx
export default function NotesDrawer({
  notes,
  isOpen,
  onToggleDrawer,
  onAddNote,
  onToggleNote,
  onEditNote,
  onDeleteNote,
}) {
  // Tracks which filter tab is active: "all", "active", or "done"
  const [filter, setFilter] = useState("all");
  // Tracks the text for adding a brand-new note
  const [newNoteText, setNewNoteText] = useState("");

  // Filters the notes array based on the selected tab
  const filteredNotes = notes.filter((note) => {
    if (filter === "active") return !note.completed;
    if (filter === "done") return note.completed;
    return true; // "all"
  });

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    onAddNote(newNoteText.trim());
    setNewNoteText("");
  };

  return (
    <>
      {/* Triangular Pull-Tab Button (slides left in sync with the drawer) */}
      <button
        type="button"
        onClick={onToggleDrawer}
        aria-label="Toggle Notes"
        className={`absolute top-[8.5%] w-[11%] sm:w-[9.8%] h-[21.1%] border-0 bg-transparent p-0 cursor-pointer transition-all duration-300 ease-in-out z-30 ${
          isOpen ? "right-[55%] sm:right-[28%]" : "right-0"
        }`}
      >
        <svg viewBox="0 0 118.7 129.7" className="w-full h-full block">
          <defs>
            <linearGradient id="triGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#004aad" />
              <stop offset="100%" stopColor="#cb6ce6" />
            </linearGradient>
          </defs>
          {/* Gradient Triangle Fill & Black Border */}
          <polygon points="118.7,1 2.5,64.8 118.7,128.7" fill="url(#triGrad)" />
          <polyline
            points="118.7,1 2.5,64.8 118.7,128.7"
            fill="none"
            stroke="#000"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Folded-Corner Lined Document Icon */}
          <svg
            x="58"
            y="40"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#111"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 3h9l5 5v13H5V3z" />
            <polyline points="14 3 14 8 19 8" />
            <line x1="8" y1="12" x2="16" y2="12" />
            <line x1="8" y1="15" x2="16" y2="15" />
            <line x1="8" y1="18" x2="16" y2="18" />
          </svg>
        </svg>
      </button>

      {/* Sliding Ruled-Notebook Drawer */}
      <aside
        className={`absolute top-0 bottom-0 right-0 w-[55%] sm:w-[28%] border-l-2 border-black flex flex-col transition-transform duration-300 ease-in-out z-20 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background:
            "linear-gradient(180deg, #004aad 0%, #5b52b6 52%, #cb6ce6 100%)",
        }}
      >
        {/* Drawer Header */}
        <div className="px-3 pt-3 pb-2 sm:px-4 sm:pt-5 sm:pb-2.5 shrink-0 border-b border-white/25">
          <div className="flex items-center justify-between mb-2">
            <h2 className="m-0 text-xs sm:text-base md:text-lg font-bold tracking-wider text-white underline underline-offset-4 decoration-2">
              NOTES
            </h2>
            <span className="text-[10px] sm:text-xs text-white/80">
              {notes.filter((n) => !n.completed).length} left
            </span>
          </div>

          {/* Interactive Filter Tabs (All / Active / Done) */}
          <div className="flex gap-1">
            {["all", "active", "done"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`flex-1 py-0.5 rounded text-[9px] sm:text-xs font-semibold uppercase tracking-wide cursor-pointer transition ${
                  filter === tab
                    ? "bg-black/60 text-white border border-white/60"
                    : "bg-white/15 text-white/80 hover:bg-white/25"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Ruled Notebook Body (28px horizontal rules matching NoteItem line-height) */}
        <div
          className="flex-1 overflow-y-auto relative"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(255, 255, 255, 0.25) 27px, rgba(255, 255, 255, 0.25) 28px)",
          }}
        >
          {filteredNotes.length === 0 ? (
            <p className="px-4 leading-[28px] text-[10px] sm:text-xs text-white/75 italic">
              No notes in this view.
            </p>
          ) : (
            <ul className="list-none m-0 p-0">
              {filteredNotes.map((note) => (
                <NoteItem
                  key={note.id}
                  note={note}
                  onToggle={onToggleNote}
                  onEdit={onEditNote}
                  onDelete={onDeleteNote}
                />
              ))}
            </ul>
          )}
        </div>

        {/* Quick Add Note Form at the bottom of the drawer */}
        <form
          onSubmit={handleAddSubmit}
          className="p-2 sm:p-2.5 bg-black/35 border-t border-white/25 flex gap-1.5 shrink-0"
        >
          <input
            type="text"
            value={newNoteText}
            onChange={(e) => setNewNoteText(e.target.value)}
            placeholder="Add new note..."
            className="flex-1 min-w-0 px-2 py-1 rounded bg-black/60 border border-white/40 text-[10px] sm:text-xs text-white placeholder-white/50 focus:outline-none focus:border-white"
          />
          <button
            type="submit"
            className="px-2.5 py-1 rounded bg-black text-white text-[10px] sm:text-xs font-bold hover:bg-white hover:text-black transition cursor-pointer"
          >
            +
          </button>
        </form>
      </aside>
    </>
  );
}