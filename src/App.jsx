// ============================================================
// INTELLIGENT LMS — REWARD-BASED LEARNING MANAGEMENT SYSTEM
// Complete Frontend with: Auth, Dashboard, Courses, Assessment,
// Coins/Wallet, Forum, Recommendations, Leaderboard
// ============================================================

import { useState, useEffect, useRef } from "react";

// ─── GOOGLE FONTS ───────────────────────────────────────────
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&display=swap');
  `}</style>
);

// ─── DESIGN TOKENS ──────────────────────────────────────────
const styles = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --ink:      #0d0f14;
    --ink2:     #1c1f2b;
    --ink3:     #2e3345;
    --surface:  #f4f3ef;
    --surface2: #eceae4;
    --white:    #ffffff;
    --gold:     #f5a623;
    --gold2:    #ffd166;
    --teal:     #0ea5b0;
    --teal2:    #6ee7ef;
    --rose:     #e8445a;
    --green:    #22c55e;
    --purple:   #8b5cf6;
    --text:     #0d0f14;
    --muted:    #6b7280;
    --border:   #ddd9d0;
    --radius:   14px;
    --radius-lg:22px;
    --shadow:   0 4px 24px rgba(0,0,0,0.08);
    --shadow-lg:0 12px 48px rgba(0,0,0,0.14);
    --font-head:'Syne', sans-serif;
    --font-body:'DM Sans', sans-serif;
    --transition: all 0.22s cubic-bezier(.4,0,.2,1);
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: var(--font-body);
    background: var(--surface);
    color: var(--text);
    line-height: 1.6;
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* ── SCROLLBAR ── */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--surface2); }
  ::-webkit-scrollbar-thumb { background: var(--ink3); border-radius: 99px; }

  /* ── LAYOUT ── */
  .app-shell { display: flex; min-height: 100vh; }
  .sidebar {
    width: 260px; min-height: 100vh; height: 100%; background: var(--ink);
    position: fixed; top: 0; left: 0; z-index: 100;
    display: flex; flex-direction: column;
    transition: var(--transition);
    overflow-y: auto;
    overflow-x: hidden;
  }
  .sidebar-collapsed { width: 68px; }
  .main-content { margin-left: 260px; flex: 1; transition: var(--transition); min-width: 0; }
  .main-content-expanded { margin-left: 68px; }

  /* ── SIDEBAR LOGO ── */
  .sidebar-logo {
    padding: 28px 20px 20px;
    display: flex; align-items: center; gap: 10px;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .logo-mark {
    width: 36px; height: 36px; border-radius: 10px;
    background: linear-gradient(135deg, var(--gold) 0%, var(--rose) 100%);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-head); font-weight: 800; color: #fff; font-size: 16px;
    flex-shrink: 0;
  }
  .logo-text { font-family: var(--font-head); font-size: 17px; font-weight: 700;
    color: #fff; white-space: nowrap; overflow: hidden; }
  .logo-sub { font-size: 10px; color: rgba(255,255,255,0.45); letter-spacing:.08em; text-transform:uppercase;}

  /* ── SIDEBAR NAV ── */
  .nav-section { padding: 16px 12px 8px; }
  .nav-label {
    font-size: 10px; font-weight: 600; letter-spacing:.12em;
    color: rgba(255,255,255,0.3); text-transform:uppercase;
    padding: 0 8px 8px; white-space: nowrap; overflow:hidden;
  }
  .nav-item {
    display: flex; align-items: center; gap: 12px;
    padding: 10px 12px; border-radius: 10px; cursor: pointer;
    color: rgba(255,255,255,0.6); font-size: 14px; font-weight: 500;
    transition: var(--transition); white-space: nowrap; overflow: hidden;
    position: relative; margin-bottom: 2px;
    border: none; background: none; width: 100%; text-align: left;
  }
  .nav-item:hover { background: rgba(255,255,255,0.07); color: #fff; }
  .nav-item.active {
    background: linear-gradient(90deg, rgba(245,166,35,0.18) 0%, rgba(245,166,35,0.06) 100%);
    color: var(--gold);
  }
  .nav-item.active::before {
    content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
    width: 3px; height: 20px; background: var(--gold); border-radius: 0 3px 3px 0;
  }
  .nav-icon { font-size: 18px; flex-shrink: 0; width: 20px; text-align: center; }
  .nav-badge {
    margin-left: auto; background: var(--rose); color: #fff;
    font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 99px;
    flex-shrink: 0;
  }

  /* ── SIDEBAR COIN WIDGET ── */
  .coin-widget {
    margin: 16px 12px 20px;
    background: linear-gradient(135deg, rgba(245,166,35,0.15) 0%, rgba(232,68,90,0.1) 100%);
    border: 1px solid rgba(245,166,35,0.25); border-radius: var(--radius);
    padding: 16px; overflow: hidden;
    flex-shrink: 0;
  }
  .coin-widget-label { font-size: 11px; color: rgba(255,255,255,0.5); margin-bottom: 4px; }
  .coin-widget-amount { font-family: var(--font-head); font-size: 26px; font-weight: 800; color: var(--gold); }
  .coin-widget-sub { font-size: 11px; color: rgba(255,255,255,0.4); margin-top: 2px; }

  /* ── TOP BAR ── */
  .topbar {
    height: 68px; background: var(--white); border-bottom: 1px solid var(--border);
    display: flex; align-items: center; padding: 0 28px; gap: 16px;
    position: sticky; top: 0; z-index: 50; box-shadow: 0 1px 0 var(--border);
  }
  .topbar-toggle {
    width: 36px; height: 36px; border-radius: 8px; border: 1px solid var(--border);
    background: none; cursor: pointer; display:flex; align-items:center; justify-content:center;
    font-size: 18px; color: var(--muted); transition: var(--transition);
    flex-shrink: 0;
  }
  .topbar-toggle:hover { background: var(--surface2); color: var(--text); }
  .topbar-search {
    flex: 1; max-width: 380px;
    background: var(--surface); border: 1px solid var(--border); border-radius: 10px;
    display: flex; align-items: center; gap: 10px; padding: 0 14px;
    height: 38px;
  }
  .topbar-search input {
    border: none; background: none; outline: none; font-family: var(--font-body);
    font-size: 14px; color: var(--text); width: 100%;
  }
  .topbar-search input::placeholder { color: var(--muted); }
  .topbar-actions { margin-left: auto; display: flex; align-items: center; gap: 10px; }
  .topbar-btn {
    width: 38px; height: 38px; border-radius: 10px; border: 1px solid var(--border);
    background: none; cursor: pointer; display:flex; align-items:center; justify-content:center;
    font-size: 17px; color: var(--muted); transition: var(--transition); position: relative;
  }
  .topbar-btn:hover { background: var(--surface2); color: var(--text); }
  .notif-dot {
    width: 8px; height: 8px; background: var(--rose); border-radius: 50%;
    position: absolute; top: 7px; right: 7px; border: 2px solid var(--white);
  }
  .topbar-avatar {
    width: 38px; height: 38px; border-radius: 10px; cursor: pointer;
    background: linear-gradient(135deg, var(--teal) 0%, var(--purple) 100%);
    display: flex; align-items: center; justify-content: center;
    color: #fff; font-weight: 700; font-size: 14px; font-family: var(--font-head);
  }

  /* ── PAGE WRAPPER ── */
  .page { padding: 32px 28px; max-width: 1280px; }
  .page-title { font-family: var(--font-head); font-size: 28px; font-weight: 800; margin-bottom: 4px; }
  .page-sub { color: var(--muted); font-size: 15px; margin-bottom: 28px; }

  /* ── GRID ── */
  .grid-4 { display: grid; grid-template-columns: repeat(4,1fr); gap: 18px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
  .grid-2 { display: grid; grid-template-columns: repeat(2,1fr); gap: 20px; }
  .grid-12 { display: grid; grid-template-columns: 1fr 340px; gap: 24px; align-items: start; }

  /* ── CARD ── */
  .card {
    background: var(--white); border-radius: var(--radius-lg); padding: 22px;
    border: 1px solid var(--border); transition: var(--transition);
  }
  .card:hover { box-shadow: var(--shadow); transform: translateY(-1px); }
  .card-title { font-family: var(--font-head); font-size: 15px; font-weight: 700; margin-bottom: 4px; }
  .card-sub { font-size: 13px; color: var(--muted); }

  /* ── STAT CARD ── */
  .stat-card {
    background: var(--white); border-radius: var(--radius-lg); padding: 22px;
    border: 1px solid var(--border); transition: var(--transition); position: relative; overflow: hidden;
  }
  .stat-card:hover { box-shadow: var(--shadow); transform: translateY(-2px); }
  .stat-icon {
    width: 44px; height: 44px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center; font-size: 22px; margin-bottom: 12px;
  }
  .stat-value { font-family: var(--font-head); font-size: 30px; font-weight: 800; }
  .stat-label { font-size: 13px; color: var(--muted); margin-top: 2px; }
  .stat-trend { font-size: 12px; font-weight: 600; margin-top: 8px; display:flex; align-items:center; gap:4px; }
  .trend-up { color: var(--green); }
  .trend-down { color: var(--rose); }
  .stat-bg { position:absolute; right:-10px; top:-10px; font-size:80px; opacity:0.05; }

  /* ── PROGRESS BAR ── */
  .progress-wrap { background: var(--surface2); border-radius: 99px; height: 8px; overflow: hidden; }
  .progress-fill { height: 100%; border-radius: 99px; transition: width 1s cubic-bezier(.4,0,.2,1); }
  .progress-fill-gold { background: linear-gradient(90deg, var(--gold) 0%, var(--gold2) 100%); }
  .progress-fill-teal { background: linear-gradient(90deg, var(--teal) 0%, var(--teal2) 100%); }
  .progress-fill-rose { background: linear-gradient(90deg, var(--rose) 0%, #ff8fa3 100%); }
  .progress-fill-purple { background: linear-gradient(90deg, var(--purple) 0%, #a78bfa 100%); }
  .progress-fill-green { background: linear-gradient(90deg, var(--green) 0%, #86efac 100%); }

  /* ── BADGE ── */
  .badge {
    display: inline-flex; align-items: center; gap: 4px;
    padding: 3px 10px; border-radius: 99px; font-size: 12px; font-weight: 600;
  }
  .badge-gold { background: rgba(245,166,35,0.15); color: #b07c10; }
  .badge-teal { background: rgba(14,165,176,0.12); color: var(--teal); }
  .badge-rose { background: rgba(232,68,90,0.12); color: var(--rose); }
  .badge-green { background: rgba(34,197,94,0.12); color: #15803d; }
  .badge-purple { background: rgba(139,92,246,0.12); color: var(--purple); }
  .badge-muted { background: var(--surface2); color: var(--muted); }
  .badge-free { background: rgba(34,197,94,0.12); color: #15803d; }
  .badge-paid { background: rgba(139,92,246,0.12); color: var(--purple); }

  /* ── BUTTON ── */
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 8px;
    padding: 10px 22px; border-radius: 10px; font-family: var(--font-body);
    font-size: 14px; font-weight: 600; cursor: pointer; transition: var(--transition);
    border: none; text-decoration: none;
  }
  .btn-primary {
    background: var(--ink); color: var(--white);
  }
  .btn-primary:hover { background: var(--ink3); transform: translateY(-1px); box-shadow: 0 4px 16px rgba(0,0,0,0.2); }
  .btn-gold {
    background: linear-gradient(135deg, var(--gold) 0%, #e8943a 100%); color: #fff;
  }
  .btn-gold:hover { transform: translateY(-1px); box-shadow: 0 4px 20px rgba(245,166,35,0.45); }
  .btn-outline {
    background: none; border: 1.5px solid var(--border); color: var(--text);
  }
  .btn-outline:hover { border-color: var(--ink); background: var(--ink); color: #fff; }
  .btn-teal {
    background: linear-gradient(135deg, var(--teal) 0%, #0891b2 100%); color: #fff;
  }
  .btn-teal:hover { transform: translateY(-1px); box-shadow: 0 4px 20px rgba(14,165,176,0.4); }
  .btn-sm { padding: 7px 14px; font-size: 13px; border-radius: 8px; }
  .btn-lg { padding: 14px 32px; font-size: 16px; border-radius: 12px; }
  .btn-full { width: 100%; }
  .btn-icon { width: 36px; height: 36px; padding: 0; border-radius: 8px; }

  /* ── COURSE CARD ── */
  .course-card {
    background: var(--white); border-radius: var(--radius-lg);
    border: 1px solid var(--border); overflow: hidden; transition: var(--transition); cursor: pointer;
  }
  .course-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-3px); }
  .course-thumb {
    height: 155px; position: relative; overflow: hidden;
    display: flex; align-items: center; justify-content: center;
    font-size: 52px;
  }
  .course-thumb-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(0deg, rgba(0,0,0,0.3) 0%, transparent 60%);
  }
  .course-play {
    position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
    width: 44px; height: 44px; background: rgba(255,255,255,0.9); border-radius: 50%;
    display: flex; align-items: center; justify-content: center; font-size: 18px;
    opacity: 0; transition: var(--transition);
  }
  .course-card:hover .course-play { opacity: 1; }
  .course-body { padding: 16px; }
  .course-meta { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
  .course-title { font-family: var(--font-head); font-size: 15px; font-weight: 700; margin-bottom: 6px; line-height: 1.35; }
  .course-instructor { font-size: 12px; color: var(--muted); margin-bottom: 10px; }
  .course-stats { display: flex; align-items: center; gap: 12px; font-size: 12px; color: var(--muted); }
  .course-rating { color: var(--gold); font-weight: 700; }
  .course-footer { display: flex; align-items: center; justify-content: space-between; padding: 12px 16px; border-top: 1px solid var(--border); }
  .course-price { font-family: var(--font-head); font-size: 17px; font-weight: 800; }
  .course-price-free { color: var(--green); }

  /* ── TABS ── */
  .tabs { display: flex; gap: 4px; background: var(--surface2); border-radius: 12px; padding: 4px; }
  .tab {
    padding: 8px 18px; border-radius: 9px; font-size: 13px; font-weight: 600;
    cursor: pointer; transition: var(--transition); border: none; background: none; color: var(--muted);
  }
  .tab.active { background: var(--white); color: var(--text); box-shadow: 0 1px 4px rgba(0,0,0,0.1); }

  /* ── AUTH PAGE ── */
  .auth-wrap {
    min-height: 100vh; display: flex; background: var(--ink);
  }
  .auth-left {
    flex: 1; display: flex; align-items: center; justify-content: center;
    padding: 60px; position: relative; overflow: hidden;
  }
  .auth-left-bg {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, #1c1f2b 0%, #0d0f14 60%, #111827 100%);
  }
  .auth-left-content { position: relative; z-index: 1; max-width: 420px; }
  .auth-left h1 {
    font-family: var(--font-head); font-size: 44px; font-weight: 800; color: #fff;
    line-height: 1.15; margin-bottom: 20px;
  }
  .auth-left h1 span { color: var(--gold); }
  .auth-left p { color: rgba(255,255,255,0.55); font-size: 16px; line-height: 1.7; margin-bottom: 36px; }
  .auth-feature { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 18px; }
  .auth-feature-icon {
    width: 40px; height: 40px; border-radius: 10px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center; font-size: 18px;
    background: rgba(255,255,255,0.08);
  }
  .auth-feature-text strong { display:block; color:#fff; font-size:14px; margin-bottom:2px; }
  .auth-feature-text span { font-size:13px; color:rgba(255,255,255,0.45); }
  .auth-right {
    width: 480px; background: var(--surface); display: flex; align-items: center; justify-content: center; padding: 60px 48px;
  }
  .auth-form-box { width: 100%; }
  .auth-logo { display: flex; align-items: center; gap: 10px; margin-bottom: 36px; }
  .auth-form-title { font-family: var(--font-head); font-size: 26px; font-weight: 800; margin-bottom: 6px; }
  .auth-form-sub { color: var(--muted); font-size: 14px; margin-bottom: 28px; }
  .form-group { margin-bottom: 16px; }
  .form-label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: var(--ink3); }
  .form-input {
    width: 100%; padding: 11px 14px; border: 1.5px solid var(--border); border-radius: 10px;
    font-family: var(--font-body); font-size: 14px; color: var(--text); background: var(--white);
    outline: none; transition: var(--transition);
  }
  .form-input:focus { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(14,165,176,0.12); }
  .form-row { display: flex; gap: 12px; }
  .form-row .form-group { flex: 1; }
  .auth-divider { display: flex; align-items: center; gap: 12px; margin: 20px 0; }
  .auth-divider span { font-size: 12px; color: var(--muted); white-space: nowrap; }
  .auth-divider::before, .auth-divider::after { content:''; flex:1; height:1px; background: var(--border); }
  .auth-switch { font-size: 14px; color: var(--muted); text-align: center; margin-top: 20px; }
  .auth-switch button { background: none; border: none; color: var(--teal); font-weight: 600; cursor: pointer; }

  /* ── FLOATING DECORATIONS ── */
  .deco-circle {
    position: absolute; border-radius: 50%; opacity: 0.07;
    background: var(--gold);
  }

  /* ── LEADERBOARD ── */
  .leader-row {
    display: flex; align-items: center; gap: 14px;
    padding: 12px 0; border-bottom: 1px solid var(--border);
  }
  .leader-row:last-child { border-bottom: none; }
  .leader-rank {
    width: 28px; height: 28px; border-radius: 8px; display: flex; align-items: center; justify-content: center;
    font-family: var(--font-head); font-size: 13px; font-weight: 800; flex-shrink: 0;
  }
  .rank-1 { background: var(--gold); color: #fff; }
  .rank-2 { background: #9ca3af; color: #fff; }
  .rank-3 { background: #cd7c3a; color: #fff; }
  .rank-other { background: var(--surface2); color: var(--muted); }
  .leader-avatar {
    width: 36px; height: 36px; border-radius: 9px;
    display: flex; align-items: center; justify-content: center;
    font-size: 18px; flex-shrink: 0;
  }
  .leader-info { flex: 1; }
  .leader-name { font-size: 14px; font-weight: 600; }
  .leader-xp { font-size: 12px; color: var(--muted); }
  .leader-coins { font-family: var(--font-head); font-weight: 800; color: var(--gold); font-size: 15px; }

  /* ── QUIZ ── */
  .quiz-wrap { max-width: 680px; margin: 0 auto; }
  .quiz-header { background: var(--ink); border-radius: var(--radius-lg); padding: 28px; margin-bottom: 24px; color: #fff; }
  .quiz-progress-strip { display: flex; gap: 6px; margin-bottom: 16px; }
  .quiz-seg {
    flex: 1; height: 5px; border-radius: 99px; background: rgba(255,255,255,0.15);
    transition: var(--transition);
  }
  .quiz-seg.done { background: var(--gold); }
  .quiz-seg.current { background: var(--teal2); }
  .quiz-question-num { font-size: 13px; color: rgba(255,255,255,0.5); margin-bottom: 8px; }
  .quiz-question-text { font-family: var(--font-head); font-size: 20px; font-weight: 700; line-height: 1.4; }
  .quiz-options { display: flex; flex-direction: column; gap: 12px; margin-bottom: 24px; }
  .quiz-option {
    padding: 16px 20px; background: var(--white); border: 2px solid var(--border);
    border-radius: var(--radius); cursor: pointer; font-size: 15px; font-weight: 500;
    transition: var(--transition); display: flex; align-items: center; gap: 12px;
  }
  .quiz-option:hover { border-color: var(--teal); background: rgba(14,165,176,0.04); }
  .quiz-option.selected { border-color: var(--teal); background: rgba(14,165,176,0.08); color: var(--teal); }
  .quiz-option.correct { border-color: var(--green); background: rgba(34,197,94,0.1); color: #15803d; }
  .quiz-option.wrong { border-color: var(--rose); background: rgba(232,68,90,0.08); color: var(--rose); }
  .quiz-option-letter {
    width: 28px; height: 28px; border-radius: 7px; background: var(--surface2);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-head); font-size: 13px; font-weight: 800; flex-shrink: 0;
  }
  .quiz-timer { font-family: var(--font-head); font-size: 28px; font-weight: 800; color: var(--gold); }

  /* ── FORUM ── */
  .forum-post {
    background: var(--white); border-radius: var(--radius-lg);
    border: 1px solid var(--border); padding: 20px; margin-bottom: 14px;
    transition: var(--transition); cursor: pointer;
  }
  .forum-post:hover { box-shadow: var(--shadow); border-color: transparent; }
  .post-header { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 12px; }
  .post-avatar {
    width: 40px; height: 40px; border-radius: 10px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center; font-size: 20px;
  }
  .post-meta { flex: 1; }
  .post-author { font-size: 14px; font-weight: 700; }
  .post-time { font-size: 12px; color: var(--muted); }
  .post-title { font-family: var(--font-head); font-size: 16px; font-weight: 700; margin-bottom: 6px; }
  .post-excerpt { font-size: 14px; color: var(--muted); line-height: 1.6; margin-bottom: 14px; }
  .post-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
  .post-actions { display: flex; align-items: center; gap: 16px; border-top: 1px solid var(--border); padding-top: 12px; }
  .post-action { display: flex; align-items: center; gap: 5px; font-size: 13px; color: var(--muted); cursor: pointer; transition: var(--transition); }
  .post-action:hover { color: var(--teal); }
  .post-action.liked { color: var(--rose); }

  /* ── WALLET / REWARDS ── */
  .wallet-hero {
    background: linear-gradient(135deg, var(--ink) 0%, #1a2340 100%);
    border-radius: var(--radius-lg); padding: 32px; margin-bottom: 24px;
    position: relative; overflow: hidden; color: #fff;
    display: flex; align-items: center; justify-content: space-between;
  }
  .wallet-hero::before {
    content: '💰'; position: absolute; right: -20px; top: -20px;
    font-size: 160px; opacity: 0.06; pointer-events: none;
  }
  .wallet-balance { font-family: var(--font-head); font-size: 52px; font-weight: 800; color: var(--gold); }
  .wallet-label { font-size: 14px; color: rgba(255,255,255,0.5); margin-bottom: 6px; }
  .wallet-sub { font-size: 13px; color: rgba(255,255,255,0.4); margin-top: 6px; }
  .reward-card {
    background: var(--white); border-radius: var(--radius-lg); border: 1px solid var(--border);
    overflow: hidden; transition: var(--transition); cursor: pointer;
  }
  .reward-card:hover { box-shadow: var(--shadow-lg); transform: translateY(-2px); }
  .reward-thumb { height: 120px; display: flex; align-items: center; justify-content: center; font-size: 52px; }
  .reward-body { padding: 16px; }
  .reward-title { font-family: var(--font-head); font-size: 15px; font-weight: 700; margin-bottom: 4px; }
  .reward-desc { font-size: 13px; color: var(--muted); margin-bottom: 12px; }
  .reward-cost { display: flex; align-items: center; gap: 6px; font-family: var(--font-head); font-weight: 800; font-size: 17px; color: var(--gold); }
  .tx-row {
    display: flex; align-items: center; gap: 14px; padding: 14px 0;
    border-bottom: 1px solid var(--border);
  }
  .tx-row:last-child { border-bottom: none; }
  .tx-icon {
    width: 38px; height: 38px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0;
  }
  .tx-info { flex: 1; }
  .tx-title { font-size: 14px; font-weight: 600; }
  .tx-date { font-size: 12px; color: var(--muted); }
  .tx-amount { font-family: var(--font-head); font-weight: 800; font-size: 16px; }
  .tx-positive { color: var(--green); }
  .tx-negative { color: var(--rose); }

  /* ── VIDEO LESSON ── */
  .video-player {
    background: #000; border-radius: var(--radius-lg); overflow: hidden;
    aspect-ratio: 16/9; display: flex; align-items: center; justify-content: center;
    position: relative; margin-bottom: 20px;
  }
  .video-placeholder { font-size: 80px; opacity: 0.6; }
  .video-play-btn {
    position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%);
    width: 72px; height: 72px; border-radius: 50%;
    background: rgba(255,255,255,0.9); border: none; cursor: pointer;
    display: flex; align-items: center; justify-content: center; font-size: 28px;
    transition: var(--transition);
  }
  .video-play-btn:hover { transform: translate(-50%,-50%) scale(1.1); background: var(--white); }
  .video-controls {
    position: absolute; bottom: 0; left: 0; right: 0;
    background: linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 100%);
    padding: 20px 20px 16px;
  }
  .video-progress { width: 100%; height: 4px; background: rgba(255,255,255,0.3); border-radius: 99px; margin-bottom: 12px; cursor: pointer; }
  .video-progress-fill { height: 100%; background: var(--gold); border-radius: 99px; }
  .video-ctrl-row { display: flex; align-items: center; gap: 12px; }
  .video-ctrl-btn { background: none; border: none; cursor: pointer; color: #fff; font-size: 18px; }
  .video-time { font-size: 13px; color: rgba(255,255,255,0.8); margin-left: 4px; }
  .lesson-list-item {
    display: flex; align-items: center; gap: 12px; padding: 12px 16px;
    border-radius: 10px; cursor: pointer; transition: var(--transition);
    border: 1px solid transparent; margin-bottom: 4px;
  }
  .lesson-list-item:hover { background: var(--surface2); }
  .lesson-list-item.active { background: rgba(14,165,176,0.08); border-color: rgba(14,165,176,0.2); }
  .lesson-num {
    width: 28px; height: 28px; border-radius: 7px; background: var(--surface2);
    display: flex; align-items: center; justify-content: center;
    font-size: 12px; font-weight: 700; flex-shrink: 0;
  }
  .lesson-done { background: var(--green); color: #fff; }
  .lesson-current { background: var(--teal); color: #fff; }
  .lesson-info { flex: 1; }
  .lesson-title { font-size: 13px; font-weight: 600; }
  .lesson-duration { font-size: 12px; color: var(--muted); }
  .lesson-lock { color: var(--muted); font-size: 14px; }

  /* ── NOTIFICATIONS ── */
  .notif-panel {
    position: absolute; top: 56px; right: 0; width: 340px;
    background: var(--white); border-radius: var(--radius-lg);
    border: 1px solid var(--border); box-shadow: var(--shadow-lg); z-index: 200; overflow: hidden;
  }
  .notif-header { padding: 16px 20px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
  .notif-header span { font-family: var(--font-head); font-weight: 700; }
  .notif-item { padding: 14px 20px; display: flex; gap: 12px; border-bottom: 1px solid var(--border); transition: var(--transition); }
  .notif-item:hover { background: var(--surface); }
  .notif-item:last-child { border-bottom: none; }
  .notif-dot-badge { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; margin-top: 5px; }
  .notif-content { flex: 1; }
  .notif-msg { font-size: 13px; line-height: 1.5; }
  .notif-time { font-size: 11px; color: var(--muted); margin-top: 3px; }

  /* ── HOME PAGE HERO ── */
  .home-hero {
    background: linear-gradient(135deg, var(--ink) 0%, #1e2438 100%);
    border-radius: var(--radius-lg); padding: 40px 44px;
    display: flex; align-items: center; gap: 40px; margin-bottom: 32px; overflow: hidden; position: relative;
  }
  .home-hero-content { flex: 1; position: relative; z-index: 1; }
  .home-hero h2 { font-family: var(--font-head); font-size: 34px; font-weight: 800; color: #fff; line-height: 1.2; margin-bottom: 12px; }
  .home-hero h2 span { color: var(--gold); }
  .home-hero p { color: rgba(255,255,255,0.55); font-size: 15px; margin-bottom: 24px; max-width: 400px; }
  .home-hero-emoji { font-size: 120px; flex-shrink: 0; }
  .home-hero-chips { display: flex; gap: 10px; flex-wrap: wrap; }
  .hero-chip {
    padding: 6px 14px; border-radius: 99px; font-size: 12px; font-weight: 600;
    background: rgba(255,255,255,0.1); color: rgba(255,255,255,0.8); border: 1px solid rgba(255,255,255,0.15);
  }
  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
  .section-title { font-family: var(--font-head); font-size: 20px; font-weight: 800; }

  /* ── RECOMMENDATION CARD ── */
  .rec-card {
    background: var(--white); border-radius: var(--radius-lg); padding: 18px;
    border: 1px solid var(--border); display: flex; gap: 14px; align-items: flex-start;
    transition: var(--transition); cursor: pointer; margin-bottom: 12px;
  }
  .rec-card:hover { box-shadow: var(--shadow); border-color: transparent; }
  .rec-emoji { font-size: 38px; flex-shrink: 0; }
  .rec-match {
    display: inline-block; padding: 2px 8px; background: rgba(34,197,94,0.12);
    color: #15803d; font-size: 11px; font-weight: 700; border-radius: 99px; margin-bottom: 4px;
  }
  .rec-title { font-family: var(--font-head); font-size: 14px; font-weight: 700; margin-bottom: 3px; }
  .rec-meta { font-size: 12px; color: var(--muted); }

  /* ── ACHIEVEMENT ── */
  .achievement {
    display: flex; align-items: center; gap: 14px; padding: 14px; border-radius: var(--radius);
    border: 1px solid var(--border); background: var(--white); margin-bottom: 10px;
    transition: var(--transition);
  }
  .achievement:hover { box-shadow: var(--shadow); }
  .ach-icon {
    width: 48px; height: 48px; border-radius: 12px;
    display: flex; align-items: center; justify-content: center; font-size: 24px; flex-shrink: 0;
  }
  .ach-locked { filter: grayscale(1); opacity: 0.5; }
  .ach-info { flex: 1; }
  .ach-title { font-size: 14px; font-weight: 700; }
  .ach-desc { font-size: 12px; color: var(--muted); margin-top: 2px; }
  .ach-coins { font-family: var(--font-head); font-weight: 800; color: var(--gold); font-size: 14px; }

  /* ── REFERRAL ── */
  .referral-hero {
    background: linear-gradient(135deg, var(--ink) 0%, #1e3a5f 100%);
    border-radius: var(--radius-lg); padding: 32px; margin-bottom: 24px;
    color: #fff; position: relative; overflow: hidden;
  }
  .referral-hero::before {
    content: '🎁'; position: absolute; right: -20px; top: -30px;
    font-size: 180px; opacity: 0.08; pointer-events: none;
  }
  .referral-code-box {
    background: rgba(255,255,255,0.1); border: 2px dashed rgba(255,255,255,0.3);
    border-radius: 16px; padding: 24px; text-align: center; margin: 20px 0;
  }
  .referral-code {
    font-family: var(--font-head); font-size: 36px; font-weight: 800;
    letter-spacing: 4px; color: var(--gold); margin: 12px 0;
  }
  .referral-stats-row { display: flex; gap: 16px; }
  .referral-stat {
    flex: 1; background: var(--white); border-radius: 14px; padding: 20px;
    text-align: center;
  }
  .referral-stat-val { font-family: var(--font-head); font-size: 28px; font-weight: 800; color: var(--ink); }
  .referral-stat-label { font-size: 12px; color: var(--muted); margin-top: 4px; }
  .referral-input-box {
    background: var(--white); border-radius: var(--radius-lg); padding: 24px;
    border: 1px solid var(--border);
  }
  .referral-success {
    background: rgba(34,197,94,0.1); border: 2px solid var(--green); border-radius: 12px;
    padding: 16px; margin-top: 16px; display: flex; align-items: center; gap: 12px;
  }
  .referral-table { width: 100%; border-collapse: collapse; }
  .referral-table th { text-align: left; padding: 12px; border-bottom: 2px solid var(--border); font-size: 12px; color: var(--muted); text-transform: uppercase; letter-spacing: 0.05em; }
  .referral-table td { padding: 14px 12px; border-bottom: 1px solid var(--border); font-size: 14px; }
  .referral-table tr:last-child td { border-bottom: none; }
  .referral-status { padding: 4px 10px; border-radius: 99px; font-size: 11px; font-weight: 700; }
  .referral-status.pending { background: rgba(245,166,35,0.15); color: #b07c10; }
  .referral-status.earned { background: rgba(34,197,94,0.12); color: #15803d; }

  /* ── TOAST ── */
  .toast-container {
    position: fixed; bottom: 24px; right: 24px; z-index: 9999;
    display: flex; flex-direction: column; gap: 10px;
    pointer-events: none;
  }
  .toast {
    padding: 14px 20px; border-radius: 12px; font-size: 14px; font-weight: 500;
    display: flex; align-items: center; gap: 10px; min-width: 280px;
    box-shadow: var(--shadow-lg); pointer-events: all;
    animation: slideUp 0.3s ease; background: var(--ink); color: #fff;
  }
  .toast-success { background: #14532d; border-left: 4px solid var(--green); }
  .toast-coin { background: #422006; border-left: 4px solid var(--gold); }
  .toast-info { background: var(--ink); border-left: 4px solid var(--teal); }
  @keyframes slideUp { from { opacity:0; transform: translateY(20px); } to { opacity:1; transform: translateY(0); } }

  /* ── STREAKS ── */
  .streak-dots { display: flex; gap: 6px; }
  .streak-dot {
    width: 28px; height: 28px; border-radius: 7px;
    display: flex; align-items: center; justify-content: center; font-size: 13px;
    background: var(--surface2); color: var(--muted); font-weight: 700;
  }
  .streak-dot.active { background: var(--gold); color: #fff; }
  .streak-dot.partial { background: rgba(245,166,35,0.25); color: var(--gold); }

  /* ── EMPTY / SECTION DIVIDERS ── */
  .section-divider { height: 1px; background: var(--border); margin: 24px 0; }
  .chip-row { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
  .filter-chip {
    padding: 6px 14px; border-radius: 99px; font-size: 13px; font-weight: 600;
    background: var(--white); border: 1.5px solid var(--border); color: var(--muted); cursor: pointer;
    transition: var(--transition);
  }
  .filter-chip:hover { border-color: var(--ink); color: var(--ink); }
  .filter-chip.active { background: var(--ink); border-color: var(--ink); color: #fff; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1100px) {
    .grid-4 { grid-template-columns: repeat(2,1fr); }
    .grid-12 { grid-template-columns: 1fr; }
  }
  @media (max-width: 768px) {
    .sidebar { width: 68px; }
    .main-content { margin-left: 68px; }
    .page { padding: 20px 16px; }
    .grid-3, .grid-2 { grid-template-columns: 1fr; }
    .auth-left { display: none; }
    .auth-right { width: 100%; }
    .home-hero-emoji { display: none; }
  }
  @media (max-width: 480px) {
    .grid-4 { grid-template-columns: 1fr; }
    .topbar { padding: 0 14px; }
  }
`;

