// Fantasy Journal — Spells, Milestones, Write, Entry pages

// ---------- SPELLS ----------
function SpellsPage({ onNav, onCast }) {
  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
      <TopBar kicker="Grimoire" title="Spells" left={<IconBtn onClick={() => onNav("home")}>‹</IconBtn>} right={<IconBtn>⌕</IconBtn>} />
      <div style={{ padding: "0 16px 12px" }}>
        <div style={{
          padding: 16, borderRadius: 16, position: "relative", overflow: "hidden",
          background: `linear-gradient(140deg, ${P.violet}, ${P.plum})`,
          border: `1px solid ${P.violet}`,
        }}>
          <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: `radial-gradient(circle, ${P.lilac}33, transparent 70%)` }} />
          <div style={{ fontSize: 11, letterSpacing: 1.6, color: P.lilac, fontWeight: 600, position: "relative" }}>✷ TODAY'S PROMPT</div>
          <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 21, color: P.ink, marginTop: 6, lineHeight: 1.3, position: "relative" }}>
            What weight did you put down today, even for a moment?
          </div>
        </div>
      </div>
      <div style={{ padding: "8px 16px 24px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {SPELLS.map(s => {
          const accent = P[s.color] || P.lilac;
          return (
            <button key={s.id} onClick={() => onCast(s.id)} style={{
              background: P.plum, border: `1px solid ${P.violet}`,
              borderRadius: 18, padding: 16, cursor: "pointer", color: P.ink,
              display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8,
              textAlign: "left", position: "relative", overflow: "hidden", minHeight: 140,
            }}>
              <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: `radial-gradient(circle, ${accent}33, transparent 70%)` }} />
              <div style={{
                width: 44, height: 44, borderRadius: "50%",
                background: `radial-gradient(circle at 35% 35%, ${accent}55, ${P.violet})`,
                border: `1px solid ${accent}88`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: accent, fontSize: 20,
                boxShadow: `0 0 16px ${accent}55`,
              }}>{s.icon}</div>
              <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 22, color: P.ink, lineHeight: 1 }}>{s.name}</div>
              <div style={{ fontSize: 11, color: P.inkDim, lineHeight: 1.4 }}>{s.sub}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------- MILESTONES ----------
