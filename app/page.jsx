'use client';

import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════
// POSTFORGE — AI Social Post Generator
// ═══════════════════════════════════════

const PLATFORMS = [
  { id: "linkedin", label: "LinkedIn", icon: "in", color: "#0A66C2" },
  { id: "x", label: "X / Twitter", icon: "𝕏", color: "#F0EDE6" },
];

const AI_SOURCES = [
  { id: "notebooklm", label: "NotebookLM", icon: "📓", desc: "Deep research synthesis" },
  { id: "chatgpt", label: "ChatGPT", icon: "◐", desc: "Versatile content generation" },
  { id: "gemini", label: "Gemini", icon: "✦", desc: "Multi-source analysis" },
];

const POST_TYPES = [
  { id: "data-breakdown", label: "📊 Data Breakdown", desc: "Seb Johnson style — metrics, emojis, bold claims" },
  { id: "case-study", label: "🔬 Case Study", desc: "Company deep-dive with lessons" },
  { id: "hot-take", label: "🔥 Hot Take", desc: "Contrarian opinion backed by data" },
  { id: "thread", label: "🧵 Thread/Carousel", desc: "Multi-part educational content" },
  { id: "news-break", label: "📡 News Break", desc: "BREAKING or JUST IN style" },
];

const QUICK_PROMPTS = [
  "Revolut 2025 financials breakdown",
  "Why most SaaS startups fail at pricing",
  "India's UPI vs global payment systems",
  "Monzo's path to profitability",
  "The death of traditional marketing funnels",
  "AI startup valuations — bubble or real?",
];

async function generatePost(topic, platform, postType, aiSource) {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, platform, postType, aiSource }),
  });
  const data = await response.json();
  if (data.error) throw new Error(data.error);
  return data;
}

// ═══════ COMPONENTS ═══════

function LinkedInPreview({ post }) {
  const lines = post.content.split("\n");
  return (
    <div style={{
      background: "#fff", borderRadius: 12, border: "1px solid #e0e0e0",
      maxWidth: 520, width: "100%", overflow: "hidden", fontFamily: "-apple-system, 'Segoe UI', sans-serif",
    }}>
      {/* Header */}
      <div style={{ padding: "16px 16px 0", display: "flex", gap: 10, alignItems: "flex-start" }}>
        <div style={{
          width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg, #0A66C2, #004182)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#fff", fontWeight: 700, fontSize: 18, flexShrink: 0,
        }}>Y</div>
        <div>
          <div style={{ fontWeight: 600, fontSize: 14, color: "#000" }}>Your Name</div>
          <div style={{ fontSize: 12, color: "#666", lineHeight: 1.4 }}>Founder & Content Creator • Building in public</div>
          <div style={{ fontSize: 12, color: "#999", display: "flex", alignItems: "center", gap: 4 }}>
            Just now • <span style={{ fontSize: 10 }}>🌐</span>
          </div>
        </div>
      </div>
      {/* Content */}
      <div style={{ padding: "12px 16px 16px", fontSize: 14, lineHeight: 1.55, color: "#191919", whiteSpace: "pre-line", wordBreak: "break-word" }}>
        {post.content.length > 500 ? post.content.slice(0, 500) + "...see more" : post.content}
      </div>
      {/* Engagement bar */}
      <div style={{ padding: "0 16px", display: "flex", alignItems: "center", gap: 4, paddingBottom: 8, borderBottom: "1px solid #e8e8e8" }}>
        <span style={{ fontSize: 14 }}>👍</span>
        <span style={{ fontSize: 14 }}>🔥</span>
        <span style={{ fontSize: 14 }}>💡</span>
        <span style={{ fontSize: 12, color: "#666", marginLeft: 4 }}>{post.estimated_engagement === "high" ? "2,847" : post.estimated_engagement === "medium" ? "438" : "127"}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-around", padding: "8px 0" }}>
        {["👍 Like", "💬 Comment", "🔄 Repost", "📤 Send"].map(a => (
          <span key={a} style={{ fontSize: 13, color: "#666", fontWeight: 500, padding: "8px 4px", cursor: "pointer" }}>{a}</span>
        ))}
      </div>
    </div>
  );
}

