import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const TEAMS = {
  CSK: { name: "Chennai Super Kings", short: "CSK", color: "#F9CD1B", bg: "#1a1200", wins: 5, titles: 5, matches: 234, icon: "🦁" },
  MI:  { name: "Mumbai Indians",      short: "MI",  color: "#004BA0", bg: "#001428", wins: 5, titles: 5, matches: 257, icon: "🔵" },
  RCB: { name: "Royal Challengers",   short: "RCB", color: "#EC1C24", bg: "#1a0002", wins: 0, titles: 0, matches: 243, icon: "🔴" },
  KKR: { name: "Kolkata Knight Riders",short:"KKR", color: "#3A225D", bg: "#0d0018", wins: 3, titles: 3, matches: 236, icon: "💜" },
  SRH: { name: "Sunrisers Hyderabad", short: "SRH", color: "#FF822A", bg: "#1a0a00", wins: 1, titles: 1, matches: 178, icon: "🟠" },
  DC:  { name: "Delhi Capitals",      short: "DC",  color: "#00AAE7", bg: "#001520", wins: 0, titles: 0, matches: 222, icon: "🔷" },
  PBKS:{ name: "Punjab Kings",        short: "PBKS",color: "#D71920", bg: "#1a0002", wins: 0, titles: 0, matches: 221, icon: "🦁" },
  RR:  { name: "Rajasthan Royals",    short: "RR",  color: "#E91E8C", bg: "#1a0014", wins: 1, titles: 1, matches: 215, icon: "💗" },
};

const PLAYERS = [
  { name: "Virat Kohli",    team: "RCB",  runs: 8004, avg: 37.9, sr: 130.1, fifties: 55, hundreds: 8,  role: "Batsman",     img: "VK" },
  { name: "Rohit Sharma",   team: "MI",   runs: 6628, avg: 30.3, sr: 130.4, fifties: 43, hundreds: 2,  role: "Batsman",     img: "RS" },
  { name: "MS Dhoni",       team: "CSK",  runs: 5082, avg: 39.4, sr: 135.9, fifties: 24, hundreds: 0,  role: "WK-Batsman",  img: "MSD" },
  { name: "Shubman Gill",   team: "GT",   runs: 3060, avg: 45.7, sr: 142.3, fifties: 20, hundreds: 4,  role: "Batsman",     img: "SG" },
  { name: "Jos Buttler",    team: "RR",   runs: 3582, avg: 43.6, sr: 149.1, fifties: 26, hundreds: 6,  role: "WK-Batsman",  img: "JB" },
  { name: "AB de Villiers", team: "RCB",  runs: 5162, avg: 39.7, sr: 151.7, fifties: 38, hundreds: 3,  role: "Batsman",     img: "ABD" },
  { name: "David Warner",   team: "SRH",  runs: 6397, avg: 41.6, sr: 140.0, fifties: 57, hundreds: 4,  role: "Batsman",     img: "DW" },
  { name: "Lasith Malinga", team: "MI",   wkts: 170,  eco: 7.14, avg: 19.8, best: "5/13", role: "Bowler",     img: "LM" },
  { name: "Yuzvendra Chahal",team:"RR",   wkts: 187,  eco: 7.59, avg: 21.3, best: "5/40", role: "Bowler",     img: "YC" },
  { name: "Dwayne Bravo",   team: "CSK",  wkts: 183,  eco: 8.36, avg: 24.1, best: "4/22", role: "All-rounder",img: "DB" },
];

const SEASON_DATA = [
  { year: "2008", runs: 14523, sixes: 218, winner: "RR"  },
  { year: "2010", runs: 16843, sixes: 308, winner: "CSK" },
  { year: "2012", runs: 18930, sixes: 396, winner: "KKR" },
  { year: "2014", runs: 17012, sixes: 354, winner: "KKR" },
  { year: "2016", runs: 19764, sixes: 426, winner: "SRH" },
  { year: "2018", runs: 20109, sixes: 452, winner: "CSK" },
  { year: "2020", runs: 18534, sixes: 412, winner: "MI"  },
  { year: "2022", runs: 21340, sixes: 504, winner: "GT"  },
  { year: "2023", runs: 22812, sixes: 531, winner: "CSK" },
  { year: "2024", runs: 23100, sixes: 550, winner: "KKR" },
];

const WIN_DATA = Object.values(TEAMS).map(t => ({ name: t.short, wins: t.titles, color: t.color }));

