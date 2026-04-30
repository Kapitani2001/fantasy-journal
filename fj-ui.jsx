// Fantasy Journal — UI primitives shared across pages

// Phone shell — desktop shows it as a phone frame; mobile is full-bleed
const PhoneShell = ({ children }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const onR = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);

  if (isMobile) {
    return (
      <div style={{ width: "100vw", height: "100vh", overflow: "hidden", background: P.bgDeep, color: P.ink, fontFamily: F.ui }}>
        {children}
      </div>
    );
  }
  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: 32, color: P.ink, fontFamily: F.ui,
      background: `radial-gradient(circle at 20% 10%, #2a1f4a 0%, transparent 40%), radial-gradient(circle at 85% 85%, #1f1838 0%, transparent 50%), ${P.bgDeep}`,
    }}>
      <div style={{
        width: 390, height: 844, position: "relative",
        borderRadius: 48, overflow: "hidden",
        background: P.bg,
        boxShadow: `0 40px 100px ${P.bgDeep}, 0 0 0 12px #1a1530, 0 0 0 13px #2a2148, 0 0 80px ${P.lilac}33`,
      }}>
        {/* notch */}
        <div style={{
          position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
          width: 120, height: 32, background: "#000", borderBottomLeftRadius: 20, borderBottomRightRadius: 20, zIndex: 100,
        }} />
        {children}
      </div>
    </div>
  );
};

// Status bar (mobile clock + indicators)
const StatusBar = () => (
  <div style={{
    height: 50, paddingTop: 14, paddingLeft: 28, paddingRight: 28,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    fontSize: 14, fontWeight: 600, color: P.ink, flexShrink: 0,
    position: "relative", zIndex: 5,
  }}>
    <span>9:41</span>
    <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11 }}>
      <span>●●●●</span><span>◢</span><span style={{ border: `1px solid ${P.ink}`, padding: "1px 3px", borderRadius: 3, fontSize: 8 }}>87</span>
    </span>
  </div>
);

// Bottom nav
const BottomNav = ({ active, onNav }) => {
  const items = [
    { id: "home", icon: "✦", label: "Today" },
    { id: "calendar", icon: "◐", label: "Calendar" },
    { id: "write", icon: "✎", primary: true },
    { id: "spells", icon: "✷", label: "Spells" },
    { id: "milestones", icon: "△", label: "Milestones" },
  ];
  return (
    <div style={{
      flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-around",
      padding: "12px 18px 28px", borderTop: `1px solid ${P.violet}66`,
      background: P.bgDeep + "ee", backdropFilter: "blur(12px)", position: "relative", zIndex: 10,
    }}>
      {items.map(item => (
        <button key={item.id} onClick={() => onNav(item.id)} style={{
          background: "none", border: "none", padding: 0, cursor: "pointer",
          display: "flex", flexDirection: "column", alignItems: "center", gap: 3, flex: 1,
        }}>
          <div style={{
            width: item.primary ? 56 : 38, height: item.primary ? 56 : 38,
            borderRadius: "50%",
            background: item.primary
              ? `radial-gradient(circle at 35% 35%, ${P.moon}, ${P.lilac})`
              : (active === item.id ? `${P.lilac}1f` : "transparent"),
            boxShadow: item.primary ? `0 8px 28px ${P.lilac}99, 0 0 20px ${P.moon}66` : "none",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: item.primary ? P.bgDeep : (active === item.id ? P.lilac : P.inkDim),
            fontSize: item.primary ? 22 : 18,
            transform: item.primary ? "translateY(-14px)" : "none",
            transition: "all 0.2s",
          }}>{item.icon}</div>
          {!item.primary && (
            <span style={{
              fontFamily: F.display, fontStyle: "italic",
              fontSize: 13, lineHeight: 1,
              color: active === item.id ? P.lilac : P.inkDim,
              letterSpacing: 0.2, fontWeight: 500,
            }}>
              {item.label}
            </span>
          )}
        </button>
      ))}
    </div>
  );
};

