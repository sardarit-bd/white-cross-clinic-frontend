"use client";

import { useState } from "react";

const initialThreads = [
  {
    id: 1,
    name: "Dr Smith",
    messages: [
      { id: 1, mine: false, text: "Please keep John Carter on hourly observations." },
      { id: 2, mine: true, text: "Understood, I will update the care plan." },
    ],
  },
  {
    id: 2,
    name: "Reception",
    messages: [{ id: 1, mine: false, text: "Sarah Khan's family is asking about visiting hours." }],
  },
  {
    id: 3,
    name: "Ward Team",
    messages: [{ id: 1, mine: false, text: "Handover meeting at 2:00 PM in the staff room." }],
  },
];

export default function NurseMessages() {
  const [threads, setThreads] = useState(initialThreads);
  const [activeId, setActiveId] = useState(1);
  const [text, setText] = useState("");

  const active = threads.find((t) => t.id === activeId);

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setThreads(
      threads.map((t) =>
        t.id === activeId
          ? { ...t, messages: [...t.messages, { id: Date.now(), mine: true, text: text.trim() }] }
          : t
      )
    );
    setText("");
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[var(--textDark)] mb-2">Messages</h1>
        <p className="text-[var(--textLight)]">Secure staff messaging and escalations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-3 rounded-xl shadow-[var(--shadowCard)] space-y-2 h-fit">
          {threads.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveId(t.id)}
              className={`w-full text-left rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                t.id === activeId
                  ? "bg-[var(--brandColor)] text-white"
                  : "hover:bg-[var(--brandColorLight)] text-[var(--textDark)]"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        <div className="md:col-span-2 bg-white p-5 rounded-xl shadow-[var(--shadowCard)] flex flex-col min-h-[420px]">
          <h2 className="font-semibold mb-4 text-[var(--textDark)]">{active?.name}</h2>
          <div className="flex-1 space-y-3 overflow-y-auto">
            {active?.messages.map((m) => (
              <div key={m.id} className={`flex ${m.mine ? "justify-end" : "justify-start"}`}>
                <p
                  className={`max-w-[80%] px-4 py-2 rounded-xl text-sm ${
                    m.mine ? "bg-[var(--brandColor)] text-white" : "bg-[var(--bgGray)] text-[var(--textDark)]"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}
          </div>
          <form onSubmit={handleSend} className="flex gap-3 mt-4">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type a message"
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-[var(--brandColor)] focus:border-transparent transition-all"
            />
            <button
              type="submit"
              className="rounded-xl px-6 py-3 text-sm font-medium bg-[var(--brandColor)] text-white hover:bg-[var(--brandColorDark)] transition-colors"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}