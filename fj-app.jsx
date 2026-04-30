// Fantasy Journal — App router (mobile-first, fully usable)

function App() {
  const [page, setPage] = useState("home");
  const [year, setYear] = useState(TODAY.y);
  const [month, setMonth] = useState(TODAY.m);
  const [day, setDay] = useState(TODAY.d);
  const [openEntry, setOpenEntry] = useState(null);

  const setDate = (y, m, d) => { setYear(y); setMonth(m); setDay(d); };
  const navigate = (id) => { setOpenEntry(null); setPage(id); };

  let content;
  if (openEntry) {
    content = <EntryPage entryKey={openEntry} onBack={() => setOpenEntry(null)} />;
  } else if (page === "home") {
    content = <HomePage year={year} month={month} day={day} setDate={setDate} onNav={navigate} onOpenEntry={setOpenEntry} />;
  } else if (page === "calendar") {
    content = <CalendarPage year={year} month={month} day={day} setDate={setDate} onNav={navigate} />;
  } else if (page === "spells") {
    content = <SpellsPage onNav={navigate} onCast={() => navigate("write")} />;
  } else if (page === "milestones") {
    content = <MilestonesPage onNav={navigate} />;
  } else if (page === "write") {
    content = <WritePage year={year} month={month} day={day} onNav={navigate} onSave={() => navigate("home")} />;
  }

  return (
    <PhoneShell>
      <div style={{
        width: "100%", height: "100%",
        display: "flex", flexDirection: "column",
        background: `radial-gradient(ellipse at top, ${P.plum} 0%, ${P.bgDeep} 60%)`,
        color: P.ink, fontFamily: F.ui,
        position: "relative",
      }}>
        {/* ambient stars */}
        <svg style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.5 }} width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
          <Stars w={400} h={900} count={40} seed={31} twinkle />
        </svg>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", height: "100%" }}>
          <StatusBar />
          {content}
          {!openEntry && page !== "write" && <BottomNav active={page} onNav={navigate} />}
        </div>
      </div>
    </PhoneShell>
  );
}

ReactDOM.createRoot(document.getElementById("root") || (() => {
  const r = document.createElement("div"); r.id = "root"; document.body.appendChild(r); return r;
})()).render(<App />);