// Top app bar
const TopBar = ({ left, title, kicker, right }) => (
  <div style={{
    flexShrink: 0, padding: "8px 20px 16px",
    display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
    position: "relative", zIndex: 5,
  }}>
    <div style={{ width: 36 }}>{left}</div>
    <div style={{ flex: 1, textAlign: "center" }}>
      {kicker && <div style={{ fontSize: 10, letterSpacing: 1.6, color: P.lilac, fontWeight: 600, textTransform: "uppercase" }}>{kicker}</div>}
      {title && <div style={{ fontFamily: F.display, fontStyle: "italic", fontSize: 22, color: P.ink, lineHeight: 1.1 }}>{title}</div>}
    </div>
    <div style={{ width: 36, display: "flex", justifyContent: "flex-end" }}>{right}</div>
  </div>
);

const IconBtn = ({ children, onClick, style = {} }) => (
  <button onClick={onClick} style={{
    width: 36, height: 36, borderRadius: 12,
    background: P.plum, border: `1px solid ${P.violet}`,
    color: P.ink, cursor: "pointer", fontSize: 14,
    display: "flex", alignItems: "center", justifyContent: "center",
    ...style,
  }}>{children}</button>
);

// Date strip — moon phase
const DateStrip = ({ year, month, day, onPick }) => {
  const range = [];
  const date = new Date(year, month, day);
  for (let i = -3; i <= 3; i++) {
    const d = new Date(date);
    d.setDate(date.getDate() + i);
    const k = dateKey(d.getFullYear(), d.getMonth(), d.getDate());
    range.push({ y: d.getFullYear(), m: d.getMonth(), d: d.getDate(), key: k, hasEntry: !!ENTRIES[k] });
  }
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 6, padding: "0 16px" }}>
      {range.map((day_) => {
        const isActive = day_.d === day && day_.m === month;
        const dist = Math.abs(day_.d - day);
        const size = isActive ? 56 : Math.max(24, 40 - dist * 3);
        return (
          <button key={day_.key} onClick={() => onPick(day_.y, day_.m, day_.d)} style={{
            background: "none", border: "none", padding: 0, cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 4, flex: 1,
          }}>
            <div style={{ fontSize: 9, letterSpacing: 1, color: isActive ? P.lilac : P.inkFaint, fontWeight: 600, marginBottom: 2 }}>
              {dayShort(day_.y, day_.m, day_.d)}
            </div>
            <div style={{
              width: size, height: size, borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative",
              background: isActive
                ? `radial-gradient(circle at 35% 35%, ${P.moon}, ${P.lilac})`
                : day_.hasEntry ? P.lilac + "26" : P.plum,
              boxShadow: isActive ? `0 0 24px ${P.lilac}aa, 0 0 8px ${P.moon}` : "none",
              border: !isActive ? `1px solid ${P.violet}` : "none",
              transition: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
            }}>
              {isActive && (
                <div style={{ position: "absolute", top: 5, right: 7, width: size*0.55, height: size*0.55, borderRadius: "50%", background: P.bg, opacity: 0.18 }} />
              )}
              <span style={{
                fontFamily: isActive ? F.display : F.ui,
                fontStyle: isActive ? "italic" : "normal",
                fontSize: isActive ? 22 : 13,
                fontWeight: isActive ? 600 : 500,
                color: isActive ? P.bgDeep : P.inkDim,
                position: "relative", zIndex: 2,
              }}>{day_.d}</span>
            </div>
            {day_.hasEntry && !isActive && (
              <div style={{ width: 4, height: 4, borderRadius: "50%", background: P.lilac, marginTop: 2 }} />
            )}
          </button>
        );
      })}
    </div>
  );
};

const Tag = ({ children, color = P.lilac }) => (
  <span style={{
    fontSize: 10, padding: "4px 10px", borderRadius: 999,
    background: color + "22", color: color,
    border: `1px solid ${color}44`, letterSpacing: 1.5, textTransform: "uppercase", fontWeight: 600,
  }}>{children}</span>
);

// Renders one of the named scenes
const Scene = ({ name, w = 600, h = 280 }) => {
  switch (name) {
    case "mountain": return <MountainScene w={w} h={h} />;
    case "forest": return <ForestScene w={w} h={h} />;
    case "valley": return <ValleyScene w={w} h={h} />;
    case "road": return <RoadScene w={w} h={h} />;
    default: return <MountainScene w={w} h={h} />;
  }
};

Object.assign(window, { PhoneShell, StatusBar, BottomNav, TopBar, IconBtn, DateStrip, Tag, Scene });