// ─── DATA ────────────────────────────────────────────────────
const COURSES = [
  { id:1, title:"Web Development Bootcamp", instructor:"Sarah Chen", emoji:"💻", category:"Dev",
    rating:4.9, students:12500, lessons:48, duration:"32h", price:0, color:"#0ea5b0",
    description:"Master HTML, CSS, JavaScript, React & Node.js from scratch to deployment.", enrolled:true, progress:68 },
  { id:2, title:"Data Science with Python", instructor:"James Okafor", emoji:"📊", category:"Data",
    rating:4.8, students:8900, lessons:62, duration:"45h", price:499, color:"#8b5cf6",
    description:"Pandas, NumPy, Scikit-learn, visualization and machine learning fundamentals.", enrolled:true, progress:32 },
  { id:3, title:"UI/UX Design Masterclass", instructor:"Priya Sharma", emoji:"🎨", category:"Design",
    rating:4.7, students:6200, lessons:35, duration:"22h", price:299, color:"#e8445a",
    description:"Figma, Prototyping, User Research and full Design System creation.", enrolled:false, progress:0 },
  { id:4, title:"Machine Learning A–Z", instructor:"Dr. Liu Wei", emoji:"🤖", category:"AI",
    rating:4.9, students:21000, lessons:80, duration:"56h", price:599, color:"#f5a623",
    description:"Supervised, unsupervised learning, neural networks and deep learning.", enrolled:false, progress:0 },
  { id:5, title:"Digital Marketing Pro", instructor:"Alex Torres", emoji:"📱", category:"Marketing",
    rating:4.6, students:4800, lessons:28, duration:"18h", price:0, color:"#22c55e",
    description:"SEO, SEM, Social Media Marketing, Email campaigns and analytics.", enrolled:true, progress:90 },
  { id:6, title:"Cybersecurity Essentials", instructor:"Nina Volkov", emoji:"🔐", category:"Security",
    rating:4.8, students:7100, lessons:44, duration:"28h", price:449, color:"#6366f1",
    description:"Ethical hacking, network security, cryptography and OWASP Top 10.", enrolled:false, progress:0 },
];