function XPreview({ post }) {
  const tweets = post.content.includes("---TWEET---") ? post.content.split("---TWEET---").map(t => t.trim()) : [post.content];
  return (
    <div style={{ maxWidth: 520, width: "100%" }}>
      {tweets.map((tweet, i) => (
        <div key={i} style={{
          background: "#000", borderRadius: i === 0 ? "16px 16px 0 0" : i === tweets.length - 1 ? "0 0 16px 16px" : 0,
          border: "1px solid #2F3336", borderTop: i > 0 ? "none" : "1px solid #2F3336",
          padding: 16, fontFamily: "-apple-system, 'Segoe UI', sans-serif",
        }}>
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <div style={{
              width: 40, height: 40, borderRadius: "50%", background: "#333",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontWeight: 700, fontSize: 15, flexShrink: 0,
            }}>Y</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 4 }}>
                <span style={{ fontWeight: 700, fontSize: 15, color: "#E7E9EA" }}>Your Name</span>
                <span style={{ color: "#1D9BF0", fontSize: 14 }}>✓</span>
                <span style={{ fontSize: 14, color: "#71767B" }}>@yourhandle · Just now</span>
              </div>
              <div style={{ fontSize: 15, lineHeight: 1.45, color: "#E7E9EA", whiteSpace: "pre-line", wordBreak: "break-word" }}>
                {tweet}
              </div>
              {i === 0 && tweets.length > 1 && (
                <div style={{ fontSize: 12, color: "#1D9BF0", marginTop: 6 }}>Show this thread</div>
              )}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 12, maxWidth: 300 }}>
                {["💬 24", "🔄 186", "❤️ 1.2K", "📊 48K"].map(a => (
                  <span key={a} style={{ fontSize: 13, color: "#71767B" }}>{a}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SavedPostCard({ post, onDelete }) {
  const [copied, setCopied] = useState(false);
  return (
    <div style={{
      background: "#161616", border: "1px solid #252525", borderRadius: 10, padding: 18,
      animation: "cardIn 0.3s ease both",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{
            padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 600,
            background: post.platform === "linkedin" ? "rgba(10,102,194,0.15)" : "rgba(240,237,230,0.1)",
            color: post.platform === "linkedin" ? "#4A9FE5" : "#999",
            fontFamily: "'Azeret Mono', monospace", textTransform: "uppercase",
          }}>{post.platform}</span>
          <span style={{ fontSize: 10, color: "#555", fontFamily: "'Azeret Mono', monospace" }}>{post.post_type}</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={() => { navigator.clipboard.writeText(post.content); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
            style={{ padding: "4px 10px", background: copied ? "rgba(74,222,128,0.15)" : "#222", border: "1px solid #333", borderRadius: 6, color: copied ? "#4ADE80" : "#999", fontSize: 11, cursor: "pointer", fontFamily: "'Azeret Mono', monospace" }}>
            {copied ? "✓ Copied" : "Copy"}
          </button>
          <button onClick={onDelete} style={{ padding: "4px 10px", background: "#222", border: "1px solid #333", borderRadius: 6, color: "#666", fontSize: 11, cursor: "pointer" }}>✕</button>
        </div>
      </div>
      <p style={{ fontSize: 13, color: "#B0A99A", lineHeight: 1.6, whiteSpace: "pre-line", maxHeight: 120, overflow: "hidden" }}>
        {post.content.slice(0, 300)}{post.content.length > 300 ? "..." : ""}
      </p>
      {post.companies_tagged?.length > 0 && (
        <div style={{ display: "flex", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
          {post.companies_tagged.map(c => (
            <span key={c} style={{ fontSize: 10, padding: "2px 6px", background: "#1A1A1A", borderRadius: 3, color: "#666", fontFamily: "'Azeret Mono', monospace" }}>{c}</span>
          ))}
        </div>
      )}
    </div>
  );
}

// ═══════ MAIN APP ═══════

export default function PostForge() {
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState("linkedin");
  const [postType, setPostType] = useState("data-breakdown");
  const [aiSource, setAiSource] = useState("notebooklm");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [generated, setGenerated] = useState(null); // { posts: [...] }
  const [activeVariant, setActiveVariant] = useState(0);
  const [savedPosts, setSavedPosts] = useState([]);
  const [view, setView] = useState("create"); // create | library

  async function handleGenerate(customTopic) {
    const t = customTopic || topic;
    if (!t.trim()) return;
    setLoading(true);
    setError(null);
    setGenerated(null);
    setActiveVariant(0);
    try {
      const result = await generatePost(t.trim(), platform, postType, aiSource);
      setGenerated(result);
    } catch (err) {
      console.error(err);
      setError("Generation failed — please try again.");
    }
    setLoading(false);
  }

  function handleAddPost() {
    if (!generated?.posts?.[activeVariant]) return;
    const post = { ...generated.posts[activeVariant], id: Date.now(), savedAt: new Date().toLocaleString() };
    setSavedPosts(prev => [post, ...prev]);
    setGenerated(null);
    setTopic("");
  }

  const currentPost = generated?.posts?.[activeVariant];

  return (
    <div style={{ minHeight: "100vh", background: "#0B0B0B", color: "#F0EDE6", fontFamily: "'DM Sans', -apple-system, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Azeret+Mono:wght@400;500;600&display=swap');
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
        @keyframes cardIn { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin { to{transform:rotate(360deg)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @keyframes shimmer { 0%,100%{opacity:1} 50%{opacity:0.5} }
        ::selection { background:#E8C547; color:#0B0B0B }
        * { box-sizing:border-box; margin:0; padding:0 }
        input::placeholder, textarea::placeholder { color:#4A4640 }
        textarea { resize: none }
        .chip { transition: all 0.15s ease }
        .chip:hover { transform: translateY(-1px) }
      `}</style>

      {/* ══════ HEADER ══════ */}
      <header style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(11,11,11,0.9)", backdropFilter: "blur(24px) saturate(1.6)",
        borderBottom: "1px solid #1E1E1E",
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: "linear-gradient(135deg, #E8C547, #D4A017)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Instrument Serif', serif", fontSize: 16, color: "#0B0B0B", fontWeight: 700, transform: "rotate(-3deg)",
            }}>P</div>
            <span style={{ fontFamily: "'Instrument Serif', serif", fontSize: 20, letterSpacing: "-0.02em" }}>
              Post<span style={{ color: "#E8C547" }}>Forge</span>
            </span>
            <span style={{
              fontSize: 9, fontFamily: "'Azeret Mono', monospace", color: "#555",
              padding: "2px 6px", background: "#1A1A1A", borderRadius: 4, marginLeft: 4, letterSpacing: "0.05em",
            }}>AI-POWERED</span>
          </div>

          <div style={{ display: "flex", gap: 4 }}>
            {[
              { id: "create", label: "✦ Create", count: null },
              { id: "library", label: "📂 Library", count: savedPosts.length },
            ].map(v => (
              <button key={v.id} onClick={() => setView(v.id)} style={{
                padding: "6px 14px", borderRadius: 8, fontSize: 13, fontWeight: 500, border: "none", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                color: view === v.id ? "#E8C547" : "#777",
                background: view === v.id ? "rgba(232,197,71,0.1)" : "transparent",
                transition: "all 0.15s",
              }}>
                {v.label}
                {v.count !== null && v.count > 0 && (
                  <span style={{
                    marginLeft: 6, fontSize: 10, padding: "1px 5px", borderRadius: 4,
                    background: "#222", color: "#888", fontFamily: "'Azeret Mono', monospace",
                  }}>{v.count}</span>
                )}
              </button>
            ))}
          </div>
        </div>
      </header>

      {view === "create" ? (
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px 80px" }}>
          {/* ══════ TOP SECTION: Config ══════ */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "start" }}>
            {/* LEFT: Input & Controls */}
            <div>
              <h2 style={{
                fontFamily: "'Instrument Serif', Georgia, serif", fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                fontWeight: 400, letterSpacing: "-0.03em", marginBottom: 6,
              }}>
                Forge your next <em style={{ fontStyle: "italic", color: "#E8C547" }}>viral post</em>
              </h2>
              <p style={{ fontSize: 14, color: "#777", marginBottom: 28, lineHeight: 1.6 }}>
                Data-driven content in the style of top creators. Powered by AI, optimized for engagement.
              </p>

              {/* Topic Input */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 11, color: "#555", fontFamily: "'Azeret Mono', monospace", letterSpacing: "0.06em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>Topic</label>
                <textarea
                  value={topic} onChange={e => setTopic(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey && !loading) { e.preventDefault(); handleGenerate(); } }}
                  placeholder="e.g. Revolut just hit $45B valuation — break down the numbers..."
                  disabled={loading}
                  rows={3}
                  style={{
                    width: "100%", background: "#141414", border: "1px solid #252525", borderRadius: 10,
                    padding: "14px 16px", color: "#F0EDE6", fontSize: 15, fontFamily: "'DM Sans', sans-serif",
                    lineHeight: 1.5, outline: "none",
                  }}
                />
              </div>

              {/* Quick Prompts */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 24 }}>
                <span style={{ fontSize: 11, color: "#444", alignSelf: "center", marginRight: 2, fontFamily: "'Azeret Mono', monospace" }}>Quick:</span>
                {QUICK_PROMPTS.map(q => (
                  <button key={q} className="chip" disabled={loading} onClick={() => { setTopic(q); handleGenerate(q); }}
                    style={{
                      padding: "4px 10px", border: "1px solid #222", borderRadius: 100, fontSize: 11,
                      color: "#888", background: "transparent", cursor: loading ? "not-allowed" : "pointer",
                      fontFamily: "'DM Sans', sans-serif", opacity: loading ? 0.3 : 1,
                    }}
                    onMouseEnter={e => { if(!loading){e.target.style.borderColor="#E8C547"; e.target.style.color="#E8C547"} }}
                    onMouseLeave={e => { e.target.style.borderColor="#222"; e.target.style.color="#888" }}>
                    {q}
                  </button>
                ))}
              </div>

              {/* Platform Selection */}
              <div style={{ marginBottom: 18 }}>
                <label style={{ fontSize: 11, color: "#555", fontFamily: "'Azeret Mono', monospace", letterSpacing: "0.06em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>Platform</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {PLATFORMS.map(p => (
                    <button key={p.id} onClick={() => setPlatform(p.id)} style={{
                      flex: 1, padding: "12px 16px", borderRadius: 10, border: `1px solid ${platform === p.id ? (p.id === "linkedin" ? "#0A66C2" : "#555") : "#222"}`,
                      background: platform === p.id ? (p.id === "linkedin" ? "rgba(10,102,194,0.08)" : "rgba(255,255,255,0.04)") : "#141414",
                      color: platform === p.id ? "#F0EDE6" : "#666", cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 500, textAlign: "left",
                      display: "flex", alignItems: "center", gap: 10, transition: "all 0.15s",
                    }}>
                      <span style={{
                        width: 28, height: 28, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center",
                        background: platform === p.id ? p.color : "#222", color: platform === p.id ? (p.id === "linkedin" ? "#fff" : "#000") : "#666",
                        fontSize: 13, fontWeight: 700,
                      }}>{p.icon}</span>
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Post Type */}
              <div style={{ marginBottom: 18 }}>
                <label style={{ fontSize: 11, color: "#555", fontFamily: "'Azeret Mono', monospace", letterSpacing: "0.06em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>Post Style</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {POST_TYPES.map(t => (
                    <button key={t.id} onClick={() => setPostType(t.id)} className="chip" style={{
                      padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500,
                      border: `1px solid ${postType === t.id ? "#E8C547" : "#222"}`,
                      background: postType === t.id ? "rgba(232,197,71,0.08)" : "#141414",
                      color: postType === t.id ? "#E8C547" : "#888",
                      cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "all 0.15s",
                    }}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* AI Source */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ fontSize: 11, color: "#555", fontFamily: "'Azeret Mono', monospace", letterSpacing: "0.06em", display: "block", marginBottom: 8, textTransform: "uppercase" }}>AI Source</label>
                <div style={{ display: "flex", gap: 8 }}>
                  {AI_SOURCES.map(s => (
                    <button key={s.id} onClick={() => setAiSource(s.id)} style={{
                      flex: 1, padding: "10px 12px", borderRadius: 10, border: `1px solid ${aiSource === s.id ? "#E8C547" : "#222"}`,
                      background: aiSource === s.id ? "rgba(232,197,71,0.06)" : "#141414",
                      color: aiSource === s.id ? "#F0EDE6" : "#666", cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif", fontSize: 12, textAlign: "center",
                      transition: "all 0.15s",
                    }}>
                      <div style={{ fontSize: 18, marginBottom: 4 }}>{s.icon}</div>
                      <div style={{ fontWeight: 600, marginBottom: 2 }}>{s.label}</div>
                      <div style={{ fontSize: 10, color: "#555" }}>{s.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <button onClick={() => handleGenerate()} disabled={loading || !topic.trim()} style={{
                width: "100%", padding: "14px 24px",
                background: loading ? "#252525" : "linear-gradient(135deg, #E8C547, #D4A017)",
                color: loading ? "#555" : "#0B0B0B", border: "none", borderRadius: 12,
                fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
                transition: "all 0.2s", opacity: !topic.trim() && !loading ? 0.4 : 1,
              }}>
                {loading ? (
                  <>
                    <span style={{ width: 16, height: 16, border: "2px solid #444", borderTopColor: "#888", borderRadius: "50%", animation: "spin 0.6s linear infinite", display: "inline-block" }} />
                    Forging your post...
                  </>
                ) : "Generate Post ✦"}
              </button>

              {error && (
                <div style={{ marginTop: 12, padding: "10px 14px", background: "rgba(251,113,133,0.08)", border: "1px solid rgba(251,113,133,0.2)", borderRadius: 8, color: "#FB7185", fontSize: 13, textAlign: "center" }}>{error}</div>
              )}
            </div>

            {/* RIGHT: Preview */}
            <div>
              {loading && (
                <div style={{ animation: "fadeIn 0.3s ease" }}>
                  <div style={{ fontSize: 11, color: "#555", fontFamily: "'Azeret Mono', monospace", marginBottom: 12, textTransform: "uppercase", letterSpacing: "0.06em" }}>Generating preview...</div>
                  <div style={{ background: "#161616", border: "1px solid #222", borderRadius: 12, padding: 24, animation: "shimmer 1.5s ease-in-out infinite" }}>
                    <div style={{ width: "60%", height: 14, background: "#222", borderRadius: 4, marginBottom: 12 }} />
                    <div style={{ width: "100%", height: 12, background: "#1A1A1A", borderRadius: 4, marginBottom: 8 }} />
                    <div style={{ width: "90%", height: 12, background: "#1A1A1A", borderRadius: 4, marginBottom: 8 }} />
                    <div style={{ width: "75%", height: 12, background: "#1A1A1A", borderRadius: 4, marginBottom: 8 }} />
                    <div style={{ width: "40%", height: 12, background: "#1A1A1A", borderRadius: 4 }} />
                  </div>
                </div>
              )}

              {!loading && !generated && !error && (
                <div style={{ textAlign: "center", padding: "80px 20px", animation: "fadeIn 0.5s ease" }}>
                  <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.3 }}>✦</div>
                  <p style={{ fontSize: 15, color: "#555", marginBottom: 6 }}>Your post preview will appear here</p>
                  <p style={{ fontSize: 12, color: "#3A3A3A" }}>Type a topic and hit generate</p>
                </div>
              )}

              {!loading && generated && currentPost && (
                <div style={{ animation: "slideUp 0.4s ease both" }}>
                  {/* Variant Selector */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                    <span style={{ fontSize: 11, color: "#555", fontFamily: "'Azeret Mono', monospace", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                      Preview — Variant {activeVariant + 1} of {generated.posts.length}
                    </span>
                    <div style={{ display: "flex", gap: 4 }}>
                      {generated.posts.map((_, i) => (
                        <button key={i} onClick={() => setActiveVariant(i)} style={{
                          width: 28, height: 28, borderRadius: 6, border: `1px solid ${activeVariant === i ? "#E8C547" : "#333"}`,
                          background: activeVariant === i ? "rgba(232,197,71,0.12)" : "#1A1A1A",
                          color: activeVariant === i ? "#E8C547" : "#666", fontSize: 12, fontWeight: 600, cursor: "pointer",
                          fontFamily: "'Azeret Mono', monospace",
                        }}>{i + 1}</button>
                      ))}
                    </div>
                  </div>

                  {/* Social Preview */}
                  <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
                    {platform === "linkedin" ? <LinkedInPreview post={currentPost} /> : <XPreview post={currentPost} />}
                  </div>

                  {/* Metrics */}
                  {currentPost.metrics_highlighted?.length > 0 && (
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 14 }}>
                      <span style={{ fontSize: 10, color: "#444", fontFamily: "'Azeret Mono', monospace", alignSelf: "center" }}>KEY METRICS:</span>
                      {currentPost.metrics_highlighted.map((m, i) => (
                        <span key={i} style={{ fontSize: 11, padding: "3px 8px", background: "rgba(232,197,71,0.08)", border: "1px solid rgba(232,197,71,0.15)", borderRadius: 4, color: "#E8C547", fontFamily: "'Azeret Mono', monospace" }}>{m}</span>
                      ))}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={handleAddPost} style={{
                      flex: 1, padding: "12px 20px",
                      background: "linear-gradient(135deg, #4ADE80, #22C55E)", color: "#0B0B0B",
                      border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    }}>
                      ✓ Add to Library
                    </button>
                    <button onClick={() => { navigator.clipboard.writeText(currentPost.content); }} style={{
                      padding: "12px 20px", background: "#1A1A1A", border: "1px solid #333",
                      borderRadius: 10, color: "#999", fontSize: 14, fontWeight: 500, cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                    }}>
                      📋 Copy
                    </button>
                    <button onClick={() => handleGenerate()} style={{
                      padding: "12px 20px", background: "#1A1A1A", border: "1px solid #333",
                      borderRadius: 10, color: "#999", fontSize: 14, fontWeight: 500, cursor: "pointer",
                      fontFamily: "'DM Sans', sans-serif",
                    }}>
                      🔄 Regen
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ══════ LIBRARY VIEW ══════ */
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px 80px" }}>
          <h2 style={{
            fontFamily: "'Instrument Serif', serif", fontSize: "1.8rem", fontWeight: 400,
            letterSpacing: "-0.02em", marginBottom: 6,
          }}>
            Your <em style={{ fontStyle: "italic", color: "#E8C547" }}>saved posts</em>
          </h2>
          <p style={{ fontSize: 14, color: "#666", marginBottom: 28 }}>
            {savedPosts.length} {savedPosts.length === 1 ? "post" : "posts"} in your library. Copy and post directly to LinkedIn or X.
          </p>

          {savedPosts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 20px" }}>
              <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.2 }}>📂</div>
              <p style={{ fontSize: 15, color: "#555" }}>No saved posts yet</p>
              <p style={{ fontSize: 12, color: "#3A3A3A", marginTop: 4 }}>Generate a post and click "Add to Library" to save it here</p>
              <button onClick={() => setView("create")} style={{
                marginTop: 20, padding: "10px 24px", background: "rgba(232,197,71,0.1)", border: "1px solid rgba(232,197,71,0.2)",
                borderRadius: 8, color: "#E8C547", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              }}>
                ✦ Create your first post
              </button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: 12 }}>
              {savedPosts.map(post => (
                <SavedPostCard key={post.id} post={post} onDelete={() => setSavedPosts(prev => prev.filter(p => p.id !== post.id))} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Footer */}
      <footer style={{ borderTop: "1px solid #1A1A1A", padding: "24px", textAlign: "center" }}>
        <p style={{ fontSize: 12, color: "#3A3A3A", fontFamily: "'Azeret Mono', monospace" }}>
          PostForge — AI-powered social posts • NotebookLM • ChatGPT • Gemini
        </p>
      </footer>
    </div>
  );
}
