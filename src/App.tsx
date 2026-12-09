import { FormEvent, ReactNode, useMemo, useState } from "react";

type IconName =
  | "archive"
  | "back"
  | "camera"
  | "chat"
  | "check"
  | "dots"
  | "emoji"
  | "filter"
  | "group"
  | "logout"
  | "message"
  | "mic"
  | "notifications"
  | "paperclip"
  | "plus"
  | "phone"
  | "play"
  | "search"
  | "send"
  | "settings"
  | "star"
  | "status"
  | "user"
  | "video"
  | "x";

const paths: Record<IconName, ReactNode> = {
  archive: (
    <>
      <path d="M4 7h16v13H4z" />
      <path d="M3 3h18v4H3zM9 11h6" />
    </>
  ),
  back: <path d="m15 18-6-6 6-6" />,
  camera: (
    <>
      <path d="M14.5 5 13 3h-2L9.5 5H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="13" r="4" />
    </>
  ),
  chat: (
    <path d="M21 12a8 8 0 0 1-8 8 9 9 0 0 1-3.7-.8L4 21l1.7-5A8.8 8.8 0 0 1 4 12a8 8 0 0 1 8.5-8A8 8 0 0 1 21 12Z" />
  ),
  check: <path d="m4 12 4 4L18 6m-5 10 2 2 5-5" />,
  dots: (
    <>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </>
  ),
  emoji: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
    </>
  ),
  filter: <path d="M4 6h16M7 12h10m-7 6h4" />,
  group: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5M15 12H3" />
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    </>
  ),
  message: <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />,
  mic: (
    <>
      <rect x="9" y="2" width="6" height="13" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0M12 18v4" />
    </>
  ),
  notifications: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  paperclip: (
    <path d="m20.5 11.5-8.9 8.9a6 6 0 0 1-8.5-8.5L13.5 1.5a4 4 0 0 1 5.7 5.7L8.8 17.6a2 2 0 0 1-2.8-2.8l9.7-9.7" />
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
  ),
  play: <path d="m8 5 11 7-11 7Z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  send: <path d="m22 2-7 20-4-9-9-4Z M22 2 11 13" />,
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z" />
    </>
  ),
  star: <path d="m12 2 3 6.1 6.7 1-4.9 4.7 1.2 6.7-6-3.2-6 3.2 1.2-6.7-4.9-4.7 6.7-1Z" />,
  status: (
    <>
      <path d="M21 12a9 9 0 0 1-9 9M3 12a9 9 0 0 1 9-9M5.6 5.6A9 9 0 0 1 8 4.1M18.4 18.4a9 9 0 0 1-2.4 1.5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  video: (
    <>
      <rect x="2" y="5" width="15" height="14" rx="2" />
      <path d="m17 10 5-3v10l-5-3z" />
    </>
  ),
  x: <path d="M18 6 6 18M6 6l12 12" />,
};

function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: IconName;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const chats = [
  {
    id: 1,
    name: "Maya ",
    initials: "MT",
    message: "That sounds perfect! See you then",
    time: "10:42",
    unread: 2,
    color: "from-rose-200 to-orange-200",
    online: true,
  },
  {
    id: 2,
    name: "Design Crew",
    initials: "DC",
    message: "Leo: Shared a photo",
    time: "9:18",
    unread: 4,
    color: "from-violet-200 to-indigo-200",
    group: true,
  },
  {
    id: 3,
    name: "Peter Parker",
    initials: "EP",
    message: "You: Let me check and get back to you",
    time: "Yesterday",
    color: "from-sky-200 to-cyan-100",
  },
  {
    id: 4,
    name: "Weekend Plans",
    initials: "WP",
    message: "Nina: Who’s bringing snacks?",
    time: "Yesterday",
    color: "from-amber-200 to-lime-100",
    group: true,
  },
  {
    id: 5,
    name: "Mom",
    initials: "M",
    message: "Call me when you’re free",
    time: "Friday",
    color: "from-fuchsia-200 to-pink-100",
  },
  {
    id: 6,
    name: "Noah ",
    initials: "NW",
    message: "Thanks again!",
    time: "Friday",
    color: "from-emerald-200 to-teal-100",
  },
  {
    id: 7,
    name: "Studio Updates",
    initials: "SU",
    message: "Ava: The files are ready",
    time: "Thursday",
    color: "from-blue-200 to-violet-100",
    group: true,
  },
];