const FORUM_POSTS = [
  { id:1, author:"Arjun K.", avatar:"👨‍💻", time:"2h ago", title:"How to optimize React re-renders effectively?", excerpt:"I've been struggling with performance in my app. Using memo and useCallback doesn't seem to help in all cases. Has anyone faced this issue?", tags:["React","Performance","JavaScript"], likes:34, replies:12, views:256, liked:false },
  { id:2, author:"Meera S.", avatar:"👩‍🎓", time:"5h ago", title:"Best resources for learning SQL for data analysis?", excerpt:"Just starting the Data Science course and feeling overwhelmed by the SQL prerequisites. Any free resources or tips for beginners?", tags:["SQL","Data","Beginner"], likes:28, replies:19, views:189, liked:true },
  { id:3, author:"Carlos M.", avatar:"🧑‍🔬", time:"1d ago", title:"Completed UI/UX course – sharing my portfolio project!", excerpt:"Just finished the design masterclass and built a full case study. Would love feedback on my Figma prototype from the community!", tags:["Design","Portfolio","Figma"], likes:87, replies:31, views:512, liked:false },
  { id:4, author:"Fatima A.", avatar:"👩‍💼", time:"2d ago", title:"Coin redemption not working – bug report", excerpt:"When I try to redeem coins for the Advanced Python course, I get an error. Is anyone else experiencing this? I have 1800 coins.", tags:["Bug","Coins","Support"], likes:15, replies:8, views:133, liked:false },
];

