"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { card, PageHeader } from "@/components/modules/dashboard/patient/PatientUI";

const initialConversations = [
  { id: 1, name: "Dr. Smith", role: "General Practitioner", unread: true, messages: [
    { id: 1, mine: false, text: "Hello, your blood results are back and look good overall.", time: "09:10 AM" },
    { id: 2, mine: true, text: "Thank you, doctor. Should I change anything in my medication?", time: "09:25 AM" },
    { id: 3, mine: false, text: "No changes for now. We can go over everything in your next appointment.", time: "09:40 AM" },
  ] },
  { id: 2, name: "Reception", role: "Front desk", unread: true, messages: [
    { id: 1, mine: false, text: "Your appointment on 8 Dec at 10:00 AM is confirmed.", time: "Yesterday" },
  ] },
  { id: 3, name: "Nurse Emily Davis", role: "Nurse", unread: false, messages: [
    { id: 1, mine: false, text: "Please fast for 8 hours before your blood test.", time: "2 days ago" },
    { id: 2, mine: true, text: "Understood, thank you.", time: "2 days ago" },
  ] },
];

export default function PatientMessages() {
  const [conversations, setConversations] = useState(initialConversations);
  const [activeId, setActiveId] = useState(initialConversations[0].id);
  const [draft, setDraft] = useState("");

  const active = conversations.find((c) => c.id === activeId);

  const selectConversation = (id) => {
    setActiveId(id);
    setConversations((prev) => prev.map((c) => (c.id === id ? { ...c, unread: false } : c)));
  };

  const send = (e) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? { ...c, messages: [...c.messages, { id: Date.now(), mine: true, text, time }] }
          : c
      )
    );
    setDraft("");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Messages" subtitle="Secure messaging with your care team" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Conversation list */}
        <section className={`${card} space-y-2 p-3 lg:col-span-1`}>
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => selectConversation(c.id)}
              className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors ${
                c.id === activeId
                  ? "border-[var(--brandColor)] bg-[var(--brandColorLight)]"
                  : "border-[var(--borderLight)] hover:bg-[var(--bgGray)]"
              }`}
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[var(--brandColor)] text-sm font-semibold text-white">
                {c.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-[var(--textDark)]">{c.name}</p>
                <p className="truncate text-xs text-[var(--textLight)]">
                  {c.messages[c.messages.length - 1].text}
                </p>
              </div>
              {c.unread && c.id !== activeId && (
                <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--brandRed)]" aria-label="Unread" />
              )}
            </button>
          ))}
        </section>

        {/* Chat window */}
        <section className={`${card} flex flex-col lg:col-span-2`}>
          <div className="border-b border-[var(--borderLight)] p-4">
            <p className="font-semibold text-[var(--textDark)]">{active.name}</p>
            <p className="text-xs text-[var(--textLight)]">{active.role}</p>
          </div>

          <div className="h-[380px] space-y-3 overflow-y-auto p-4">
            {active.messages.map((m) => (
              <div key={m.id} className={`flex ${m.mine ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                    m.mine
                      ? "bg-[var(--brandColor)] text-white"
                      : "border border-[var(--borderLight)] bg-[var(--bgLight)] text-[var(--textDark)]"
                  }`}
                >
                  <p>{m.text}</p>
                  <p className={`mt-1 text-xs ${m.mine ? "text-white/80" : "text-[var(--textLight)]"}`}>{m.time}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={send} className="flex gap-2 border-t border-[var(--borderLight)] p-4">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a message…"
              className="flex-1 rounded-lg border border-[var(--borderLight)] px-3 py-2 text-sm outline-none focus:border-[var(--brandColor)]"
            />
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg bg-[var(--brandColor)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--brandColorDark)]"
            >
              <Send size={16} /> Send
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}