function MilestonesPage({ onNav }) {
  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
      <TopBar kicker="Your Path" title="Milestones" left={<IconBtn onClick={() => onNav("home")}>‹</IconBtn>} right={<IconBtn>⋯</IconBtn>} />

      {/* Hero — current level */}
      <div style={{ padding: "0 16px 16px" }}>
        <div style={{
          position: "relative", borderRadius: 22, overflow: "hidden",
          border: `1px solid ${P.violet}`, height: 220,
        }}>
          <RoadScene w={360} h={220} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 30%, ${P.bgDeep}ee 100%)` }} />
          <div style={{ position: "absolute", left: 18, right: 18, bottom: 16 }}>
            <div style={{ fontSize: 11, letterSpacing: 1.4, color: P.lilac, fontWeight: 600 }}>LEVEL 7</div>
            <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 28, color: P.ink, lineHeight: 1.1 }}>Storyteller</div>
            <div style={{ height: 6, background: P.bgDeep, borderRadius: 999, marginTop: 8, overflow: "hidden" }}>
              <div style={{ width: "62%", height: "100%", background: `linear-gradient(90deg, ${P.lilac}, ${P.moon})`, boxShadow: `0 0 8px ${P.lilac}` }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4, fontSize: 11, color: P.inkDim }}>
              <span style={{ color: P.lilac, fontWeight: 600 }}>620 XP</span>
              <span>380 to Lvl 8 · Wayfarer</span>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div style={{ padding: "8px 16px 24px" }}>
        <div style={{ fontSize: 11, letterSpacing: 1.6, color: P.lilac, fontWeight: 600, marginBottom: 12 }}>ACHIEVEMENTS</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {MILESTONES.map(m => {
            const pct = Math.min(100, (m.current / m.target) * 100);
            return (
              <div key={m.id} style={{
                background: m.done ? `linear-gradient(140deg, ${P.violet}, ${P.plum})` : P.plum,
                border: `1px solid ${m.done ? P.lilac : P.violet}`,
                borderRadius: 16, padding: 14,
                display: "flex", gap: 14, alignItems: "center",
                opacity: m.done ? 1 : 0.85,
              }}>
                <div style={{
                  width: 52, height: 52, borderRadius: "50%",
                  background: m.done
                    ? `radial-gradient(circle at 35% 35%, ${P.moon}, ${P.lilac})`
                    : `radial-gradient(circle at 35% 35%, ${P.violet}, ${P.plumSoft})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 20, color: m.done ? P.bgDeep : P.inkFaint,
                  boxShadow: m.done ? `0 0 16px ${P.lilac}88` : "none",
                  flexShrink: 0,
                  border: m.done ? "none" : `1px solid ${P.violet}`,
                }}>{m.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 18, color: P.ink, lineHeight: 1 }}>{m.name}</div>
                    <div style={{ fontSize: 11, color: m.done ? P.lilac : P.inkFaint, fontWeight: 600 }}>
                      {m.done ? "✓" : `${m.current}/${m.target}`}
                    </div>
                  </div>
                  <div style={{ fontSize: 11, color: P.inkDim, marginTop: 3, fontFamily: F.display, fontStyle: "italic" }}>{m.lore}</div>
                  {!m.done && (
                    <div style={{ height: 4, background: P.bgDeep, borderRadius: 999, marginTop: 8, overflow: "hidden" }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: P.lilac }} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ---------- WRITE ----------
function WritePage({ year, month, day, onNav, onSave }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [mood, setMood] = useState("Quiet");
  const [tags, setTags] = useState(["dreams"]);
  const [scene, setScene] = useState("mountain");
  const moods = [
    { name: "Bright", icon: "☀" }, { name: "Calm", icon: "◐" },
    { name: "Quiet", icon: "☾" }, { name: "Tender", icon: "✶" },
    { name: "Heavy", icon: "◌" }, { name: "Curious", icon: "✷" },
  ];
  const sceneOpts = ["mountain", "forest", "valley", "road"];

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
      <TopBar
        kicker={`${dayName(year, month, day)} · ${MONTH_NAMES[month]} ${day}`}
        title="New entry"
        left={<IconBtn onClick={() => onNav("home")}>✕</IconBtn>}
        right={<button onClick={onSave} style={{
          padding: "8px 14px", fontSize: 12, fontWeight: 600,
          background: `linear-gradient(135deg, ${P.moon}, ${P.lilac})`, color: P.bgDeep,
          border: "none", borderRadius: 12, cursor: "pointer",
          boxShadow: `0 4px 12px ${P.lilac}66`,
        }}>Save</button>}
      />

      <div style={{ padding: "0 16px 24px" }}>
        {/* Scene picker */}
        <div style={{
          height: 140, borderRadius: 16, overflow: "hidden",
          border: `1px solid ${P.violet}`, position: "relative", marginBottom: 12,
        }}>
          <Scene name={scene} w={360} h={140} />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 50%, ${P.bgDeep}aa)` }} />
          <div style={{ position: "absolute", bottom: 8, left: 8, right: 8, display: "flex", gap: 6, overflowX: "auto" }}>
            {sceneOpts.map(s => (
              <button key={s} onClick={() => setScene(s)} style={{
                padding: "5px 10px", fontSize: 10, borderRadius: 999,
                background: scene === s ? P.lilac : P.bgDeep + "cc",
                color: scene === s ? P.bgDeep : P.ink, fontWeight: 600,
                border: `1px solid ${scene === s ? P.lilac : P.violet}`,
                cursor: "pointer", textTransform: "capitalize", letterSpacing: 0.5,
                backdropFilter: "blur(8px)", flexShrink: 0,
              }}>{s}</button>
            ))}
          </div>
        </div>

        {/* Title */}
        <input value={title} onChange={e => setTitle(e.target.value)}
          placeholder="Give the night a name…"
          style={{
            width: "100%", padding: "14px 0", border: "none", outline: "none",
            background: "transparent", color: P.ink,
            fontFamily: F.display, fontStyle: "italic", fontSize: 26, fontWeight: 500,
            borderBottom: `1px solid ${P.violet}`, marginBottom: 16,
          }} />

        {/* Toolbar */}
        <div style={{ display: "flex", gap: 6, marginBottom: 12, flexWrap: "wrap" }}>
          {[
            { label: "B", style: { fontWeight: 700 } },
            { label: "I", style: { fontStyle: "italic", fontFamily: F.display } },
            { label: "U", style: { textDecoration: "underline" } },
            { label: "•" }, { label: "1." }, { label: "❝" },
            { label: "🖼", separator: true }, { label: "♪" }, { label: "✷" },
          ].map((t, i) => (
            <button key={i} style={{
              width: 36, height: 36, borderRadius: 10,
              background: P.plum, border: `1px solid ${P.violet}`,
              color: P.inkDim, cursor: "pointer", fontSize: 13,
              ...t.style,
            }}>{t.label}</button>
          ))}
        </div>

        {/* Body */}
        <textarea value={body} onChange={e => setBody(e.target.value)}
          placeholder="The wind smelled like cold iron…"
          style={{
            width: "100%", minHeight: 200, padding: 14, borderRadius: 14,
            background: P.plumSoft, border: `1px solid ${P.violet}`,
            color: P.ink, fontFamily: F.display, fontSize: 17, lineHeight: 1.6,
            outline: "none", resize: "vertical",
          }} />

        {/* Prompt assist */}
        <div style={{
          marginTop: 12, padding: 12, borderRadius: 14,
          background: P.plum, border: `1px dashed ${P.lilac}55`,
          display: "flex", alignItems: "center", gap: 10,
        }}>
          <div style={{ fontSize: 18, color: P.lilac }}>✷</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, letterSpacing: 1.4, color: P.lilac, fontWeight: 600 }}>PROMPT</div>
            <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 15, color: P.ink, lineHeight: 1.3 }}>
              What weight did you put down today, even for a moment?
            </div>
          </div>
        </div>

        {/* Mood */}
        <div style={{ marginTop: 18 }}>
          <div style={{ fontSize: 11, letterSpacing: 1.6, color: P.lilac, fontWeight: 600, marginBottom: 8 }}>MOOD</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {moods.map(m => (
              <button key={m.name} onClick={() => setMood(m.name)} style={{
                padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 500,
                background: mood === m.name ? `${P.lilac}33` : P.plum,
                border: `1px solid ${mood === m.name ? P.lilac : P.violet}`,
                color: mood === m.name ? P.lilac : P.inkDim,
                cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 5,
              }}><span>{m.icon}</span><span style={{ fontFamily: F.display, fontStyle: "italic" }}>{m.name}</span></button>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div style={{ marginTop: 18 }}>
          <div style={{ fontSize: 11, letterSpacing: 1.6, color: P.lilac, fontWeight: 600, marginBottom: 8 }}>TAGS</div>
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {TAGS.map(t => {
              const on = tags.includes(t.name);
              return (
                <button key={t.name} onClick={() => setTags(on ? tags.filter(x => x !== t.name) : [...tags, t.name])} style={{
                  padding: "5px 11px", borderRadius: 999, fontSize: 11, fontWeight: 500,
                  background: on ? `${P.lilac}22` : P.plum,
                  border: `1px solid ${on ? P.lilac : P.violet}`,
                  color: on ? P.lilac : P.inkDim, cursor: "pointer",
                }}><span style={{ color: on ? P.lilac : P.inkFaint }}>#</span>{t.name}</button>
              );
            })}
          </div>
        </div>

        {/* Attach */}
        <div style={{ marginTop: 18 }}>
          <div style={{ fontSize: 11, letterSpacing: 1.6, color: P.lilac, fontWeight: 600, marginBottom: 8 }}>ATTACHMENTS</div>
          <div style={{ display: "flex", gap: 8 }}>
            {[{ icon: "📷", label: "Photo" }, { icon: "♪", label: "Voice" }, { icon: "✎", label: "Sketch" }].map(a => (
              <button key={a.label} style={{
                flex: 1, padding: 14, borderRadius: 14,
                background: P.plumSoft, border: `1px dashed ${P.violet}`,
                color: P.inkDim, fontSize: 11, cursor: "pointer",
                display: "flex", flexDirection: "column", gap: 4, alignItems: "center",
              }}>
                <span style={{ fontSize: 18 }}>{a.icon}</span>
                <span>{a.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- ENTRY DETAIL ----------
function EntryPage({ entryKey, onBack }) {
  const e = ENTRIES[entryKey];
  if (!e) return null;
  const [yy, mm, dd] = entryKey.split("-").map(Number);

  return (
    <div style={{ flex: 1, overflow: "auto", display: "flex", flexDirection: "column" }}>
      {/* Hero */}
      <div style={{ position: "relative", height: 320, flexShrink: 0 }}>
        <Scene name={e.scene} w={400} h={320} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, ${P.bgDeep}88 0%, transparent 30%, ${P.bg} 100%)` }} />
        <div style={{ position: "absolute", top: 56, left: 16, right: 16, display: "flex", justifyContent: "space-between" }}>
          <IconBtn onClick={onBack}>‹</IconBtn>
          <div style={{ display: "flex", gap: 8 }}>
            <IconBtn>♡</IconBtn>
            <IconBtn>⋯</IconBtn>
          </div>
        </div>
        <div style={{ position: "absolute", left: 18, right: 18, bottom: 22 }}>
          <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
            {e.tags.map(t => <Tag key={t}>{t}</Tag>)}
            <span style={{
              fontSize: 10, padding: "4px 10px", borderRadius: 999,
              background: P.bgDeep + "cc", color: P.amber, border: `1px solid ${P.amber}44`,
              letterSpacing: 1, fontWeight: 600,
            }}>{e.weather} {e.mood}</span>
          </div>
          <div style={{
            fontFamily: F.display, fontStyle: "italic", fontSize: 30, fontWeight: 500,
            color: P.ink, lineHeight: 1.1, textShadow: `0 2px 16px ${P.bgDeep}`,
          }}>{e.title}</div>
          <div style={{ fontSize: 11, color: P.inkDim, marginTop: 8, letterSpacing: 0.5 }}>
            {dayName(yy, mm-1, dd)}, {MONTH_NAMES[mm-1]} {dd} · {e.time}
          </div>
        </div>
      </div>

      {/* Body */}
      <article style={{ padding: "20px 20px 24px", fontFamily: F.display, fontSize: 17, lineHeight: 1.75, color: P.ink }}>
        {e.body.map((b, i) => {
          if (b.type === "lead") return <p key={i} style={{ marginTop: 0, fontSize: 19, fontStyle: "italic", color: P.glow }}>{b.text}</p>;
          if (b.type === "p") return <p key={i}>{b.text}</p>;
          if (b.type === "h") return <p key={i} style={{ fontFamily: F.script, fontSize: 24, color: P.lilac, margin: "16px 0 8px" }}>{b.text}</p>;
          if (b.type === "image") return (
            <div key={i} style={{ margin: "16px -4px", height: 160, borderRadius: 14, overflow: "hidden", border: `1px solid ${P.violet}` }}>
              <Scene name={b.scene} w={360} h={160} />
            </div>
          );
          if (b.type === "list") return (
            <ul key={i} style={{ paddingLeft: 22, listStyle: "none" }}>
              {b.items.map((item, j) => (
                <li key={j} style={{ marginBottom: 8, position: "relative" }}>
                  <span style={{ position: "absolute", left: -20, color: P.lilac, fontStyle: "italic" }}>{j+1}.</span>
                  {item}
                </li>
              ))}
            </ul>
          );
          return null;
        })}

        {e.voice && (
          <div style={{
            marginTop: 18, padding: 12, borderRadius: 14,
            background: P.plum, border: `1px solid ${P.violet}`,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <button style={{
              width: 36, height: 36, borderRadius: "50%",
              background: `radial-gradient(circle, ${P.lilac}, ${P.violet})`,
              color: P.bgDeep, border: "none", cursor: "pointer", fontSize: 12,
            }}>▶</button>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: P.ink, fontWeight: 500, fontFamily: F.ui }}>Voice note · 0:{e.voice}</div>
              <div style={{ height: 14, marginTop: 4, display: "flex", alignItems: "center", gap: 1.5 }}>
                {[3,5,8,4,9,7,5,11,8,4,6,9,5,3,7,5,4,8,6,4,3,7].map((h, j) => (
                  <div key={j} style={{ width: 2, height: h, borderRadius: 1, background: j < 12 ? P.lilac : P.violet }} />
                ))}
              </div>
            </div>
          </div>
        )}

        <div style={{
          marginTop: 28, paddingTop: 16, borderTop: `1px solid ${P.violet}88`,
          display: "flex", justifyContent: "space-between", fontFamily: F.ui, fontSize: 11, color: P.inkFaint,
        }}>
          <span>{e.words} words · {Math.ceil(e.words/150)} min read</span>
          <span style={{ display: "flex", gap: 14 }}>
            <span style={{ cursor: "pointer", color: P.lilac }}>✎ Edit</span>
            <span style={{ cursor: "pointer" }}>↗ Share</span>
          </span>
        </div>
      </article>
    </div>
  );
}

Object.assign(window, { SpellsPage, MilestonesPage, WritePage, EntryPage });