const TRANSACTIONS = [
  { id:1, title:"Completed: Web Dev — Module 5", type:"earn", amount:"+50", icon:"🎓", color:"rgba(34,197,94,0.12)", date:"Today, 2:30 PM" },
  { id:2, title:"Quiz passed with 90% score!", type:"earn", amount:"+30", icon:"🏆", color:"rgba(245,166,35,0.12)", date:"Today, 11:00 AM" },
  { id:3, title:"Redeemed: 30-day Premium Access", type:"spend", amount:"-500", icon:"🎁", color:"rgba(232,68,90,0.1)", date:"Yesterday" },
  { id:4, title:"Daily login streak bonus", type:"earn", amount:"+10", icon:"🔥", color:"rgba(34,197,94,0.12)", date:"Yesterday" },
  { id:5, title:"Forum answer marked helpful", type:"earn", amount:"+15", icon:"💬", color:"rgba(14,165,176,0.12)", date:"2 days ago" },
  { id:6, title:"Completed: Data Science — Module 2", type:"earn", amount:"+50", icon:"🎓", color:"rgba(34,197,94,0.12)", date:"3 days ago" },
];

const REWARDS = [
  { id:1, title:"1-Month Premium", desc:"Access all paid courses free for 30 days", emoji:"⭐", cost:500, color:"rgba(245,166,35,0.12)" },
  { id:2, title:"Certificate Frame", desc:"Premium digital certificate with your name", emoji:"🏅", cost:200, color:"rgba(139,92,246,0.12)" },
  { id:3, title:"1-on-1 Mentoring", desc:"30-minute session with an expert instructor", emoji:"🧑‍🏫", cost:800, color:"rgba(14,165,176,0.12)" },
  { id:4, title:"Course Discount 50%", desc:"50% off any paid course of your choice", emoji:"🎟️", cost:350, color:"rgba(232,68,90,0.1)" },
  { id:5, title:"Study Group Access", desc:"Join exclusive premium study groups", emoji:"👥", cost:150, color:"rgba(34,197,94,0.12)" },
  { id:6, title:"Merch Bundle", desc:"EduLearn branded notebook, pen & mug", emoji:"🎒", cost:1000, color:"rgba(99,102,241,0.12)" },
];

const LEADERBOARD = [
  { name:"Arjun Kumar", coins:3450, xp:"Level 12", avatar:"👨‍💻" },
  { name:"Priya Nair", coins:3120, xp:"Level 11", avatar:"👩‍🎨" },
  { name:"Carlos Mendez", coins:2890, xp:"Level 10", avatar:"🧑‍🔬" },
  { name:"You", coins:2340, xp:"Level 9", avatar:"😊", isYou:true },
  { name:"Meera Singh", coins:2180, xp:"Level 8", avatar:"👩‍🎓" },
];

const LESSONS = [
  { id:1, title:"Introduction & Setup", duration:"8:24", done:true, videoUrl:"https://youtu.be/GxmfcnU3feo?si=G4O21m3B-cJQix85" },
  { id:2, title:"HTML Fundamentals", duration:"14:30", done:true, videoUrl:"https://youtu.be/GxmfcnU3feo?si=G4O21m3B-cJQix85" },
  { id:3, title:"CSS Box Model Deep Dive", duration:"18:15", done:true, videoUrl:"https://youtu.be/GxmfcnU3feo?si=G4O21m3B-cJQix85" },
  { id:4, title:"Flexbox & Grid Layouts", duration:"22:40", current:true, videoUrl:"https://youtu.be/GxmfcnU3feo?si=G4O21m3B-cJQix85" },
  { id:5, title:"JavaScript Basics", duration:"25:10", locked:false, videoUrl:"https://youtu.be/GxmfcnU3feo?si=G4O21m3B-cJQix85" },
  { id:6, title:"DOM Manipulation", duration:"19:50", locked:false, videoUrl:"https://youtu.be/GxmfcnU3feo?si=G4O21m3B-cJQix85" },
  { id:7, title:"Async JavaScript & APIs", duration:"30:20", locked:true, videoUrl:"https://youtu.be/GxmfcnU3feo?si=G4O21m3B-cJQix85" },
  { id:8, title:"React Introduction", duration:"28:00", locked:true, videoUrl:"https://youtu.be/GxmfcnU3feo?si=G4O21m3B-cJQix85" },
];

const QUIZ_QUESTIONS = [
  { q:"Which CSS property is used to create space between elements in a flex container?",
    opts:["justify-content","gap","margin","padding"], answer:1 },
  { q:"What does 'DOM' stand for in web development?",
    opts:["Document Object Model","Data Object Manager","Dynamic Output Module","Document Order Manager"], answer:0 },
  { q:"Which JavaScript method removes the last element from an array?",
    opts:["shift()","pop()","splice()","remove()"], answer:1 },
  { q:"What is the correct CSS syntax to make text bold?",
    opts:["font-style: bold","text-weight: bold","font-weight: bold","font: bold"], answer:2 },
  { q:"In React, what hook is used to manage component state?",
    opts:["useEffect","useContext","useState","useRef"], answer:2 },
];

const ACHIEVEMENTS = [
  { title:"First Step", desc:"Complete your first lesson", icon:"👣", coins:10, earned:true },
  { title:"Week Warrior", desc:"Maintain a 7-day streak", icon:"🔥", coins:50, earned:true },
  { title:"Quiz Master", desc:"Score 100% on any quiz", icon:"🧠", coins:100, earned:true },
  { title:"Forum Helper", desc:"Get 10 helpful answers", icon:"🤝", coins:75, earned:false },
  { title:"Speedrunner", desc:"Complete a course in under 7 days", icon:"⚡", coins:150, earned:false },
  { title:"Polymath", desc:"Enroll in 5 different courses", icon:"📚", coins:200, earned:false },
];

const NOTIFICATIONS = [
  { msg:"🎉 You earned 50 coins for completing Module 5!", time:"2 min ago", color:"var(--gold)" },
  { msg:"💬 Arjun replied to your forum post", time:"30 min ago", color:"var(--teal)" },
  { msg:"📚 New course recommended: Cybersecurity Basics", time:"1h ago", color:"var(--purple)" },
  { msg:"🏆 You climbed to rank #4 on the leaderboard!", time:"3h ago", color:"var(--rose)" },
];

// ─── COMPONENTS ──────────────────────────────────────────────

function Toast({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span>{t.icon}</span>{t.msg}
        </div>
      ))}
    </div>
  );
}

function ProgressBar({ value, type="gold", style={} }) {
  return (
    <div className="progress-wrap" style={style}>
      <div className={`progress-fill progress-fill-${type}`} style={{ width: `${value}%` }} />
    </div>
  );
}

