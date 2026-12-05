import { useState } from "react";
import AuthCard from "./components/AuthCard";
import DialogueBox from "./components/DialogueBox";
import NotesDrawer from "./components/NotesDrawer";

export default function App() {
  // 1. Tracks the currently logged-in user (null = show Login/Sign Up screen)
  const [user, setUser] = useState(null);

  // 2. Dialogue slides array (rendered inside DialogueBox)
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "“If there's anything you'd like to share... a task, an idea, a reminder, anything at all... just type it below and click Send. I'll be here whenever you're ready.”",
    },
    {
      id: 2,
      text: "“Need to check your tasks? Click the triangle tab on the right to slide open your Notes panel anytime.”",
    },
  ]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 3. Toggle state for the sliding Notes drawer
  const [isNotesOpen, setIsNotesOpen] = useState(false);

  // 4. Notes array of objects (rendered via .map() inside NotesDrawer)
  const [notes, setNotes] = useState([
    { id: 1, text: "Visit the doctor’s appointment", completed: true },
    { id: 2, text: "Give dog a trim", completed: false },
    { id: 3, text: "Finish Web Programming React activity", completed: false },
  ]);

  // --- Dialogue Handlers ---
  const handlePrevMessage = () => {
    setCurrentIndex((prev) => (prev === 0 ? messages.length - 1 : prev - 1));
  };

  const handleNextMessage = () => {
    setCurrentIndex((prev) => (prev === messages.length - 1 ? 0 : prev + 1));
  };

  const handleSendMessage = (userText) => {
    const newReply = {
      id: Date.now(),
      text: `“Got it — noted: ${userText}”`,
    };
    const updatedMessages = [...messages, newReply];
    setMessages(updatedMessages);
    setCurrentIndex(updatedMessages.length - 1); // Jump to Zane's new reply
  };

  // --- Notes Handlers ---
  const handleAddNote = (text) => {
    const newNote = {
      id: Date.now(),
      text,
      completed: false,
    };
    setNotes((prev) => [...prev, newNote]);
  };

  const handleToggleNote = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, completed: !note.completed } : note
      )
    );
  };

  const handleEditNote = (id, newText) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, text: newText } : note))
    );
  };

  const handleDeleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  // Conditional Rendering: Show AuthCard first until the user logs in
  if (!user) {
    return <AuthCard onLoginSuccess={(email) => setUser(email)} />;
  }

  // Main Zane.AI Stage
  return (
    <main className="min-h-screen w-full bg-black text-white flex items-center justify-center p-2 sm:p-5">
      {/* Widescreen 1212.4 : 614.4 Stage Frame matching chat.html */}
      <div
        className="relative w-full max-w-[1212px] aspect-[1212.4/614.4] border-[3px] sm:border-[7px] border-[#4752c6] rounded-2xl sm:rounded-[29px] overflow-hidden bg-black shadow-[0_0_40px_rgba(71,82,198,0.28)]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 35%, rgba(71, 82, 198, 0.25), transparent 65%)",
        }}
      >
        {/* Layer 1: Looping Character Background Video (place zane.mp4 in public/) */}
        <video
          autoPlay
          muted
          loop
          playsInline
          src="/zane.mp4"
          className="absolute inset-0 w-full h-full object-cover object-top pointer-events-none z-0"
        />

        {/* Top-Left User Status & Log Out Pill */}
        <div className="absolute top-[6%] left-[4.85%] flex items-center gap-2 z-20">
          <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-black/70 border border-[#4752c6] text-xs text-[#cdcdcd]">
            Signed in as <strong className="text-white">{user}</strong>
          </span>
          <button
            type="button"
            onClick={() => setUser(null)}
            className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#004aad] to-[#cb6ce6] border border-black text-[10px] sm:text-xs font-medium text-white hover:opacity-90 cursor-pointer"
          >
            Log Out
          </button>
        </div>

        {/* Layer 2: Sliding Notes Drawer & Pull-Tab */}
        <NotesDrawer
          notes={notes}
          isOpen={isNotesOpen}
          onToggleDrawer={() => setIsNotesOpen(!isNotesOpen)}
          onAddNote={handleAddNote}
          onToggleNote={handleToggleNote}
          onEditNote={handleEditNote}
          onDeleteNote={handleDeleteNote}
        />

        {/* Layer 3: Character Nameplate, Dialogue Box & Input Bar */}
        <DialogueBox
          characterName="ZANE FENTALENT"
          messages={messages}
          currentIndex={currentIndex}
          onPrev={handlePrevMessage}
          onNext={handleNextMessage}
          onSendMessage={handleSendMessage}
        />
      </div>
    </main>
  );
}