const TOP_SCORERS = PLAYERS.filter(p => p.runs).sort((a,b) => b.runs - a.runs).slice(0,6);
const TOP_BOWLERS = PLAYERS.filter(p => p.wkts).sort((a,b) => b.wkts - a.wkts).slice(0,5);

const RADAR_DATA = [
  { stat: "Batting", CSK: 88, MI: 85, RCB: 92, KKR: 78 },
  { stat: "Bowling", CSK: 82, MI: 90, RCB: 70, KKR: 84 },
  { stat: "Fielding", CSK: 79, MI: 88, RCB: 75, KKR: 80 },
  { stat: "Leadership", CSK: 96, MI: 90, RCB: 72, KKR: 82 },
  { stat: "Consistency", CSK: 91, MI: 88, RCB: 65, KKR: 76 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: "#0f0f0f", border: "1px solid #333", borderRadius: 8, padding: "8px 14px" }}>
        <p style={{ color: "#aaa", fontSize: 11, marginBottom: 4 }}>{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color || "#fff", fontSize: 13, fontWeight: 700 }}>{p.name}: {p.value?.toLocaleString()}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function IPLDashboard() {
  const [tab, setTab] = useState("overview");
  const [selectedTeam, setSelectedTeam] = useState("CSK");
  const team = TEAMS[selectedTeam];

  const tabs = [
    { id: "overview",  label: "Overview"  },
    { id: "teams",     label: "Teams"     },
    { id: "players",   label: "Players"   },
    { id: "seasons",   label: "Seasons"   },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080808",
      color: "#fff",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      padding: "0 0 40px",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a0a00 0%, #0d0005 50%, #000d1a 100%)",
        borderBottom: "1px solid #222",
        padding: "24px 32px 0",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{
            width: 52, height: 52,
            background: "linear-gradient(135deg, #f97316, #dc2626)",
            borderRadius: 14,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 26,
          }}>🏏</div>
          <div>
            <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: "-0.5px", lineHeight: 1 }}>
              IPL <span style={{ color: "#f97316" }}>Analytics</span>
            </div>
            <div style={{ color: "#666", fontSize: 12, letterSpacing: 3, textTransform: "uppercase", marginTop: 3 }}>
              Indian Premier League · Dashboard
            </div>
          </div>
          <div style={{ marginLeft: "auto", display: "flex", gap: 20 }}>
            {[["16+", "Seasons"], ["1000+", "Matches"], ["8", "Teams"]].map(([v, l]) => (
              <div key={l} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#f97316" }}>{v}</div>
                <div style={{ fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: 1 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 2 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              padding: "10px 22px",
              background: tab === t.id ? "#f97316" : "transparent",
              color: tab === t.id ? "#000" : "#666",
              border: "none", cursor: "pointer",
              borderRadius: "8px 8px 0 0",
              fontSize: 13, fontWeight: tab === t.id ? 800 : 500,
              fontFamily: "inherit",
              transition: "all 0.2s",
              letterSpacing: 0.5,
            }}>{t.label}</button>
          ))}
        </div>
      </div>

      <div style={{ padding: "28px 32px" }}>

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div>
            {/* Stat Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 28 }}>
              {[
                { label: "Most Titles", value: "CSK / MI", sub: "5 titles each", color: "#f97316" },
                { label: "Top Scorer", value: "Virat Kohli", sub: "8,004 runs", color: "#22c55e" },
                { label: "Top Wicket-Taker", value: "Y. Chahal", sub: "187 wickets", color: "#a855f7" },
                { label: "Highest Season Runs", value: "23,100", sub: "IPL 2024", color: "#f43f5e" },
              ].map(c => (
                <div key={c.label} style={{
                  background: "#111",
                  border: "1px solid #1e1e1e",
                  borderRadius: 14,
                  padding: "20px 22px",
                  borderLeft: `3px solid ${c.color}`,
                }}>
                  <div style={{ color: "#555", fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>{c.label}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: c.color, marginBottom: 4 }}>{c.value}</div>
                  <div style={{ color: "#444", fontSize: 12 }}>{c.sub}</div>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              {/* Title Wins */}
              <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 14, padding: "20px 22px" }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: "#ccc" }}>IPL Titles by Team</div>
                <div style={{ fontSize: 11, color: "#444", marginBottom: 18 }}>All-time championship wins</div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={WIN_DATA} barSize={28}>
                    <XAxis dataKey="name" tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="wins" radius={[6,6,0,0]}>
                      {WIN_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Runs per Season */}
              <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 14, padding: "20px 22px" }}>
                <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: "#ccc" }}>Total Runs Per Season</div>
                <div style={{ fontSize: 11, color: "#444", marginBottom: 18 }}>Batting records across years</div>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={SEASON_DATA}>
                    <XAxis dataKey="year" tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="runs" stroke="#f97316" strokeWidth={2.5} dot={{ fill: "#f97316", r: 4 }} name="Runs" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Scorers */}
            <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 14, padding: "20px 22px" }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: "#ccc" }}>All-Time Top Run Scorers</div>
              <div style={{ fontSize: 11, color: "#444", marginBottom: 18 }}>Career IPL runs</div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={TOP_SCORERS} layout="vertical" barSize={18}>
                  <XAxis type="number" tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="name" type="category" tick={{ fill: "#888", fontSize: 12 }} axisLine={false} tickLine={false} width={110} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="runs" fill="#f97316" radius={[0,6,6,0]} name="Runs" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* TEAMS */}
        {tab === "teams" && (
          <div>
            {/* Team Selector */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 24 }}>
              {Object.keys(TEAMS).map(k => (
                <button key={k} onClick={() => setSelectedTeam(k)} style={{
                  padding: "8px 18px",
                  background: selectedTeam === k ? TEAMS[k].color : "#111",
                  color: selectedTeam === k ? "#000" : "#666",
                  border: `1px solid ${selectedTeam === k ? TEAMS[k].color : "#222"}`,
                  borderRadius: 8,
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: 13,
                  fontFamily: "inherit",
                  transition: "all 0.2s",
                }}>{k}</button>
              ))}
            </div>

            {/* Team Card */}
            <div style={{
              background: `linear-gradient(135deg, ${team.bg}, #080808)`,
              border: `1px solid ${team.color}33`,
              borderRadius: 18,
              padding: "30px 32px",
              marginBottom: 24,
              borderLeft: `4px solid ${team.color}`,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24 }}>
                <div style={{
                  width: 70, height: 70,
                  background: `${team.color}22`,
                  border: `2px solid ${team.color}44`,
                  borderRadius: 18,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 36,
                }}>{team.icon}</div>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: team.color }}>{team.short}</div>
                  <div style={{ color: "#555", fontSize: 14 }}>{team.name}</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                {[
                  { label: "IPL Titles", value: team.titles, suffix: team.titles > 0 ? " 🏆" : "" },
                  { label: "Matches Played", value: team.matches.toLocaleString() },
                  { label: "Title Wins", value: team.wins },
                ].map(s => (
                  <div key={s.label} style={{ background: "#0a0a0a", borderRadius: 12, padding: "16px 20px" }}>
                    <div style={{ color: "#444", fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 }}>{s.label}</div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: team.color }}>{s.value}{s.suffix || ""}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Radar */}
            <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 14, padding: "20px 22px" }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: "#ccc" }}>Team Strength Comparison</div>
              <div style={{ fontSize: 11, color: "#444", marginBottom: 8 }}>CSK · MI · RCB · KKR</div>
              <ResponsiveContainer width="100%" height={280}>
                <RadarChart data={RADAR_DATA}>
                  <PolarGrid stroke="#222" />
                  <PolarAngleAxis dataKey="stat" tick={{ fill: "#555", fontSize: 11 }} />
                  <Radar name="CSK" dataKey="CSK" stroke="#F9CD1B" fill="#F9CD1B" fillOpacity={0.15} strokeWidth={2} />
                  <Radar name="MI"  dataKey="MI"  stroke="#004BA0" fill="#004BA0" fillOpacity={0.15} strokeWidth={2} />
                  <Radar name="RCB" dataKey="RCB" stroke="#EC1C24" fill="#EC1C24" fillOpacity={0.15} strokeWidth={2} />
                  <Radar name="KKR" dataKey="KKR" stroke="#3A225D" fill="#3A225D" fillOpacity={0.15} strokeWidth={2} />
                  <Tooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", gap: 20, justifyContent: "center" }}>
                {[["CSK","#F9CD1B"],["MI","#004BA0"],["RCB","#EC1C24"],["KKR","#3A225D"]].map(([t,c]) => (
                  <div key={t} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: c }} />
                    <span style={{ color: "#555", fontSize: 12 }}>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* PLAYERS */}
        {tab === "players" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
              {/* Batsmen */}
              <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 14, padding: "20px 22px" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#ccc", marginBottom: 4 }}>🏏 Top Batsmen</div>
                <div style={{ fontSize: 11, color: "#444", marginBottom: 18 }}>Career IPL runs</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {TOP_SCORERS.map((p, i) => (
                    <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{
                        width: 26, height: 26,
                        background: i === 0 ? "#f97316" : "#1a1a1a",
                        borderRadius: 6,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 800,
                        color: i === 0 ? "#000" : "#555",
                        flexShrink: 0,
                      }}>#{i+1}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#ddd", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: "#444" }}>{p.team} · Avg {p.avg} · SR {p.sr}</div>
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 900, color: "#f97316", flexShrink: 0 }}>{p.runs.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bowlers */}
              <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 14, padding: "20px 22px" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#ccc", marginBottom: 4 }}>🎯 Top Bowlers</div>
                <div style={{ fontSize: 11, color: "#444", marginBottom: 18 }}>Career IPL wickets</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {TOP_BOWLERS.map((p, i) => (
                    <div key={p.name} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{
                        width: 26, height: 26,
                        background: i === 0 ? "#a855f7" : "#1a1a1a",
                        borderRadius: 6,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 800,
                        color: i === 0 ? "#fff" : "#555",
                        flexShrink: 0,
                      }}>#{i+1}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: "#ddd", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: "#444" }}>{p.team} · Eco {p.eco} · Best {p.best}</div>
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 900, color: "#a855f7", flexShrink: 0 }}>{p.wkts} wkts</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Hundreds & Fifties */}
            <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 14, padding: "20px 22px" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#ccc", marginBottom: 4 }}>🏅 Milestones — Hundreds & Fifties</div>
              <div style={{ fontSize: 11, color: "#444", marginBottom: 18 }}>Top batsmen milestone comparison</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={TOP_SCORERS} barGap={4} barCategoryGap="25%">
                  <XAxis dataKey="name" tick={{ fill: "#555", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="hundreds" fill="#f97316" radius={[4,4,0,0]} name="100s" barSize={14} />
                  <Bar dataKey="fifties"  fill="#3b82f6" radius={[4,4,0,0]} name="50s"  barSize={14} />
                </BarChart>
              </ResponsiveContainer>
              <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 8 }}>
                {[["100s","#f97316"],["50s","#3b82f6"]].map(([l,c]) => (
                  <div key={l} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: c }} />
                    <span style={{ color: "#555", fontSize: 12 }}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SEASONS */}
        {tab === "seasons" && (
          <div>
            {/* Sixes trend */}
            <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 14, padding: "20px 22px", marginBottom: 20 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#ccc", marginBottom: 4 }}>💥 Sixes Per Season</div>
              <div style={{ fontSize: 11, color: "#444", marginBottom: 18 }}>Tracking the T20 power-hitting explosion</div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={SEASON_DATA} barSize={30}>
                  <XAxis dataKey="year" tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#555", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="sixes" fill="#f43f5e" radius={[6,6,0,0]} name="Sixes" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Season Table */}
            <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: 14, padding: "20px 22px" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#ccc", marginBottom: 18 }}>📅 Season-by-Season Summary</div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead>
                    <tr>
                      {["Year", "Total Runs", "Sixes", "Champion"].map(h => (
                        <th key={h} style={{ textAlign: "left", padding: "10px 16px", color: "#444", fontWeight: 600, fontSize: 11, textTransform: "uppercase", letterSpacing: 1, borderBottom: "1px solid #1e1e1e" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {SEASON_DATA.map((s, i) => (
                      <tr key={s.year} style={{ background: i % 2 === 0 ? "transparent" : "#0a0a0a" }}>
                        <td style={{ padding: "12px 16px", color: "#888", fontWeight: 700 }}>{s.year}</td>
                        <td style={{ padding: "12px 16px", color: "#f97316", fontWeight: 700 }}>{s.runs.toLocaleString()}</td>
                        <td style={{ padding: "12px 16px", color: "#f43f5e", fontWeight: 700 }}>{s.sixes}</td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{
                            background: `${TEAMS[s.winner]?.color || "#333"}22`,
                            color: TEAMS[s.winner]?.color || "#888",
                            border: `1px solid ${TEAMS[s.winner]?.color || "#333"}44`,
                            padding: "3px 10px",
                            borderRadius: 6,
                            fontSize: 12,
                            fontWeight: 700,
                          }}>{s.winner}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
