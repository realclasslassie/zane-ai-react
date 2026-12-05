import { useState } from "react";

// Props use object destructuring to receive data & functions from App.jsx
export default function DialogueBox({
  characterName,
  messages,
  currentIndex,
  onPrev,
  onNext,
  onSendMessage,
}) {
  // Local state to track what the user is typing in the chat bar
  const [draft, setDraft] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    if (!draft.trim()) return; // Ignore empty messages

    onSendMessage(draft.trim()); // Sends message up to App.jsx
    setDraft(""); // Clears the input box after sending
  };

  // Gets the currently active dialogue object from the messages array
  const activeMessage = messages[currentIndex];

  return (
    <>
      {/* Character Nameplate Badge */}
      <div
        className="absolute top-[55.57%] left-[14.13%] w-[26%] sm:w-[15.85%] h-[6.36%] flex items-center justify-center rounded-sm border border-[#b4c3ff]/55 bg-gradient-to-br from-[#004aad] to-[#cb6ce6] text-white text-[clamp(9px,1.25vw,16px)] tracking-wider whitespace-nowrap z-10"
      >
        {characterName}
      </div>

      {/* Main Gradient Dialogue Box */}
      <div
        className="absolute top-[63.80%] left-[14.13%] w-[70.40%] h-[21.57%] rounded-lg sm:rounded-2xl bg-gradient-to-br from-[#004aad] to-[#cb6ce6] text-white px-3 py-1.5 sm:px-5 sm:py-2.5 flex flex-col justify-between overflow-hidden z-10 shadow-lg"
      >
        {/* 'my-auto' centers short text without clipping the top of longer messages */}
        <div className="flex flex-col h-full overflow-y-auto pr-1">
          <p className="my-auto text-[clamp(10px,1.35vw,16px)] leading-snug">
            {activeMessage ? activeMessage.text : ""}
          </p>
        </div>

        {/* Small slide counter in the bottom-right corner */}
        <span className="self-end text-[9px] sm:text-xs text-white/75 leading-none">
          {currentIndex + 1} / {messages.length}
        </span>
      </div>

      {/* Previous Dialogue Circle Arrow (z-10 so NotesDrawer covers it cleanly) */}
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous message"
        className="absolute top-[74.58%] -translate-y-1/2 left-[8.5%] sm:left-[10.00%] w-[4.2%] sm:w-[3.3%] aspect-square rounded-full border-2 border-black bg-gradient-to-br from-[#004aad] to-[#cb6ce6] text-white flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition z-10"
      >
        <svg
          className="w-1/2 h-1/2"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Next Dialogue Circle Arrow (z-10 so NotesDrawer covers it cleanly) */}
      <button
        type="button"
        onClick={onNext}
        aria-label="Next message"
        className="absolute top-[74.58%] -translate-y-1/2 left-[86.5%] sm:left-[85.36%] w-[4.2%] sm:w-[3.3%] aspect-square rounded-full border-2 border-black bg-gradient-to-br from-[#004aad] to-[#cb6ce6] text-white flex items-center justify-center cursor-pointer hover:scale-105 active:scale-95 transition z-10"
      >
        <svg
          className="w-1/2 h-1/2"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>

      {/* Bottom Prompt Input & Send Button */}
      <form
        onSubmit={handleFormSubmit}
        className="absolute top-[88.11%] left-[14.13%] w-[70.40%] h-[6.36%] flex items-center gap-1.5 sm:gap-2.5 z-10"
      >
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type your message here..."
          className="flex-1 min-w-0 h-full px-2.5 sm:px-4 rounded-md sm:rounded-[10px] bg-[#0c0d21] text-white placeholder-white/55 border-2 border-[#cb6ce6] text-[clamp(10px,1.2vw,15px)] focus:outline-none focus:ring-2 focus:ring-[#cb6ce6]/35"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="w-[10%] sm:w-[7.5%] h-full rounded-md sm:rounded-[10px] bg-gradient-to-br from-[#004aad] to-[#cb6ce6] border-2 border-black text-white flex items-center justify-center cursor-pointer hover:opacity-90 active:scale-95 transition"
        >
          <svg
            className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5"
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <polygon points="2,1 15,8 2,15" />
          </svg>
        </button>
      </form>
    </>
  );
}