// Fantasy Journal — page components

// ---------- HOME / TODAY ----------
function HomePage({ year, month, day, setDate, onNav, onOpenEntry }) {
  const key = dateKey(year, month, day);
  const entry = ENTRIES[key];
  const dn = dayName(year, month, day);
  const isToday = year === TODAY.y && month === TODAY.m && day === TODAY.d;

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
      <TopBar
        kicker={dn}
        title={`${MONTH_NAMES[month]} ${day}`}
        left={<IconBtn>⌕</IconBtn>}
        right={isToday
          ? <IconBtn>⋯</IconBtn>
          : <TodayBtn onClick={() => setDate(TODAY.y, TODAY.m, TODAY.d)} />
        }
      />
      <div style={{ padding: "8px 0 16px" }}>
        <DateStrip year={year} month={month} day={day} onPick={setDate} />
      </div>

      {entry ? (
        <div style={{ padding: "0 16px 24px" }}>
          {/* Hero card */}
          <div onClick={() => onOpenEntry(key)} style={{
            position: "relative", borderRadius: 22, overflow: "hidden",
            border: `1px solid ${P.violet}`, cursor: "pointer",
            boxShadow: `0 16px 48px ${P.bgDeep}`,
            height: 380,
          }}>
            <Scene name={entry.scene} w={400} h={380} />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 40%, ${P.bgDeep}f0 100%)` }} />
            <div style={{ position: "absolute", top: 16, left: 16, right: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {entry.tags.map(t => <Tag key={t}>{t}</Tag>)}
              </div>
              <div style={{
                padding: "6px 12px", borderRadius: 999,
                background: P.bgDeep + "cc", backdropFilter: "blur(8px)",
                border: `1px solid ${P.violet}`,
                display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: P.ink,
              }}>
                <span style={{ color: P.lilac }}>{entry.weather}</span>
                <span style={{ fontFamily: F.display, fontStyle: "italic" }}>{entry.mood}</span>
              </div>
            </div>
            <div style={{ position: "absolute", left: 18, right: 18, bottom: 18 }}>
              <div style={{
                fontFamily: F.display, fontStyle: "italic", fontSize: 30, fontWeight: 500,
                color: P.ink, lineHeight: 1.05, letterSpacing: -0.3,
                textShadow: `0 2px 16px ${P.bgDeep}`, marginBottom: 8,
              }}>{entry.title}</div>
              <div style={{ fontSize: 13, color: P.inkDim, lineHeight: 1.5, marginBottom: 12 }}>
                {entry.excerpt}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 11, color: P.inkFaint, letterSpacing: 0.5 }}>
                <span>{entry.time} · {entry.words} words</span>
                <span style={{ color: P.lilac }}>Read entry ›</span>
              </div>
            </div>
          </div>

          {/* Streak card */}
          <div style={{
            marginTop: 16, padding: 16, borderRadius: 18,
            background: `linear-gradient(140deg, ${P.violet}, ${P.plum})`,
            border: `1px solid ${P.violet}`,
            display: "flex", alignItems: "center", gap: 14,
          }}>
            <div style={{
              width: 52, height: 52, borderRadius: "50%",
              background: `radial-gradient(circle at 35% 35%, ${P.moon}, ${P.lilac})`,
              boxShadow: `0 0 20px ${P.lilac}cc`,
              display: "flex", alignItems: "center", justifyContent: "center",
              color: P.bgDeep, fontWeight: 700, fontFamily: F.display, fontStyle: "italic", fontSize: 22,
            }}>14</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, letterSpacing: 1.4, color: P.lilac, fontWeight: 600 }}>STREAK</div>
              <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 22, color: P.ink, lineHeight: 1.1 }}>14 nights kept</div>
              <div style={{ height: 6, background: P.bgDeep, borderRadius: 999, marginTop: 6, overflow: "hidden" }}>
                <div style={{ width: "62%", height: "100%", background: `linear-gradient(90deg, ${P.lilac}, ${P.moon})`, boxShadow: `0 0 8px ${P.lilac}` }} />
              </div>
              <div style={{ fontSize: 11, color: P.inkDim, marginTop: 4 }}>620 / 1000 XP · Lvl 8 in 380 XP</div>
            </div>
          </div>

          {/* Quick spells */}
          <div style={{ marginTop: 20, marginBottom: 8 }}>
            <div style={{ fontSize: 11, letterSpacing: 1.6, color: P.lilac, fontWeight: 600, padding: "0 4px", marginBottom: 10 }}>✷ CAST A SPELL</div>
            <div style={{ display: "flex", gap: 10, overflowX: "auto", paddingBottom: 8 }}>
              {SPELLS.slice(0, 5).map(s => (
                <button key={s.id} onClick={() => onNav("spells")} style={{
                  flex: "0 0 auto", width: 100, padding: "16px 12px", borderRadius: 14,
                  background: P.plum, border: `1px solid ${P.violet}`,
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
                  cursor: "pointer", color: P.ink,
                }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: `radial-gradient(circle at 35% 35%, ${P.lilac}33, ${P.violet})`,
                    border: `1px solid ${P.lilac}55`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: P.lilac, fontSize: 18,
                  }}>{s.icon}</div>
                  <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 14 }}>{s.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Companion message */}
          <div style={{
            marginTop: 12, padding: 14, borderRadius: 16,
            background: P.plum, border: `1px solid ${P.violet}`,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <Companion size={48} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 15, color: P.ink, lineHeight: 1.3 }}>
                "Two more nights and the moon turns full…"
              </div>
              <div style={{ fontSize: 11, color: P.inkFaint, marginTop: 3, letterSpacing: 1, textTransform: "uppercase" }}>Ember · companion</div>
            </div>
          </div>
        </div>
      ) : (
        <EmptyDay onWrite={() => onNav("write")} />
      )}
    </div>
  );
}

const EmptyDay = ({ onWrite }) => (
  <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center", gap: 18 }}>
    <div style={{ width: 200, height: 200 }}><RoadScene w={200} h={200} /></div>
    <div>
      <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 26, color: P.ink, lineHeight: 1.2 }}>
        A blank page,<br />a whole evening
      </div>
      <div style={{ fontSize: 13, color: P.inkDim, marginTop: 8 }}>No entry yet for this day.</div>
    </div>
    <button onClick={onWrite} style={{
      padding: "12px 24px", borderRadius: 999,
      background: `linear-gradient(135deg, ${P.moon}, ${P.lilac})`,
      color: P.bgDeep, fontWeight: 600, fontSize: 13,
      border: "none", cursor: "pointer",
      boxShadow: `0 8px 24px ${P.lilac}66`,
    }}>✎ Begin writing</button>
  </div>
);

// ---------- CALENDAR ----------
function CalendarPage({ year, month, day, setDate, onNav }) {
  const [viewMonth, setViewMonth] = useState(month);
  const [viewYear, setViewYear] = useState(year);

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const offset = (firstDay + 6) % 7; // Monday start

  const cells = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const onThisMonth = viewMonth === TODAY.m && viewYear === TODAY.y;
  const goToToday = () => {
    setViewMonth(TODAY.m); setViewYear(TODAY.y);
    setDate(TODAY.y, TODAY.m, TODAY.d);
  };

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
      <TopBar
        kicker="Calendar"
        title={`${MONTH_NAMES[viewMonth]} ${viewYear}`}
        left={<IconBtn onClick={() => { if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear-1); } else setViewMonth(viewMonth-1); }}>‹</IconBtn>}
        right={onThisMonth
          ? <IconBtn onClick={() => { if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear+1); } else setViewMonth(viewMonth+1); }}>›</IconBtn>
          : <TodayBtn onClick={goToToday} />
        }
      />

      {/* stats strip */}
      <div style={{ padding: "0 16px 16px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        {[
          { label: "Entries", value: 11 },
          { label: "Streak", value: 14 },
          { label: "Words", value: "2.4k" },
        ].map(s => (
          <div key={s.label} style={{
            padding: "10px 12px", borderRadius: 12, background: P.plum,
            border: `1px solid ${P.violet}`, textAlign: "center",
          }}>
            <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 22, color: P.ink, lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: 11, letterSpacing: 1.2, color: P.inkFaint, marginTop: 3, textTransform: "uppercase" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Day labels */}
      <div style={{ padding: "0 16px", display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, marginBottom: 8 }}>
        {["M","T","W","T","F","S","S"].map((d, i) => (
          <div key={i} style={{ textAlign: "center", fontSize: 12, color: P.inkFaint, letterSpacing: 1, fontWeight: 600 }}>{d}</div>
        ))}
      </div>

      {/* Grid */}
      <div style={{ padding: "0 16px", display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>
        {cells.map((c, i) => {
          if (c === null) return <div key={i} />;
          const k = dateKey(viewYear, viewMonth, c);
          const entry = ENTRIES[k];
          const sel = c === day && viewMonth === month && viewYear === year;
          const isToday = c === TODAY.d && viewMonth === TODAY.m && viewYear === TODAY.y;
          return (
            <button key={i}
              onClick={() => { setDate(viewYear, viewMonth, c); onNav("home"); }}
              style={{
                aspectRatio: "1", borderRadius: 12, position: "relative",
                background: sel
                  ? `radial-gradient(circle at 35% 35%, ${P.moon}, ${P.lilac})`
                  : entry ? `${P.violet}88` : P.plumSoft,
                border: isToday && !sel ? `1px solid ${P.lilac}` : `1px solid ${P.violet}55`,
                color: sel ? P.bgDeep : P.ink,
                cursor: "pointer", padding: 6,
                display: "flex", flexDirection: "column", alignItems: "flex-start", justifyContent: "space-between",
                boxShadow: sel ? `0 0 16px ${P.lilac}88` : "none",
              }}>
              <span style={{
                fontFamily: sel ? F.display : F.ui, fontStyle: sel ? "italic" : "normal",
                fontSize: 13, fontWeight: sel ? 600 : 500,
              }}>{c}</span>
              {entry && !sel && (
                <div style={{ alignSelf: "center", display: "flex", gap: 2 }}>
                  <span style={{ width: 4, height: 4, borderRadius: "50%", background: P.lilac, boxShadow: `0 0 4px ${P.lilac}` }} />
                </div>
              )}
              {entry && sel && (
                <span style={{ alignSelf: "flex-end", fontSize: 12, color: P.bgDeep }}>{entry.weather}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Recent entries list */}
      <div style={{ marginTop: 24, padding: "0 16px 24px" }}>
        <div style={{ fontSize: 11, letterSpacing: 1.6, color: P.lilac, fontWeight: 600, marginBottom: 12 }}>RECENT ENTRIES</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {Object.entries(ENTRIES).slice(0, 5).map(([k, e]) => {
            const [yy, mm, dd] = k.split("-").map(Number);
            return (
              <button key={k} onClick={() => { setDate(yy, mm-1, dd); onNav("home"); }} style={{
                background: P.plum, border: `1px solid ${P.violet}`, borderRadius: 14,
                padding: 12, display: "flex", gap: 12, alignItems: "center",
                cursor: "pointer", color: P.ink, textAlign: "left",
              }}>
                <div style={{ width: 56, height: 56, borderRadius: 10, overflow: "hidden", flexShrink: 0, border: `1px solid ${P.violet}` }}>
                  <Scene name={e.scene} w={56} h={56} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: P.lilac, letterSpacing: 1, fontWeight: 600 }}>
                    {MONTH_NAMES[mm-1].slice(0,3).toUpperCase()} {dd}
                  </div>
                  <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 16, color: P.ink, lineHeight: 1.2, marginTop: 2 }}>
                    {e.title}
                  </div>
                  <div style={{ fontSize: 11, color: P.inkDim, marginTop: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{e.excerpt}</div>
                </div>
                <span style={{ color: P.inkFaint, fontSize: 16 }}>›</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { HomePage, CalendarPage });