function Sidebar({ page, setPage, collapsed, setCollapsed, coins }) {
  const nav = [
    { label:"Main", items:[
      { id:"home", icon:"🏠", text:"Home" },
      { id:"dashboard", icon:"📊", text:"Dashboard" },
    ]},
    { label:"Learn", items:[
      { id:"courses", icon:"📚", text:"Courses" },
      { id:"lesson", icon:"▶️", text:"Learn Now" },
      { id:"assessment", icon:"✅", text:"Assessment" },
    ]},
    { label:"Community", items:[
      { id:"forum", icon:"💬", text:"Forum", badge:3 },
      { id:"wallet", icon:"💰", text:"Wallet & Rewards" },
    ]},
    { label:"Earn", items:[
      { id:"referral", icon:"🎁", text:"Referral" },
    ]},
  ];
  return (
    <div className={`sidebar ${collapsed ? "sidebar-collapsed" : ""}`}>
      <div className="sidebar-logo">
        <div className="logo-mark">EL</div>
        {!collapsed && <div>
          <div className="logo-text">EduLearn</div>
          <div className="logo-sub">Smart LMS</div>
        </div>}
      </div>
      {!collapsed && (
        <div className="coin-widget" style={{margin:"16px 12px 20px",flexShrink:0}}>
          <div className="coin-widget-label">My Coins</div>
          <div className="coin-widget-amount">💰 {coins.toLocaleString()}</div>
          <div className="coin-widget-sub">↑ +80 this week</div>
        </div>
      )}
      {nav.map(section => (
        <div className="nav-section" key={section.label}>
          {!collapsed && <div className="nav-label">{section.label}</div>}
          {section.items.map(item => (
            <button key={item.id} className={`nav-item ${page===item.id?"active":""}`} onClick={()=>setPage(item.id)}>
              <span className="nav-icon">{item.icon}</span>
              {!collapsed && <span>{item.text}</span>}
              {!collapsed && item.badge && <span className="nav-badge">{item.badge}</span>}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}

function Topbar({ page, collapsed, setCollapsed, coins, showNotif, setShowNotif, userName }) {
  const labels = { home:"Home", dashboard:"My Dashboard", courses:"Course Library",
    lesson:"Learning Room", assessment:"Quiz & Assessment", forum:"Discussion Forum", 
    wallet:"Wallet & Rewards", referral:"Refer & Earn" };

  const getInitials = (name) => {
    if (!name) return "U";
    const words = name.trim().split(/\s+/);
    if (words.length === 1) return words[0].charAt(0).toUpperCase();
    return words.slice(0, 2).map(w => w.charAt(0).toUpperCase()).join("");
  };

  return (
    <div className="topbar">
      <button className="topbar-toggle" onClick={()=>setCollapsed(c=>!c)}>{collapsed?"→":"←"}</button>
      <div className="topbar-search">
        <span style={{color:"var(--muted)"}}>🔍</span>
        <input placeholder="Search courses, topics, instructors..." />
      </div>
      <div className="topbar-actions">
        <div style={{position:"relative"}}>
          <button className="topbar-btn" onClick={()=>setShowNotif(s=>!s)}>
            🔔<div className="notif-dot" />
          </button>
          {showNotif && (
            <div className="notif-panel">
              <div className="notif-header">
                <span>Notifications</span>
                <button style={{background:"none",border:"none",color:"var(--muted)",cursor:"pointer",fontSize:12}} onClick={()=>setShowNotif(false)}>Clear all</button>
              </div>
              {NOTIFICATIONS.map((n,i) => (
                <div className="notif-item" key={i}>
                  <div className="notif-dot-badge" style={{background:n.color}} />
                  <div className="notif-content">
                    <div className="notif-msg">{n.msg}</div>
                    <div className="notif-time">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        <button className="topbar-btn">⚙️</button>
        <div className="topbar-avatar">{getInitials(userName)}</div>
      </div>
    </div>
  );
}

// ── HOME PAGE ─────────────────────────────────────────────────
function HomePage({ setPage }) {
  const featured = COURSES.slice(0,3);
  const [filter, setFilter] = useState("All");
  const cats = ["All","Dev","Data","Design","AI","Marketing"];
  const filtered = filter==="All" ? COURSES : COURSES.filter(c=>c.category===filter);
  return (
    <div className="page">
      <div className="home-hero">
        <div className="home-hero-content">
          <h2>Level up your skills,<br/>earn <span>real rewards</span> 💰</h2>
          <p>Learn from top instructors, complete challenges, earn coins and unlock exclusive rewards on your journey.</p>
          <div className="home-hero-chips">
            {["500+ Courses","Coin Rewards","Certificates","Live Forum"].map(c=>(
              <div className="hero-chip" key={c}>{c}</div>
            ))}
          </div>
          <div style={{marginTop:24,display:"flex",gap:12}}>
            <button className="btn btn-gold" onClick={()=>setPage("courses")}>Browse Courses</button>
            <button className="btn btn-outline" style={{color:"#fff",borderColor:"rgba(255,255,255,0.2)"}} onClick={()=>setPage("dashboard")}>My Progress</button>
          </div>
        </div>
        <div className="home-hero-emoji">🎓</div>
      </div>

      {/* STATS ROW */}
      <div className="grid-4" style={{marginBottom:32}}>
        {[
          {icon:"🎓",val:"500+",label:"Courses Available",color:"rgba(14,165,176,0.12)",trend:"+12 this month"},
          {icon:"👥",val:"48K",label:"Active Learners",color:"rgba(245,166,35,0.12)",trend:"+840 this week"},
          {icon:"🏆",val:"1.2M",label:"Coins Awarded",color:"rgba(139,92,246,0.12)",trend:"↑ All time"},
          {icon:"⭐",val:"4.8",label:"Avg. Course Rating",color:"rgba(34,197,94,0.12)",trend:"Top rated platform"},
        ].map(s=>(
          <div className="stat-card" key={s.label}>
            <div className="stat-icon" style={{background:s.color}}>{s.icon}</div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-trend trend-up">↗ {s.trend}</div>
          </div>
        ))}
      </div>

      {/* FEATURED */}
      <div className="section-header">
        <div className="section-title">⭐ Featured Courses</div>
        <button className="btn btn-outline btn-sm" onClick={()=>setPage("courses")}>View All →</button>
      </div>
      <div className="grid-3" style={{marginBottom:36}}>
        {featured.map(c=><CourseCard key={c.id} course={c} onView={()=>setPage("lesson")} />)}
      </div>

      {/* FILTER + ALL */}
      <div className="section-header">
        <div className="section-title">📚 All Courses</div>
      </div>
      <div className="chip-row">
        {cats.map(c=>(
          <button key={c} className={`filter-chip ${filter===c?"active":""}`} onClick={()=>setFilter(c)}>{c}</button>
        ))}
      </div>
      <div className="grid-3">
        {filtered.map(c=><CourseCard key={c.id} course={c} onView={()=>setPage("lesson")} />)}
      </div>

      {/* RECOMMENDATIONS */}
      <div style={{marginTop:36}}>
        <div className="section-header">
          <div className="section-title">🤖 Recommended For You</div>
          <span className="badge badge-teal">AI Powered</span>
        </div>
        <p style={{color:"var(--muted)",fontSize:14,marginBottom:18}}>Based on your learning history and interests in Web Development & Design</p>
        {[COURSES[2],COURSES[3],COURSES[5]].map(c=>(
          <div className="rec-card" key={c.id} onClick={()=>setPage("courses")}>
            <div className="rec-emoji">{c.emoji}</div>
            <div>
              <div className="rec-match">98% Match</div>
              <div className="rec-title">{c.title}</div>
              <div className="rec-meta">{c.instructor} · {c.lessons} lessons · {c.duration}</div>
            </div>
            <div style={{marginLeft:"auto"}}>
              <div className="course-price" style={{color:c.price===0?"var(--green)":"var(--text)"}}>
                {c.price===0?"Free":"₹"+c.price}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CourseCard({ course: c, onView }) {
  return (
    <div className="course-card" onClick={onView}>
      <div className="course-thumb" style={{background:c.color+"22"}}>
        <span style={{fontSize:56}}>{c.emoji}</span>
        <div className="course-thumb-overlay" />
        <div className="course-play">▶</div>
        {c.enrolled && (
          <div style={{position:"absolute",top:10,right:10,background:"rgba(0,0,0,0.6)",color:"#fff",
            fontSize:11,fontWeight:700,padding:"3px 8px",borderRadius:99}}>
            Enrolled
          </div>
        )}
      </div>
      <div className="course-body">
        <div className="course-meta">
          <span className="badge badge-muted" style={{fontSize:11}}>{c.category}</span>
          {c.price===0 && <span className="badge badge-free">Free</span>}
        </div>
        <div className="course-title">{c.title}</div>
        <div className="course-instructor">by {c.instructor}</div>
        <div className="course-stats">
          <span className="course-rating">★ {c.rating}</span>
          <span>({(c.students/1000).toFixed(1)}k students)</span>
          <span>· {c.lessons} lessons</span>
        </div>
        {c.enrolled && (
          <div style={{marginTop:10}}>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:5}}>
              <span style={{color:"var(--muted)"}}>Progress</span>
              <span style={{fontWeight:700}}>{c.progress}%</span>
            </div>
            <ProgressBar value={c.progress} type="teal" />
          </div>
        )}
      </div>
      <div className="course-footer">
        <div className={`course-price ${c.price===0?"course-price-free":""}`}>
          {c.price===0 ? "Free" : `₹${c.price}`}
        </div>
        <button className="btn btn-sm btn-primary" onClick={e=>{e.stopPropagation();onView();}}>
          {c.enrolled?"Continue":"Enroll"}
        </button>
      </div>
    </div>
  );
}

// ── DASHBOARD ─────────────────────────────────────────────────
function DashboardPage({ coins, setPage }) {
  return (
    <div className="page">
      <div className="page-title">Good morning, Rahul 👋</div>
      <div className="page-sub">You're on a 7-day streak! Keep it up and earn bonus coins.</div>

      {/* STREAK */}
      <div className="card" style={{marginBottom:24,display:"flex",alignItems:"center",gap:20,flexWrap:"wrap"}}>
        <div>
          <div style={{fontSize:13,fontWeight:600,marginBottom:8,color:"var(--muted)"}}>WEEKLY STREAK 🔥</div>
          <div className="streak-dots">
            {["M","T","W","T","F","S","S"].map((d,i)=>(
              <div key={i} className={`streak-dot ${i<5?"active":i===5?"partial":""}`}>{d}</div>
            ))}
          </div>
        </div>
        <div style={{marginLeft:"auto",textAlign:"right"}}>
          <div style={{fontFamily:"var(--font-head)",fontSize:32,fontWeight:800,color:"var(--gold)"}}>🔥 7</div>
          <div style={{fontSize:12,color:"var(--muted)"}}>Day streak</div>
        </div>
        <div style={{background:"rgba(245,166,35,0.1)",borderRadius:10,padding:"12px 20px",textAlign:"center"}}>
          <div style={{fontSize:20,fontWeight:800,fontFamily:"var(--font-head)",color:"var(--gold)"}}>+25</div>
          <div style={{fontSize:11,color:"var(--muted)"}}>bonus coins tomorrow</div>
        </div>
      </div>

      {/* STATS */}
      <div className="grid-4" style={{marginBottom:24}}>
        {[
          {icon:"💰",val:coins.toLocaleString(),label:"Total Coins",color:"rgba(245,166,35,0.12)"},
          {icon:"📚",val:"3",label:"Enrolled Courses",color:"rgba(14,165,176,0.12)"},
          {icon:"✅",val:"127",label:"Lessons Done",color:"rgba(34,197,94,0.12)"},
          {icon:"🏅",val:"#4",label:"Leaderboard Rank",color:"rgba(139,92,246,0.12)"},
        ].map(s=>(
          <div className="stat-card" key={s.label}>
            <div className="stat-icon" style={{background:s.color}}>{s.icon}</div>
            <div className="stat-value">{s.val}</div>
            <div className="stat-label">{s.label}</div>
            <div className="stat-bg">{s.icon}</div>
          </div>
        ))}
      </div>

      <div className="grid-12">
        <div>
          {/* ENROLLED COURSES */}
          <div className="section-header">
            <div className="section-title">My Courses</div>
            <button className="btn btn-outline btn-sm" onClick={()=>setPage("courses")}>+ Enroll New</button>
          </div>
          {COURSES.filter(c=>c.enrolled).map(c=>(
            <div key={c.id} className="card" style={{marginBottom:14,display:"flex",gap:16,alignItems:"center"}}>
              <div style={{width:56,height:56,borderRadius:12,background:c.color+"22",
                display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,flexShrink:0}}>
                {c.emoji}
              </div>
              <div style={{flex:1}}>
                <div style={{fontFamily:"var(--font-head)",fontWeight:700,marginBottom:4}}>{c.title}</div>
                <div style={{fontSize:12,color:"var(--muted)",marginBottom:8}}>by {c.instructor}</div>
                <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:5}}>
                  <span style={{color:"var(--muted)"}}>{c.progress}% complete</span>
                  <span style={{fontWeight:600}}>{Math.round(c.lessons*c.progress/100)}/{c.lessons} lessons</span>
                </div>
                <ProgressBar value={c.progress} type={c.progress>70?"green":c.progress>40?"teal":"gold"} />
              </div>
              <button className="btn btn-teal btn-sm" onClick={()=>setPage("lesson")}>Resume →</button>
            </div>
          ))}

          {/* ACHIEVEMENTS */}
          <div className="section-header" style={{marginTop:28}}>
            <div className="section-title">🏅 Achievements</div>
            <span className="badge badge-gold">{ACHIEVEMENTS.filter(a=>a.earned).length}/{ACHIEVEMENTS.length} Earned</span>
          </div>
          <div className="grid-2">
            {ACHIEVEMENTS.map((a,i)=>(
              <div key={i} className={`achievement ${!a.earned?"ach-locked":""}`}>
                <div className="ach-icon" style={{background:a.earned?"rgba(245,166,35,0.15)":"var(--surface2)"}}>{a.icon}</div>
                <div className="ach-info">
                  <div className="ach-title">{a.title}</div>
                  <div className="ach-desc">{a.desc}</div>
                </div>
                <div className="ach-coins">💰 +{a.coins}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SIDEBAR */}
        <div>
          {/* LEADERBOARD */}
          <div className="card" style={{marginBottom:20}}>
            <div className="card-title" style={{marginBottom:16}}>🏆 Leaderboard</div>
            {LEADERBOARD.map((l,i)=>(
              <div key={i} className="leader-row" style={l.isYou?{background:"rgba(245,166,35,0.07)",borderRadius:10,margin:"0 -8px",padding:"10px 8px"}:{}}>
                <div className={`leader-rank ${i===0?"rank-1":i===1?"rank-2":i===2?"rank-3":"rank-other"}`}>{i+1}</div>
                <div className="leader-avatar" style={{background:`hsl(${i*60},70%,85%)`}}>{l.avatar}</div>
                <div className="leader-info">
                  <div className="leader-name">{l.isYou?"You (Rahul)":l.name}</div>
                  <div className="leader-xp">{l.xp}</div>
                </div>
                <div className="leader-coins">💰 {l.coins.toLocaleString()}</div>
              </div>
            ))}
          </div>

          {/* RECOMMENDATIONS */}
          <div className="card">
            <div className="card-title" style={{marginBottom:4}}>🤖 For You</div>
            <div className="card-sub" style={{marginBottom:16}}>AI-powered picks</div>
            {[COURSES[2],COURSES[3]].map(c=>(
              <div key={c.id} style={{display:"flex",gap:10,alignItems:"center",padding:"10px 0",borderBottom:"1px solid var(--border)"}}>
                <div style={{fontSize:28}}>{c.emoji}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:700,lineHeight:1.3}}>{c.title}</div>
                  <div style={{fontSize:11,color:"var(--muted)"}}>{c.instructor}</div>
                </div>
                <button className="btn btn-sm btn-outline" onClick={()=>setPage("courses")}>View</button>
              </div>
            ))}
            <button className="btn btn-outline btn-sm btn-full" style={{marginTop:14}} onClick={()=>setPage("home")}>See All Recs →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── LESSON PAGE ───────────────────────────────────────────────
function LessonPage({ addToast, addCoins }) {
  const [playing, setPlaying] = useState(false);
  const [videoProgress, setVideoProgress] = useState(35);
  const [activeLesson, setActiveLesson] = useState(3);
  const [tab, setTab] = useState("lessons");

  useEffect(() => {
    let interval;
    if (playing) {
      interval = setInterval(() => {
        setVideoProgress(p => {
          if (p >= 100) { clearInterval(interval); setPlaying(false);
            addToast("🎉 Lesson completed!", "success");
            addCoins(20, "Lesson completed! +20 coins");
            return 100; }
          return p + 0.5;
        });
      }, 200);
    }
    return () => clearInterval(interval);
  }, [playing]);

  const getYouTubeEmbedUrl = (url) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : "";
  };

  const course = COURSES[0];
  const lesson = LESSONS[activeLesson];

  return (
    <div className="page">
      <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
        <div style={{fontSize:22}}>{course.emoji}</div>
        <div>
          <div className="page-title" style={{marginBottom:0,fontSize:20}}>{course.title}</div>
          <div style={{fontSize:13,color:"var(--muted)"}}>by {course.instructor}</div>
        </div>
        <div style={{marginLeft:"auto",display:"flex",gap:10}}>
          <span className="badge badge-teal">68% Complete</span>
          <span className="badge badge-gold">💰 Earn 50 coins on completion</span>
        </div>
      </div>

      <div className="grid-12">
        <div>
          {/* VIDEO */}
          <div className="video-player">
            {lesson.videoUrl ? (
              <iframe
                width="100%"
                height="400"
                src={getYouTubeEmbedUrl(lesson.videoUrl)}
                title={lesson.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <>
                <div className="video-placeholder">🎬</div>
                <button className="video-play-btn" onClick={()=>setPlaying(p=>!p)}>
                  {playing ? "⏸" : "▶"}
                </button>
                <div className="video-controls">
                  <div className="video-progress">
                    <div className="video-progress-fill" style={{width:`${videoProgress}%`}} />
                  </div>
                  <div className="video-ctrl-row">
                    <button className="video-ctrl-btn" onClick={()=>setPlaying(p=>!p)}>{playing?"⏸":"▶"}</button>
                    <button className="video-ctrl-btn">⏭</button>
                    <span className="video-time">{Math.floor(videoProgress*22/100)}:
                      {String(Math.floor((videoProgress*22/100)%1*60)).padStart(2,'0')} / 22:40</span>
                    <span style={{marginLeft:"auto"}} className="video-ctrl-btn">⛶</span>
                    <span className="video-ctrl-btn">🔊</span>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="card" style={{marginBottom:20}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
              <div>
                <div className="card-title" style={{fontSize:18}}>{lesson.title}</div>
                <div className="card-sub">Module 1 · Lesson {activeLesson+1} of {LESSONS.length}</div>
              </div>
              <div style={{display:"flex",gap:8}}>
                <button className="btn btn-outline btn-sm">← Prev</button>
                <button className="btn btn-teal btn-sm" onClick={()=>{
                  setActiveLesson(l=>Math.min(l+1,LESSONS.length-1));
                  setVideoProgress(0); setPlaying(false);
                  addToast("📖 Next lesson loaded","info");
                }}>Next →</button>
              </div>
            </div>
            <div style={{fontSize:14,color:"var(--muted)",lineHeight:1.7}}>
              In this lesson, we'll master CSS Flexbox and Grid — the two most powerful layout tools in modern web development. You'll learn to build complex, responsive layouts with minimal code. We'll cover flex-direction, justify-content, align-items, and complete grid template areas.
            </div>
          </div>

          {/* TABS */}
          <div className="tabs" style={{marginBottom:20}}>
            {["Overview","Resources","Notes","Q&A"].map(t=>(
              <button key={t} className={`tab ${tab===t?"active":""}`} onClick={()=>setTab(t)}>{t}</button>
            ))}
          </div>
          {tab==="Overview" && (
            <div className="card">
              <div className="card-title" style={{marginBottom:12}}>What you'll learn</div>
              {["CSS Flexbox container and item properties","CSS Grid layout fundamentals",
                "Responsive design patterns with media queries","Building real-world layouts"].map((item,i)=>(
                <div key={i} style={{display:"flex",gap:10,marginBottom:8,fontSize:14}}>
                  <span style={{color:"var(--green)"}}>✓</span>{item}
                </div>
              ))}
            </div>
          )}
          {tab==="Resources" && (
            <div className="card">
              {["MDN Web Docs – Flexbox Guide","CSS-Tricks – A Complete Guide to Grid",
                "Starter code (ZIP)","Practice exercises (PDF)"].map((r,i)=>(
                <div key={i} style={{display:"flex",gap:10,padding:"10px 0",borderBottom:"1px solid var(--border)",fontSize:14}}>
                  <span>{i<2?"🌐":"📁"}</span>{r}
                  <button className="btn btn-sm btn-outline" style={{marginLeft:"auto"}}>↓ Download</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* LESSON LIST */}
        <div>
          <div className="card">
            <div className="card-title" style={{marginBottom:4}}>Course Content</div>
            <div className="card-sub" style={{marginBottom:16}}>
              {LESSONS.filter(l=>l.done).length}/{LESSONS.length} lessons completed
            </div>
            <ProgressBar value={course.progress} type="teal" style={{marginBottom:16}} />
            {LESSONS.map((l,i)=>(
              <div key={i} className={`lesson-list-item ${i===activeLesson?"active":""}`}
                onClick={()=>{if(!l.locked){setActiveLesson(i);setVideoProgress(0);setPlaying(false);}}}>
                <div className={`lesson-num ${l.done?"lesson-done":i===activeLesson?"lesson-current":""}`}>
                  {l.done?"✓":i===activeLesson?"▶":i+1}
                </div>
                <div className="lesson-info">
                  <div className="lesson-title">{l.title}</div>
                  <div className="lesson-duration">⏱ {l.duration}</div>
                </div>
                {l.locked && <span className="lesson-lock">🔒</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── ASSESSMENT PAGE ───────────────────────────────────────────
function AssessmentPage({ addToast, addCoins }) {
  const [phase, setPhase] = useState("intro"); // intro | quiz | result
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (phase !== "quiz") return;
    const t = setInterval(() => setTimer(s => {
      if (s <= 1) { clearInterval(t); handleNext(); return 30; }
      return s - 1;
    }), 1000);
    return () => clearInterval(t);
  }, [phase, current]);

  const handleSelect = (i) => {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    const correct = i === QUIZ_QUESTIONS[current].answer;
    setAnswers(a => ({ ...a, [current]: correct }));
  };

  const handleNext = () => {
    if (current < QUIZ_QUESTIONS.length - 1) {
      setCurrent(c => c + 1); setSelected(null); setRevealed(false); setTimer(30);
    } else {
      const score = Object.values({...answers, [current]: selected===QUIZ_QUESTIONS[current].answer}).filter(Boolean).length;
      if (score >= 3) { addCoins(score*20, `Quiz score: ${score}/${QUIZ_QUESTIONS.length} · +${score*20} coins!`); }
      setPhase("result");
    }
  };

  const q = QUIZ_QUESTIONS[current];
  const finalScore = Object.values(answers).filter(Boolean).length;

  if (phase === "intro") return (
    <div className="page">
      <div className="quiz-wrap">
        <div className="card" style={{textAlign:"center",padding:40}}>
          <div style={{fontSize:64,marginBottom:16}}>🧠</div>
          <div className="page-title" style={{marginBottom:8}}>Web Development — Module 4 Quiz</div>
          <div style={{color:"var(--muted)",fontSize:15,marginBottom:28}}>
            Test your knowledge of Flexbox, Grid, JavaScript Arrays and React Hooks.
          </div>
          <div className="grid-3" style={{gap:16,marginBottom:28}}>
            {[{icon:"❓",val:"5",label:"Questions"},{icon:"⏱",val:"30s",label:"Per Question"},{icon:"💰",val:"100",label:"Max Coins"}].map(s=>(
              <div key={s.label} style={{background:"var(--surface)",borderRadius:12,padding:16}}>
                <div style={{fontSize:28}}>{s.icon}</div>
                <div style={{fontFamily:"var(--font-head)",fontWeight:800,fontSize:22}}>{s.val}</div>
                <div style={{fontSize:12,color:"var(--muted)"}}>{s.label}</div>
              </div>
            ))}
          </div>
          <button className="btn btn-gold btn-lg" onClick={()=>{ setPhase("quiz"); setCurrent(0); setAnswers({}); setSelected(null); setRevealed(false); setTimer(30); }}>
            Start Quiz →
          </button>
        </div>
      </div>
    </div>
  );

  if (phase === "result") {
    const pct = Math.round(finalScore/QUIZ_QUESTIONS.length*100);
    return (
      <div className="page">
        <div className="quiz-wrap">
          <div className="card" style={{textAlign:"center",padding:40}}>
            <div style={{fontSize:72,marginBottom:12}}>{pct>=80?"🏆":pct>=60?"😊":"😅"}</div>
            <div className="page-title" style={{marginBottom:4}}>{pct>=80?"Excellent!":pct>=60?"Good Job!":"Keep Practicing!"}</div>
            <div style={{color:"var(--muted)",marginBottom:28}}>You scored {finalScore} out of {QUIZ_QUESTIONS.length} questions</div>
            <div style={{background:"var(--surface)",borderRadius:16,padding:24,marginBottom:28}}>
              <div style={{fontFamily:"var(--font-head)",fontSize:56,fontWeight:800,color:pct>=80?"var(--green)":pct>=60?"var(--gold)":"var(--rose)"}}>{pct}%</div>
              <ProgressBar value={pct} type={pct>=80?"green":pct>=60?"gold":"rose"} style={{marginTop:12}}/>
            </div>
            <div style={{background:"rgba(245,166,35,0.1)",borderRadius:12,padding:16,marginBottom:24}}>
              <div style={{fontSize:28}}>💰</div>
              <div style={{fontFamily:"var(--font-head)",fontWeight:800,fontSize:24,color:"var(--gold)"}}>+{finalScore*20} Coins Earned!</div>
            </div>
            <div style={{display:"flex",gap:12,justifyContent:"center"}}>
              <button className="btn btn-outline" onClick={()=>setPhase("intro")}>Retake Quiz</button>
              <button className="btn btn-gold" onClick={()=>addToast("🎓 Next module unlocked!","success")}>Next Module →</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="quiz-wrap">
        <div className="quiz-header">
          <div className="quiz-progress-strip">
            {QUIZ_QUESTIONS.map((_,i)=>(
              <div key={i} className={`quiz-seg ${i<current?"done":i===current?"current":""}`}/>
            ))}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <div className="quiz-question-num">Question {current+1} of {QUIZ_QUESTIONS.length}</div>
            <div className="quiz-timer" style={{color:timer<10?"var(--rose)":"var(--gold)"}}>⏱ {timer}s</div>
          </div>
          <div className="quiz-question-text">{q.q}</div>
        </div>

        <div className="quiz-options">
          {q.opts.map((opt,i)=>{
            let cls = "quiz-option";
            if (revealed && i===q.answer) cls+=" correct";
            else if (revealed && i===selected) cls+=" wrong";
            else if (!revealed && i===selected) cls+=" selected";
            return (
              <div key={i} className={cls} onClick={()=>handleSelect(i)}>
                <div className="quiz-option-letter">{["A","B","C","D"][i]}</div>
                {opt}
                {revealed && i===q.answer && <span style={{marginLeft:"auto",fontSize:20}}>✓</span>}
                {revealed && i===selected && i!==q.answer && <span style={{marginLeft:"auto",fontSize:20}}>✗</span>}
              </div>
            );
          })}
        </div>

        {revealed && (
          <div style={{display:"flex",justifyContent:"flex-end"}}>
            <button className="btn btn-primary" onClick={handleNext}>
              {current<QUIZ_QUESTIONS.length-1?"Next Question →":"See Results 🏆"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── FORUM PAGE ────────────────────────────────────────────────
function ForumPage({ addToast }) {
  const [posts, setPosts] = useState(FORUM_POSTS);
  const [showNew, setShowNew] = useState(false);
  const [newPost, setNewPost] = useState({ title:"", body:"" });
  const [tab, setTab] = useState("All");

  const toggleLike = (id) => {
    setPosts(ps=>ps.map(p=>p.id===id?{...p,liked:!p.liked,likes:p.liked?p.likes-1:p.likes+1}:p));
  };

  const submit = () => {
    if (!newPost.title.trim()) return;
    setPosts(ps=>[{id:Date.now(),author:"You (Rahul)",avatar:"😊",time:"Just now",
      title:newPost.title,excerpt:newPost.body,tags:["General"],likes:0,replies:0,views:1,liked:false},...ps]);
    setNewPost({title:"",body:""});
    setShowNew(false);
    addToast("💬 Post published! +5 coins","coin");
  };

  return (
    <div className="page">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:20}}>
        <div>
          <div className="page-title">Discussion Forum</div>
          <div className="page-sub">Learn together, grow together</div>
        </div>
        <button className="btn btn-primary" onClick={()=>setShowNew(s=>!s)}>+ New Post</button>
      </div>

      {showNew && (
        <div className="card" style={{marginBottom:20,border:"2px solid var(--teal)"}}>
          <div className="card-title" style={{marginBottom:16}}>Create a Post</div>
          <div className="form-group">
            <label className="form-label">Title</label>
            <input className="form-input" placeholder="What's your question or topic?" value={newPost.title} onChange={e=>setNewPost(p=>({...p,title:e.target.value}))} />
          </div>
          <div className="form-group">
            <label className="form-label">Body</label>
            <textarea className="form-input" rows={4} placeholder="Describe in detail..." style={{resize:"vertical"}} value={newPost.body} onChange={e=>setNewPost(p=>({...p,body:e.target.value}))} />
          </div>
          <div style={{display:"flex",gap:10}}>
            <button className="btn btn-teal" onClick={submit}>Publish Post</button>
            <button className="btn btn-outline" onClick={()=>setShowNew(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{display:"flex",gap:20,alignItems:"flex-start"}}>
        <div style={{flex:1}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:20}}>
            <div className="tabs">
              {["All","Popular","My Posts","Unanswered"].map(t=>(
                <button key={t} className={`tab ${tab===t?"active":""}`} onClick={()=>setTab(t)}>{t}</button>
              ))}
            </div>
            <span style={{marginLeft:"auto",fontSize:13,color:"var(--muted)"}}>{posts.length} posts</span>
          </div>
          {posts.map(p=>(
            <div className="forum-post" key={p.id}>
              <div className="post-header">
                <div className="post-avatar" style={{background:"var(--surface2)"}}>{p.avatar}</div>
                <div className="post-meta">
                  <div className="post-author">{p.author}</div>
                  <div className="post-time">{p.time}</div>
                </div>
                <span className="badge badge-muted" style={{marginLeft:"auto"}}>👁 {p.views}</span>
              </div>
              <div className="post-title">{p.title}</div>
              <div className="post-excerpt">{p.excerpt}</div>
              <div className="post-tags">
                {p.tags.map(t=><span key={t} className="badge badge-teal">{t}</span>)}
              </div>
              <div className="post-actions">
                <div className={`post-action ${p.liked?"liked":""}`} onClick={()=>toggleLike(p.id)}>
                  {p.liked?"❤️":"🤍"} {p.likes}
                </div>
                <div className="post-action">💬 {p.replies} replies</div>
                <div className="post-action">🔖 Save</div>
                <button className="btn btn-sm btn-outline" style={{marginLeft:"auto"}} onClick={()=>addToast("📬 Reply added! +5 coins","coin")}>
                  Reply
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* SIDEBAR */}
        <div style={{width:280,flexShrink:0}}>
          <div className="card" style={{marginBottom:16}}>
            <div className="card-title" style={{marginBottom:12}}>🏅 Top Contributors</div>
            {[{name:"Arjun K.",posts:142,avatar:"👨‍💻"},{name:"Priya S.",posts:98,avatar:"👩‍🎨"},{name:"Carlos M.",posts:87,avatar:"🧑‍🔬"}].map((u,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:"1px solid var(--border)"}}>
                <div style={{fontSize:22}}>{u.avatar}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:700}}>{u.name}</div>
                  <div style={{fontSize:11,color:"var(--muted)"}}>{u.posts} helpful posts</div>
                </div>
                <span className="badge badge-gold">★</span>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-title" style={{marginBottom:12}}>🔥 Trending Tags</div>
            <div className="chip-row">
              {["React","Python","SQL","Design","Career","JavaScript","AI","CSS"].map(t=>(
                <span key={t} className="badge badge-muted" style={{cursor:"pointer"}}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── WALLET PAGE ───────────────────────────────────────────────
function WalletPage({ coins, addToast, setPage }) {
  const [tab, setTab] = useState("rewards");

  const redeem = (r) => {
    if (coins >= r.cost) {
      addToast(`🎁 Redeemed: ${r.title}! -${r.cost} coins`, "coin");
    } else {
      addToast(`❌ Not enough coins. Need ${r.cost - coins} more.`, "info");
    }
  };

  return (
    <div className="page">
      <div className="page-title">Wallet & Rewards</div>
      <div className="page-sub">Earn coins, redeem exclusive rewards</div>

      <div className="wallet-hero">
        <div>
          <div className="wallet-label">TOTAL COIN BALANCE</div>
          <div className="wallet-balance">💰 {coins.toLocaleString()}</div>
          <div className="wallet-sub">≈ ₹{(coins * 0.5).toFixed(0)} equivalent value</div>
        </div>
        <div style={{textAlign:"right",zIndex:1}}>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {[{label:"Earned Today",val:"+80"},{label:"This Month",val:"+640"},{label:"All Time",val:"+4,230"}].map(s=>(
              <div key={s.label} style={{background:"rgba(255,255,255,0.07)",borderRadius:10,padding:"10px 16px",textAlign:"center"}}>
                <div style={{fontFamily:"var(--font-head)",fontWeight:800,fontSize:18,color:"var(--gold)"}}>{s.val}</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,0.4)"}}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* HOW TO EARN */}
      <div className="card" style={{marginBottom:24}}>
        <div className="card-title" style={{marginBottom:14}}>💰 How to Earn Coins</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:12}}>
          {[
            {icon:"🎓",label:"Complete lesson",coins:"+20"},
            {icon:"✅",label:"Pass quiz",coins:"+20–100"},
            {icon:"🔥",label:"Daily streak",coins:"+10/day"},
            {icon:"💬",label:"Helpful forum post",coins:"+15"},
            {icon:"📚",label:"Finish a course",coins:"+200"},
            {icon:"🎁",label:"Refer a friend",coins:"+100", link:"referral"},
          ].map(e=>(
            <div key={e.label} style={{background:"var(--surface2)",borderRadius:12,padding:"12px 16px",display:"flex",gap:10,alignItems:"center",minWidth:160,cursor:e.link?"pointer":"default"}} onClick={()=>e.link && setPage(e.link)}>
              <span style={{fontSize:22}}>{e.icon}</span>
              <div>
                <div style={{fontSize:12,color:"var(--muted)"}}>{e.label}</div>
                <div style={{fontFamily:"var(--font-head)",fontWeight:800,color:"var(--gold)"}}>{e.coins}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="tabs" style={{marginBottom:24}}>
        {["rewards","transactions","achievements"].map(t=>(
          <button key={t} className={`tab ${tab===t?"active":""}`} onClick={()=>setTab(t)}>
            {t==="rewards"?"🎁 Rewards":t==="transactions"?"📋 History":"🏅 Achievements"}
          </button>
        ))}
      </div>

      {tab==="rewards" && (
        <div className="grid-3">
          {REWARDS.map(r=>(
            <div className="reward-card" key={r.id}>
              <div className="reward-thumb" style={{background:r.color}}>{r.emoji}</div>
              <div className="reward-body">
                <div className="reward-title">{r.title}</div>
                <div className="reward-desc">{r.desc}</div>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div className="reward-cost">💰 {r.cost.toLocaleString()}</div>
                  <button className={`btn btn-sm ${coins>=r.cost?"btn-gold":"btn-outline"}`} onClick={()=>redeem(r)}>
                    {coins>=r.cost?"Redeem":"Lock 🔒"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab==="transactions" && (
        <div className="card">
          <div className="card-title" style={{marginBottom:16}}>Transaction History</div>
          {TRANSACTIONS.map(t=>(
            <div className="tx-row" key={t.id}>
              <div className="tx-icon" style={{background:t.color}}>{t.icon}</div>
              <div className="tx-info">
                <div className="tx-title">{t.title}</div>
                <div className="tx-date">{t.date}</div>
              </div>
              <div className={`tx-amount ${t.type==="earn"?"tx-positive":"tx-negative"}`}>{t.amount}</div>
            </div>
          ))}
        </div>
      )}

      {tab==="achievements" && (
        <div className="grid-2">
          {ACHIEVEMENTS.map((a,i)=>(
            <div key={i} className={`achievement ${!a.earned?"ach-locked":""}`}>
              <div className="ach-icon" style={{background:a.earned?"rgba(245,166,35,0.15)":"var(--surface2)"}}>{a.icon}</div>
              <div className="ach-info">
                <div className="ach-title">{a.title}</div>
                <div className="ach-desc">{a.desc}</div>
                {!a.earned && <div style={{fontSize:11,color:"var(--rose)",marginTop:4}}>Not earned yet</div>}
              </div>
              <div className="ach-coins">🪙 +{a.coins}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── REFERRAL PAGE ─────────────────────────────────────────────
function ReferralPage({ coins, addCoins, addToast }) {
  const [myCode] = useState(() => {
    const stored = localStorage.getItem("myReferralCode");
    if (stored) return stored;
    const code = "EDU" + Math.random().toString(36).substring(2, 8).toUpperCase();
    localStorage.setItem("myReferralCode", code);
    return code;
  });
  
  const [referralInput, setReferralInput] = useState("");
  const [appliedCode, setAppliedCode] = useState(() => localStorage.getItem("appliedReferralCode"));
  const [referrals, setReferrals] = useState(() => {
    const stored = localStorage.getItem("myReferrals");
    return stored ? JSON.parse(stored) : [
      { id:1, name:"Priya Sharma", code:"EDU8K2M", date:"2026-04-15", status:"earned", reward:100 },
      { id:2, name:"Arjun Kumar", code:"EDU3N7P", date:"2026-04-22", status:"pending", reward:100 },
    ];
  });

  const copyCode = () => {
    navigator.clipboard.writeText(myCode);
    addToast("📋 Referral code copied!", "info");
  };

  const applyReferral = () => {
    if (!referralInput.trim()) {
      addToast("❌ Please enter a referral code", "info");
      return;
    }
    if (referralInput.toUpperCase() === myCode) {
      addToast("❌ You cannot use your own code", "info");
      return;
    }
    if (appliedCode) {
      addToast("⚠️ You already applied a referral code", "info");
      return;
    }
    const code = referralInput.trim().toUpperCase();
    localStorage.setItem("appliedReferralCode", code);
    setAppliedCode(code);
    addCoins(50, "🎁 Referral code applied! +50 coins bonus!");
    addToast("✅ Code applied! You get 50 coins when they enroll.", "success");
    setReferralInput("");
  };

  const cancelReferral = () => {
    localStorage.removeItem("appliedReferralCode");
    setAppliedCode(null);
    addToast("❌ Referral code removed", "info");
  };

  const totalReferrals = referrals.length;
  const successfulReferrals = referrals.filter(r => r.status === "earned").length;
  const totalCoinsEarned = referrals.reduce((sum, r) => sum + (r.status === "earned" ? r.reward : 0), 0);

  return (
    <div className="page">
      <div className="page-title">Refer & Earn 🎁</div>
      <div className="page-sub">Share your code, invite friends, earn coins</div>

      {/* HERO */}
      <div className="referral-hero">
        <div style={{position:"relative",zIndex:1}}>
          <div style={{fontSize:14,opacity:0.7,marginBottom:8}}>YOUR UNIQUE REFERRAL CODE</div>
          <div className="referral-code">{myCode}</div>
          <p style={{opacity:0.8,fontSize:14,marginBottom:16}}>Share this code with friends. They get 50 coins, you get 100 coins when they enroll!</p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            <button className="btn btn-gold" onClick={copyCode}>📋 Copy Code</button>
            <button className="btn" style={{background:"rgba(255,255,255,0.15)",color:"#fff",border:"1px solid rgba(255,255,255,0.3)"}} 
              onClick={() => {
                const shareUrl = `https://example.com/register?ref=${myCode}`;
                navigator.clipboard.writeText(shareUrl);
                addToast("🔗 Share link copied!", "info");
              }}>
              🔗 Copy Link
            </button>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div className="referral-stats-row" style={{marginBottom:24}}>
        <div className="referral-stat">
          <div className="referral-stat-val">{totalReferrals}</div>
          <div className="referral-stat-label">Total Referrals</div>
        </div>
        <div className="referral-stat">
          <div className="referral-stat-val" style={{color:"var(--green)"}}>{successfulReferrals}</div>
          <div className="referral-stat-label">Successful</div>
        </div>
        <div className="referral-stat">
          <div className="referral-stat-val" style={{color:"var(--gold)"}}>💰 {totalCoinsEarned}</div>
          <div className="referral-stat-label">Coins Earned</div>
        </div>
      </div>

      <div className="grid-12">
        {/* APPLY REFERRAL */}
        <div>
          <div className="referral-input-box">
            <div className="card-title" style={{marginBottom:8}}>🎫 Have a Referral Code?</div>
            <div style={{fontSize:14,color:"var(--muted)",marginBottom:16}}>
              Enter a friend's referral code to get 50 coins bonus when you use it!
            </div>
            {!appliedCode ? (
              <>
                <div style={{display:"flex",gap:12}}>
                  <input 
                    className="form-input" 
                    placeholder="Enter referral code (e.g., EDU8K2M)" 
                    value={referralInput}
                    onChange={e => setReferralInput(e.target.value.toUpperCase())}
                    style={{flex:1,textTransform:"uppercase",letterSpacing:2}}
                  />
                  <button className="btn btn-gold" onClick={applyReferral}>Apply</button>
                </div>
                <div style={{fontSize:12,color:"var(--muted)",marginTop:12}}>
                  💡 Tip: Ask your friend for their code from the Referral page
                </div>
              </>
            ) : (
              <div className="referral-success">
                <span style={{fontSize:28}}>✅</span>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,color:"#15803d"}}>Referral Code Applied!</div>
                  <div style={{fontSize:13,color:"var(--muted)"}}>Code: <strong>{appliedCode}</strong> · +50 coins received</div>
                </div>
                <button 
                  className="btn btn-sm btn-outline" 
                  style={{borderColor:"var(--rose)",color:"var(--rose)"}}
                  onClick={cancelReferral}
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* REFERRAL TABLE */}
          <div className="card" style={{marginTop:24}}>
            <div className="card-title" style={{marginBottom:16}}>📊 Your Referrals</div>
            {referrals.length > 0 ? (
              <table className="referral-table">
                <thead>
                  <tr>
                    <th>Friend</th>
                    <th>Code Used</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Reward</th>
                  </tr>
                </thead>
                <tbody>
                  {referrals.map(r => (
                    <tr key={r.id}>
                      <td style={{fontWeight:600}}>{r.name}</td>
                      <td style={{fontFamily:"monospace",color:"var(--muted)"}}>{r.code}</td>
                      <td>{r.date}</td>
                      <td>
                        <span className={`referral-status ${r.status}`}>
                          {r.status === "earned" ? "✓ Earned" : "⏳ Pending"}
                        </span>
                      </td>
                      <td style={{fontWeight:700,color:"var(--gold)"}}>
                        {r.status === "earned" ? `+${r.reward} 💰` : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div style={{textAlign:"center",padding:40,color:"var(--muted)"}}>
                <div style={{fontSize:48,marginBottom:12}}>👥</div>
                <div>No referrals yet. Share your code to get started!</div>
              </div>
            )}
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div>
          <div className="card">
            <div className="card-title" style={{marginBottom:16}}>📖 How It Works</div>
            {[
              {step:"1",icon:"📋",title:"Copy Your Code",desc:"Get your unique referral code above"},
              {step:"2",icon:"📤",title:"Share with Friends",desc:"Send code or link to friends"},
              {step:"3",icon:"🎁",title:"They Sign Up",desc:"Friend creates account using your code"},
              {step:"4",icon:"💰",title:"Earn Coins",desc:"You get 100 coins when they enroll in a course"},
            ].map(item => (
              <div key={item.step} style={{display:"flex",gap:14,marginBottom:16,alignItems:"flex-start"}}>
                <div style={{
                  width:32,height:32,borderRadius:"50%",background:"var(--ink)",color:"#fff",
                  display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:13,flexShrink:0
                }}>{item.step}</div>
                <div>
                  <div style={{fontWeight:700,fontSize:14,marginBottom:2}}>{item.icon} {item.title}</div>
                  <div style={{fontSize:12,color:"var(--muted)"}}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{marginTop:16}}>
            <div className="card-title" style={{marginBottom:12}}>🏆 Rewards Tiers</div>
            {[
              {tier:"Bronze",refs:"1-5",coins:"100",color:"#cd7c3a"},
              {tier:"Silver",refs:"6-15",coins:"150",color:"#9ca3af"},
              {tier:"Gold",refs:"16-30",coins:"200",color:"var(--gold)"},
              {tier:"Platinum",refs:"30+",coins:"300",color:"#8b5cf6"},
            ].map(t => (
              <div key={t.tier} style={{
                display:"flex",alignItems:"center",justifyContent:"space-between",
                padding:"10px 0",borderBottom:"1px solid var(--border)"
              }}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:12,height:12,borderRadius:4,background:t.color}} />
                  <span style={{fontWeight:600,fontSize:13}}>{t.tier}</span>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:12,color:"var(--muted)"}}>{t.refs} referrals</div>
                  <div style={{fontWeight:700,color:"var(--gold)",fontSize:13}}>+{t.coins} 💰 each</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── COURSES PAGE ──────────────────────────────────────────────
function CoursesPage({ setPage }) {
  const [filter, setFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");
  const cats = ["All","Dev","Data","Design","AI","Marketing","Security"];
  const filtered = COURSES.filter(c=>{
    const catOk = filter==="All"||c.category===filter;
    const priceOk = priceFilter==="All"||(priceFilter==="Free"&&c.price===0)||(priceFilter==="Paid"&&c.price>0);
    return catOk && priceOk;
  });
  return (
    <div className="page">
      <div className="page-title">Course Library</div>
      <div className="page-sub">{COURSES.length} courses available • Free & Paid</div>
      <div style={{display:"flex",gap:12,marginBottom:20,flexWrap:"wrap",alignItems:"center"}}>
        <div className="chip-row" style={{marginBottom:0,gap:6}}>
          {cats.map(c=>(
            <button key={c} className={`filter-chip ${filter===c?"active":""}`} onClick={()=>setFilter(c)}>{c}</button>
          ))}
        </div>
        <div className="chip-row" style={{marginBottom:0,marginLeft:"auto",gap:6}}>
          {["All","Free","Paid"].map(p=>(
            <button key={p} className={`filter-chip ${priceFilter===p?"active":""}`} onClick={()=>setPriceFilter(p)}>{p}</button>
          ))}
        </div>
      </div>
      <div className="grid-3">
        {filtered.map(c=><CourseCard key={c.id} course={c} onView={()=>setPage("lesson")} />)}
      </div>
    </div>
  );
}

// ── AUTH PAGE ─────────────────────────────────────────────────
function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name:"", email:"", password:"" });

  const submit = () => {
    if (!form.email || !form.password) return;
    onLogin(form.name);
  };

  return (
    <>
      <style>{styles}</style>
      <div className="auth-wrap">
        <div className="auth-left">
          <div className="auth-left-bg" />
          <div className="deco-circle" style={{width:300,height:300,bottom:-60,right:-60}} />
          <div className="deco-circle" style={{width:150,height:150,top:80,right:100,background:"var(--teal)"}} />
          <div className="auth-left-content">
            <div className="auth-logo" style={{marginBottom:32}}>
              <div className="logo-mark">EL</div>
              <div><div className="logo-text" style={{color:"#fff"}}>EduLearn</div><div className="logo-sub">Intelligent LMS</div></div>
            </div>
            <h1>Learn Smarter.<br/>Earn <span>Rewards.</span><br/>Grow Faster.</h1>
            <p>Join 48,000+ learners using AI-powered recommendations, gamified coins, and peer collaboration to accelerate their careers.</p>
            {[
              {icon:"💰", title:"Coin Reward System", desc:"Earn coins for every lesson, quiz & contribution"},
              {icon:"🤖", title:"AI Recommendations", desc:"Personalized course picks based on your goals"},
              {icon:"💬", title:"Peer Forum", desc:"Collaborate with thousands of active learners"},
            ].map(f=>(
              <div className="auth-feature" key={f.title}>
                <div className="auth-feature-icon">{f.icon}</div>
                <div className="auth-feature-text">
                  <strong>{f.title}</strong><span>{f.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="auth-right">
          <div className="auth-form-box">
            <div className="auth-form-title">{mode==="login"?"Welcome back 👋":"Create account 🎓"}</div>
            <div className="auth-form-sub">{mode==="login"?"Sign in to continue your learning journey":"Start earning coins from day one"}</div>
            <div className="form-group">
              <label className="form-label">{mode==="login"?"Username":"First Name"}</label>
              <input className="form-input" placeholder={mode==="login"?"Enter your username":"Rahul"} value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
            </div>
            {mode==="signup" && (
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input className="form-input" placeholder="Kumar" />
              </div>
            )}
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input className="form-input" type="email" placeholder="rahul@example.com" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} />
            </div>
            <div className="form-group">
              <label className="form-label">Password</label>
              <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} />
            </div>
            {mode==="signup" && (
              <div className="form-group">
                <label className="form-label">I'm interested in</label>
                <div className="chip-row" style={{marginBottom:0,marginTop:6}}>
                  {["Web Dev","Data Science","Design","AI/ML","Marketing"].map(t=>(
                    <button key={t} className="filter-chip" style={{fontSize:12,padding:"5px 12px"}}>{t}</button>
                  ))}
                </div>
              </div>
            )}
            <button className="btn btn-primary btn-full btn-lg" style={{marginTop:8}} onClick={submit}>
              {mode==="login"?"Sign In →":"Create Account →"}
            </button>
            <div className="auth-divider"><span>or</span></div>
            <button className="btn btn-outline btn-full" onClick={submit}>
              🔵 Continue with Google
            </button>
            <div className="auth-switch">
              {mode==="login" ? <>Don't have an account? <button onClick={()=>setMode("signup")}>Sign up free</button></> : <>Already have an account? <button onClick={()=>setMode("login")}>Sign in</button></>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────
export default function App() {
  const [authed, setAuthed] = useState(false);
  const [userName, setUserName] = useState("");
  const [page, setPage] = useState("home");
  const [collapsed, setCollapsed] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [coins, setCoins] = useState(2340);
  const [toasts, setToasts] = useState([]);

  const addToast = (msg, type="info", icon="") => {
    const id = Date.now();
    const icons = { success:"✅", coin:"💰", info:"ℹ️" };
    setToasts(t => [...t, { id, msg, type, icon: icon||icons[type] }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  };

  const addCoins = (amount, msg) => {
    setCoins(c => c + amount);
    addToast(msg || `+${amount} coins earned!`, "coin");
  };

  if (!authed) return <AuthPage onLogin={(name) => { setAuthed(true); setUserName(name); addToast(`🎉 Welcome back, ${name || 'User'}!`, "success"); }} />;

  const pages = {
    home:       <HomePage setPage={setPage} />,
    dashboard:  <DashboardPage coins={coins} setPage={setPage} />,
    courses:    <CoursesPage setPage={setPage} />,
    lesson:     <LessonPage addToast={addToast} addCoins={addCoins} />,
    assessment: <AssessmentPage addToast={addToast} addCoins={addCoins} />,
    forum:      <ForumPage addToast={addToast} />,
    wallet:     <WalletPage coins={coins} addToast={addToast} setPage={setPage} />,
    referral:   <ReferralPage coins={coins} addCoins={addCoins} addToast={addToast} />,
  };

  return (
    <>
      <FontLink />
      <style>{styles}</style>
      <div className="app-shell">
        <Sidebar page={page} setPage={(p)=>{setPage(p);setShowNotif(false);}} collapsed={collapsed} setCollapsed={setCollapsed} coins={coins} />
        <div className={`main-content ${collapsed?"main-content-expanded":""}`}>
          <Topbar page={page} collapsed={collapsed} setCollapsed={setCollapsed} coins={coins} showNotif={showNotif} setShowNotif={setShowNotif} userName={userName} />
          <div onClick={()=>setShowNotif(false)}>
            {pages[page] || pages.home}
          </div>
        </div>
      </div>
      <Toast toasts={toasts} />
    </>
  );
}