type Message = { id: number; text: string; mine: boolean; time: string; reaction?: string };

const initialMessages: Message[] = [
  { id: 1, text: "Hey! How’s your morning going?", mine: false, time: "10:31" },
  { id: 2, text: "Pretty good! Just finished my first coffee ☕", mine: true, time: "10:33" },
  { id: 3, text: "Nice. Are we still on for lunch today?", mine: false, time: "10:36" },
  {
    id: 4,
    text: "Definitely. I found a little place near the studio that looks great.",
    mine: true,
    time: "10:38",
  },
  { id: 5, text: "Perfect! Send me the location?", mine: false, time: "10:40" },
  { id: 6, text: "Sure thing. How about 12:30?", mine: true, time: "10:41" },
  { id: 7, text: "That sounds perfect! See you then", mine: false, time: "10:42" },
];

function Avatar({ chat, small = false }: { chat: (typeof chats)[number]; small?: boolean }) {
  return (
    <div className={`relative shrink-0 ${small ? "h-10 w-10" : "h-12 w-12"}`}>
      <div
        className={`grid h-full w-full place-items-center rounded-full bg-gradient-to-br ${chat.color} text-[13px] font-semibold text-slate-700 shadow-inner ring-2 ring-white/80`}
      >
        {chat.initials}
      </div>
      {chat.online && (
        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-[#25c97b]" />
      )}
    </div>
  );
}

function IconButton({
  label,
  children,
  active = false,
  onClick,
}: {
  label: string;
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`grid h-10 w-10 place-items-center rounded-xl transition ${active ? "bg-white/18 text-white shadow-sm" : "text-white/70 hover:bg-white/10 hover:text-white"}`}
    >
      {children}
    </button>
  );
}

export default function App() {
  const [activeId, setActiveId] = useState(1);
  const [activeTab, setActiveTab] = useState<"chats" | "updates" | "status" | "calls" | "profile">(
    "chats",
  );
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState(initialMessages);
  const [mobileChat, setMobileChat] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [attachOpen, setAttachOpen] = useState(false);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [newChatOpen, setNewChatOpen] = useState(false);
  const [callMode, setCallMode] = useState<"voice" | "video" | null>(null);
  const [statusOpen, setStatusOpen] = useState<number | null>(null);
  const [recording, setRecording] = useState(false);
  const [toast, setToast] = useState("");

  const activeChat = chats.find((chat) => chat.id === activeId) ?? chats[0];
  const filteredChats = useMemo(
    () =>
      chats.filter((chat) =>
        `${chat.name} ${chat.message}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  const stories = [
    {
      name: "Maya ",
      initials: "MT",
      time: "8 minutes ago",
      color: "from-rose-200 to-orange-200",
      bg: "from-[#d77162] to-[#7f3f69]",
    },
    {
      name: "Noah ",
      initials: "NW",
      time: "34 minutes ago",
      color: "from-emerald-200 to-teal-100",
      bg: "from-[#156b61] to-[#63a17b]",
    },
    {
      name: "Peter Parker",
      initials: "EP",
      time: "Today, 8:42",
      color: "from-sky-200 to-cyan-100",
      bg: "from-[#4a6d9c] to-[#9bb6c8]",
    },
    {
      name: "Mom",
      initials: "M",
      time: "Yesterday, 21:16",
      color: "from-fuchsia-200 to-pink-100",
      bg: "from-[#ac6c83] to-[#e0ac82]",
    },
  ];
  const callHistory = [
    { chat: chats[0], time: "Today, 11:24", type: "video", missed: false },
    { chat: chats[2], time: "Yesterday, 18:08", type: "voice", missed: true },
    { chat: chats[4], time: "Friday, 20:42", type: "video", missed: false },
    { chat: chats[5], time: "Thursday, 09:12", type: "voice", missed: false },
  ];

  function selectChat(id: number) {
    setActiveId(id);
    setActiveTab("chats");
    setMobileChat(true);
  }

  function navigate(tab: typeof activeTab) {
    setActiveTab(tab);
    setMobileChat(false);
    setQuery("");
  }

  function sendMessage(event: FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMessages((current) => [
      ...current,
      {
        id: Date.now(),
        text,
        mine: true,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setDraft("");
  }

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2400);
  }

  const tabInfo = {
    chats: { eyebrow: "Messages", title: "Chats" },
    updates: { eyebrow: "Discover", title: "Updates" },
    status: { eyebrow: "Moments", title: "Status" },
    calls: { eyebrow: "Connect", title: "Calls" },
    profile: { eyebrow: "Your space", title: "Profile" },
  }[activeTab];

  const mobileTabs: { id: typeof activeTab; label: string; icon: IconName }[] = [
    { id: "chats", label: "Chats", icon: "chat" },
    { id: "updates", label: "Updates", icon: "message" },
    { id: "status", label: "Status", icon: "status" },
    { id: "calls", label: "Calls", icon: "phone" },
    { id: "profile", label: "Profile", icon: "user" },
  ];

  return (
    <main className="app-shell">
      <section className="messenger">
        <aside className="nav-rail">
          <button onClick={() => navigate("chats")} className="brand-mark" aria-label="Loop home">
            <Icon name="message" size={21} />
          </button>
          <nav className="mt-8 flex flex-col gap-2" aria-label="Main navigation">
            <IconButton
              label="Chats"
              active={activeTab === "chats"}
              onClick={() => navigate("chats")}
            >
              <Icon name="chat" />
            </IconButton>
            <IconButton
              label="Updates"
              active={activeTab === "updates"}
              onClick={() => navigate("updates")}
            >
              <Icon name="message" />
            </IconButton>
            <IconButton
              label="Status"
              active={activeTab === "status"}
              onClick={() => navigate("status")}
            >
              <Icon name="status" />
            </IconButton>
            <IconButton
              label="Calls"
              active={activeTab === "calls"}
              onClick={() => navigate("calls")}
            >
              <Icon name="phone" />
            </IconButton>
          </nav>
          <div className="mt-auto flex flex-col items-center gap-2">
            <IconButton
              label="Settings"
              active={activeTab === "profile"}
              onClick={() => navigate("profile")}
            >
              <Icon name="settings" />
            </IconButton>
            <button
              onClick={() => navigate("profile")}
              className="mt-2 grid h-9 w-9 place-items-center rounded-full bg-[#d8f4e5] text-xs font-bold text-[#096342] ring-2 ring-white/30"
            >
              AM
            </button>
          </div>
        </aside>

        <aside className={`chat-list ${mobileChat ? "mobile-hidden" : ""}`}>
          <header className="px-5 pb-3 pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-[#13a568]">
                  {tabInfo.eyebrow}
                </p>
                <h1 className="mt-1 text-[27px] font-bold tracking-[-.04em] text-[#17211d]">
                  {tabInfo.title}
                </h1>
              </div>
              {activeTab === "chats" && (
                <button
                  onClick={() => setNewChatOpen(true)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-[#e6f8ef] text-[#0a7e50] transition hover:bg-[#d5f3e5]"
                  aria-label="New chat"
                >
                  <Icon name="message" size={19} />
                </button>
              )}
              {activeTab === "status" && (
                <button
                  onClick={() => showToast("Status creator opened")}
                  className="grid h-10 w-10 place-items-center rounded-full bg-[#e6f8ef] text-[#0a7e50]"
                  aria-label="Add status"
                >
                  <Icon name="plus" size={19} />
                </button>
              )}
            </div>
            {activeTab === "chats" && (
              <div className="mt-5 flex items-center gap-2">
                <label className="flex h-11 flex-1 items-center gap-3 rounded-xl bg-[#f1f4f2] px-3 text-[#6d7772] ring-1 ring-transparent focus-within:bg-white focus-within:ring-[#b8e8d1]">
                  <Icon name="search" size={18} />
                  <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className="min-w-0 flex-1 bg-transparent text-sm text-[#26332d] outline-none placeholder:text-[#8b948f]"
                    placeholder="Search or start a new chat"
                  />
                </label>
                <button
                  onClick={() => showToast("Showing unread conversations")}
                  className="grid h-11 w-11 place-items-center rounded-xl text-[#6d7772] transition hover:bg-[#eff3f1]"
                  aria-label="Filter chats"
                >
                  <Icon name="filter" size={19} />
                </button>
              </div>
            )}
          </header>

          {activeTab === "chats" && (
            <>
              <button
                onClick={() => showToast("Archived conversations")}
                className="mx-3 flex w-[calc(100%-1.5rem)] items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-[#f4f7f5]"
              >
                <div className="grid h-10 w-10 place-items-center rounded-full bg-[#daf5e7] text-[#07834f]">
                  <Icon name="archive" size={18} />
                </div>
                <span className="text-sm font-semibold text-[#24302b]">Archived</span>
                <span className="ml-auto text-xs font-semibold text-[#12a465]">3</span>
              </button>
              <div className="chat-scroll px-3 pb-4">
                {filteredChats.length ? (
                  filteredChats.map((chat) => (
                    <button
                      key={chat.id}
                      onClick={() => selectChat(chat.id)}
                      className={`group flex w-full items-center gap-3 rounded-2xl px-3 py-3.5 text-left transition ${activeId === chat.id ? "bg-[#eaf8f1]" : "hover:bg-[#f5f7f6]"}`}
                    >
                      <Avatar chat={chat} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h2 className="truncate text-[14px] font-semibold text-[#202b26]">
                            {chat.name}
                          </h2>
                          <time
                            className={`shrink-0 text-[10px] ${chat.unread ? "font-semibold text-[#10a365]" : "text-[#8c9691]"}`}
                          >
                            {chat.time}
                          </time>
                        </div>
                        <div className="mt-1 flex items-center gap-1.5">
                          {chat.message.startsWith("You:") && (
                            <Icon name="check" size={14} className="text-[#38a6df]" />
                          )}
                          <p className="truncate text-xs leading-5 text-[#75807a]">
                            {chat.message}
                          </p>
                          {chat.unread && (
                            <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-[#20bd74] px-1 text-[10px] font-bold text-white">
                              {chat.unread}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-16 text-center text-sm text-[#8a938e]">
                    No conversations found
                  </div>
                )}
              </div>
            </>
          )}

          {(activeTab === "updates" || activeTab === "status") && (
            <div className="chat-scroll px-4 pb-4">
              <button
                onClick={() => showToast("Ready to share a new moment")}
                className="mb-5 flex w-full items-center gap-3 rounded-2xl bg-[#edf9f3] p-3 text-left"
              >
                <div className="relative grid h-12 w-12 place-items-center rounded-full bg-[#d8f4e5] text-xs font-bold text-[#08754c]">
                  AM
                  <span className="absolute -bottom-0.5 -right-0.5 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-[#13aa68] text-white">
                    <Icon name="plus" size={11} />
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold">My status</p>
                  <p className="mt-1 text-xs text-[#7c8781]">Tap to add an update</p>
                </div>
              </button>
              <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#8b948f]">
                Recent updates
              </p>
              {stories.map((story, index) => (
                <button
                  key={story.name}
                  onClick={() => setStatusOpen(index)}
                  className="flex w-full items-center gap-3 rounded-2xl px-2 py-3 text-left hover:bg-[#f5f7f6]"
                >
                  <div className="story-ring">
                    <div
                      className={`grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br ${story.color} text-xs font-semibold`}
                    >
                      {story.initials}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{story.name}</p>
                    <p className="mt-1 text-xs text-[#7d8782]">{story.time}</p>
                  </div>
                </button>
              ))}
              {activeTab === "updates" && (
                <>
                  <p className="mb-2 mt-6 px-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#8b948f]">
                    Channels
                  </p>
                  {["Product Design Daily", "City Weekender", "Good News Club"].map(
                    (channel, index) => (
                      <button
                        key={channel}
                        onClick={() => showToast(`Opened ${channel}`)}
                        className="flex w-full items-center gap-3 rounded-2xl px-2 py-3 text-left hover:bg-[#f5f7f6]"
                      >
                        <div
                          className={`grid h-11 w-11 place-items-center rounded-xl ${["bg-violet-100 text-violet-700", "bg-orange-100 text-orange-700", "bg-sky-100 text-sky-700"][index]} text-xs font-bold`}
                        >
                          {channel
                            .split(" ")
                            .map((w) => w[0])
                            .join("")
                            .slice(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold">{channel}</p>
                          <p className="mt-1 truncate text-xs text-[#7d8782]">
                            New stories available
                          </p>
                        </div>
                      </button>
                    ),
                  )}
                </>
              )}
            </div>
          )}

          {activeTab === "calls" && (
            <div className="chat-scroll px-4 pb-4">
              <button
                onClick={() => setNewChatOpen(true)}
                className="mb-4 flex w-full items-center gap-3 rounded-2xl bg-[#edf9f3] p-3 text-left"
              >
                <div className="grid h-11 w-11 place-items-center rounded-full bg-[#16a968] text-white">
                  <Icon name="plus" size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Create call link</p>
                  <p className="mt-1 text-xs text-[#7c8781]">Share a link for your call</p>
                </div>
              </button>
              <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#8b948f]">
                Recent
              </p>
              {callHistory.map((call) => (
                <button
                  key={call.chat.id}
                  onClick={() => {
                    setActiveId(call.chat.id);
                    setCallMode(call.type as "voice" | "video");
                  }}
                  className="flex w-full items-center gap-3 rounded-2xl px-2 py-3 text-left hover:bg-[#f5f7f6]"
                >
                  <Avatar chat={call.chat} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{call.chat.name}</p>
                    <p
                      className={`mt-1 text-xs ${call.missed ? "text-red-500" : "text-[#7d8782]"}`}
                    >
                      {call.missed ? "Missed" : "Outgoing"} · {call.time}
                    </p>
                  </div>
                  <Icon
                    name={call.type === "video" ? "video" : "phone"}
                    size={18}
                    className="text-[#148a5a]"
                  />
                </button>
              ))}
            </div>
          )}

          {activeTab === "profile" && (
            <div className="chat-scroll px-5 pb-5">
              <div className="flex flex-col items-center py-5">
                <div className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-emerald-100 to-teal-200 text-xl font-bold text-[#126643] ring-4 ring-[#e6f8ef]">
                  AM
                </div>
                <h2 className="mt-4 text-lg font-bold">Alex Morgan</h2>
                <p className="mt-1 text-xs text-[#7b8580]">Available</p>
              </div>
              {[
                ["user", "Account", "Privacy, security, change number"],
                ["notifications", "Notifications", "Message and call sounds"],
                ["chat", "Chats", "Theme, wallpaper, history"],
                ["settings", "Storage & data", "Network usage, auto-download"],
                ["star", "Starred messages", "Your saved messages"],
              ].map(([icon, title, desc]) => (
                <button
                  key={title}
                  onClick={() => showToast(`${title} settings opened`)}
                  className="flex w-full items-center gap-3 rounded-xl px-2 py-3 text-left hover:bg-[#f4f7f5]"
                >
                  <Icon name={icon as IconName} size={19} className="text-[#138a59]" />
                  <div>
                    <p className="text-sm font-semibold">{title}</p>
                    <p className="mt-0.5 text-[11px] text-[#858e89]">{desc}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
            {mobileTabs.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`mobile-nav-item ${activeTab === item.id ? "mobile-nav-item-active" : ""}`}
                aria-current={activeTab === item.id ? "page" : undefined}
              >
                <span className="mobile-nav-icon">
                  <Icon name={item.icon} size={19} />
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {activeTab === "chats" ? (
          <section className={`conversation ${mobileChat ? "mobile-visible" : ""}`}>
            <header className="conversation-header">
              <button
                onClick={() => setMobileChat(false)}
                className="mobile-back mr-1 grid h-9 w-9 place-items-center rounded-full text-[#65706b] hover:bg-[#eef2f0]"
                aria-label="Back to chats"
              >
                <Icon name="back" />
              </button>
              <button
                onClick={() => setInfoOpen(true)}
                className="flex min-w-0 items-center text-left"
              >
                <Avatar chat={activeChat} small />
                <div className="ml-3 min-w-0">
                  <h2 className="truncate text-sm font-semibold text-[#1f2a25]">
                    {activeChat.name}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#0c9c60]">
                    {activeChat.online
                      ? "online"
                      : activeChat.group
                        ? "5 participants"
                        : "last seen recently"}
                  </p>
                </div>
              </button>
              <div className="ml-auto flex items-center gap-1 text-[#65706b]">
                <button
                  onClick={() => setCallMode("video")}
                  className="header-action"
                  aria-label="Video call"
                >
                  <Icon name="video" size={19} />
                </button>
                <button
                  onClick={() => setCallMode("voice")}
                  className="header-action"
                  aria-label="Voice call"
                >
                  <Icon name="phone" size={18} />
                </button>
                <span className="mx-1 h-5 w-px bg-[#dfe5e2]" />
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="header-action"
                  aria-label="Search messages"
                >
                  <Icon name="search" size={18} />
                </button>
                <button
                  onClick={() => setInfoOpen(true)}
                  className="header-action"
                  aria-label="Conversation info"
                >
                  <Icon name="dots" size={20} />
                </button>
              </div>
            </header>

            {searchOpen && (
              <div className="conversation-search">
                <Icon name="search" size={17} />
                <input autoFocus placeholder="Search in conversation" />
                <button onClick={() => setSearchOpen(false)}>
                  <Icon name="x" size={17} />
                </button>
              </div>
            )}

            <div className="message-area">
              <div className="mx-auto flex min-h-full w-full max-w-[760px] flex-col justify-end px-5 py-6 sm:px-10">
                <div className="mb-3 flex justify-center">
                  <span className="rounded-lg bg-[#fff8dc]/90 px-3 py-1.5 text-[10px] text-[#6f776f] shadow-sm">
                    Messages are private and secured on your devices
                  </span>
                </div>
                <div className="mb-6 flex justify-center">
                  <span className="rounded-lg bg-white/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#7c8681] shadow-sm ring-1 ring-black/[.03]">
                    Today
                  </span>
                </div>
                <div className="space-y-2.5" aria-live="polite">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`message-row flex ${message.mine ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`message-bubble ${message.mine ? "message-mine" : "message-theirs"}`}
                      >
                        <div className="message-actions">
                          {["❤️", "👍", "😂"].map((emoji) => (
                            <button
                              key={emoji}
                              onClick={() =>
                                setMessages((current) =>
                                  current.map((item) =>
                                    item.id === message.id ? { ...item, reaction: emoji } : item,
                                  ),
                                )
                              }
                            >
                              {emoji}
                            </button>
                          ))}
                        </div>
                        <p>{message.text}</p>
                        <span className="message-time">
                          {message.time}
                          {message.mine && (
                            <Icon name="check" size={13} className="ml-1 text-[#2e9ed1]" />
                          )}
                        </span>
                        {message.reaction && (
                          <span className="message-reaction">{message.reaction}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <form onSubmit={sendMessage} className="composer">
              {emojiOpen && (
                <div className="emoji-picker">
                  {["😀", "😂", "🥰", "😎", "🤩", "😭", "👍", "❤️", "🎉", "🔥", "✨", "🙏"].map(
                    (emoji) => (
                      <button
                        type="button"
                        key={emoji}
                        onClick={() => {
                          setDraft((value) => value + emoji);
                          setEmojiOpen(false);
                        }}
                      >
                        {emoji}
                      </button>
                    ),
                  )}
                </div>
              )}
              {attachOpen && (
                <div className="attachment-menu">
                  {[
                    ["camera", "Photo & video", "bg-violet-500"],
                    ["paperclip", "Document", "bg-blue-500"],
                    ["user", "Contact", "bg-emerald-500"],
                    ["status", "Location", "bg-orange-500"],
                  ].map(([icon, label, color]) => (
                    <button
                      type="button"
                      key={label}
                      onClick={() => {
                        showToast(`${label} selected`);
                        setAttachOpen(false);
                      }}
                    >
                      <span className={color}>
                        <Icon name={icon as IconName} size={18} />
                      </span>
                      {label}
                    </button>
                  ))}
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  setEmojiOpen(!emojiOpen);
                  setAttachOpen(false);
                }}
                className="composer-button"
                aria-label="Emoji"
              >
                <Icon name="emoji" size={21} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setAttachOpen(!attachOpen);
                  setEmojiOpen(false);
                }}
                className="composer-button hidden sm:grid"
                aria-label="Attach file"
              >
                <Icon name="paperclip" size={20} />
              </button>
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="min-w-0 flex-1 bg-transparent px-2 text-sm text-[#26332d] outline-none placeholder:text-[#909993]"
                placeholder="Type a message"
                aria-label="Message"
              />
              {recording && <span className="text-xs font-semibold text-red-500">● 0:08</span>}
              <button
                type="button"
                onClick={() => showToast("Camera opened")}
                className="composer-button hidden sm:grid"
                aria-label="Camera"
              >
                <Icon name="camera" size={20} />
              </button>
              <button
                onClick={() => !draft.trim() && setRecording(!recording)}
                type={draft.trim() ? "submit" : "button"}
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition ${draft.trim() || recording ? "bg-[#12a866] text-white shadow-md shadow-emerald-200 hover:bg-[#0d985c]" : "text-[#68736d] hover:bg-[#edf1ef]"}`}
                aria-label={draft.trim() ? "Send message" : "Record voice message"}
              >
                <Icon name={draft.trim() ? "send" : "mic"} size={20} />
              </button>
            </form>
          </section>
        ) : (
          <section className="feature-panel">
            <div className="feature-hero">
              <div className="feature-symbol">
                <Icon
                  name={
                    activeTab === "calls" ? "phone" : activeTab === "profile" ? "user" : "status"
                  }
                  size={30}
                />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-[.2em] text-[#159a61]">Loop</p>
              <h2>
                {activeTab === "calls"
                  ? "Closer, wherever you are."
                  : activeTab === "profile"
                    ? "Make Loop yours."
                    : "Share what’s happening."}
              </h2>
              <p>
                {activeTab === "calls"
                  ? "Start private voice and video calls with your favorite people."
                  : activeTab === "profile"
                    ? "Control your privacy, notifications, appearance, and data preferences."
                    : "Catch up through quick moments and the channels you care about."}
              </p>
              <button
                onClick={() =>
                  activeTab === "calls"
                    ? setCallMode("video")
                    : activeTab === "profile"
                      ? showToast("Profile editor opened")
                      : setStatusOpen(0)
                }
              >
                {activeTab === "calls"
                  ? "Start a call"
                  : activeTab === "profile"
                    ? "Edit profile"
                    : "View updates"}
              </button>
            </div>
          </section>
        )}
      </section>

      {infoOpen && (
        <div className="side-panel-backdrop" onClick={() => setInfoOpen(false)}>
          <aside className="info-panel" onClick={(event) => event.stopPropagation()}>
            <header>
              <h3>Contact info</h3>
              <button onClick={() => setInfoOpen(false)}>
                <Icon name="x" />
              </button>
            </header>
            <div className="flex flex-col items-center px-6 py-8">
              <Avatar chat={activeChat} />
              <h3 className="mt-4 text-lg font-bold">{activeChat.name}</h3>
              <p className="mt-1 text-xs text-[#75807a]">+1 (415) 555-0142</p>
            </div>
            <div className="mx-4 rounded-2xl bg-[#f5f8f6] p-4">
              <p className="text-xs text-[#75807a]">About</p>
              <p className="mt-2 text-sm">Creating, exploring, and staying curious.</p>
            </div>
            {[
              "Media, links and docs",
              "Starred messages",
              "Mute notifications",
              "Disappearing messages",
              "Chat wallpaper",
            ].map((item) => (
              <button key={item} onClick={() => showToast(item)} className="info-row">
                <span>{item}</span>
                <span>›</span>
              </button>
            ))}
            <button onClick={() => showToast("Contact blocked")} className="info-row text-red-500">
              Block {activeChat.name.split(" ")[0]}
            </button>
          </aside>
        </div>
      )}

      {newChatOpen && (
        <div className="modal-backdrop" onClick={() => setNewChatOpen(false)}>
          <div className="new-chat-modal" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#159a61]">New</p>
                <h3 className="mt-1 text-xl font-bold">Start a conversation</h3>
              </div>
              <button onClick={() => setNewChatOpen(false)} className="header-action">
                <Icon name="x" />
              </button>
            </div>
            <label className="mt-5 flex items-center gap-3 rounded-xl bg-[#f1f4f2] px-3 py-3 text-[#6d7772]">
              <Icon name="search" size={17} />
              <input
                className="w-full bg-transparent text-sm outline-none"
                placeholder="Search name or number"
              />
            </label>
            <button
              onClick={() => showToast("New group flow opened")}
              className="mt-4 flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-[#f4f7f5]"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#dff6e9] text-[#118655]">
                <Icon name="group" />
              </span>
              <span className="font-semibold">New group</span>
            </button>
            <div className="mt-2 max-h-64 overflow-y-auto">
              {chats.slice(0, 6).map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => {
                    selectChat(chat.id);
                    setNewChatOpen(false);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl p-3 text-left hover:bg-[#f4f7f5]"
                >
                  <Avatar chat={chat} small />
                  <div>
                    <p className="text-sm font-semibold">{chat.name}</p>
                    <p className="text-xs text-[#7c8781]">
                      {chat.online ? "online" : "Available on Loop"}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {callMode && (
        <div className="call-screen">
          <div className="call-glow" />
          <button
            onClick={() => setCallMode(null)}
            className="absolute right-6 top-6 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white"
          >
            <Icon name="x" />
          </button>
          <div className="relative flex flex-col items-center">
            <div className="scale-150">
              <Avatar chat={activeChat} />
            </div>
            <h2 className="mt-8 text-2xl font-bold text-white">{activeChat.name}</h2>
            <p className="mt-2 text-sm text-white/60">
              {callMode === "video" ? "Video" : "Voice"} call · Ringing…
            </p>
          </div>
          <div className="relative mt-20 flex gap-5">
            <button onClick={() => showToast("Microphone muted")} className="call-control">
              <Icon name="mic" />
            </button>
            <button
              onClick={() => setCallMode(null)}
              className="call-control bg-red-500 hover:bg-red-600"
            >
              <Icon name="phone" />
            </button>
            <button
              onClick={() =>
                showToast(callMode === "video" ? "Camera switched" : "Speaker enabled")
              }
              className="call-control"
            >
              <Icon name={callMode === "video" ? "camera" : "video"} />
            </button>
          </div>
        </div>
      )}

      {statusOpen !== null && (
        <div className={`status-viewer bg-gradient-to-br ${stories[statusOpen].bg}`}>
          <div className="status-progress">
            <span />
          </div>
          <header>
            <div
              className={`grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br ${stories[statusOpen].color} text-xs font-bold`}
            >
              {stories[statusOpen].initials}
            </div>
            <div>
              <p className="text-sm font-semibold">{stories[statusOpen].name}</p>
              <p className="text-[10px] text-white/60">{stories[statusOpen].time}</p>
            </div>
            <button onClick={() => setStatusOpen(null)}>
              <Icon name="x" />
            </button>
          </header>
          <div className="status-content">
            <p>
              Slow mornings, good coffee,
              <br />
              and a little sunlight.
            </p>
            <span>☕</span>
          </div>
          <div className="status-reply">
            <input placeholder="Reply privately…" />
            <button
              onClick={() => {
                setStatusOpen(null);
                showToast("Reply sent");
              }}
            >
              <Icon name="send" />
            </button>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </main>
  );
}
