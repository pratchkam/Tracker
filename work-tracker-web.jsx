import { useState, useEffect, useMemo, useCallback } from "react";

// ─── DATA ───────────────────────────────────────────────
const TEAMS = [
  { id: "all", name: "All Teams", color: "#7C6EF6", icon: "◉", gradient: "linear-gradient(135deg,#7C6EF6,#5B4ED4)" },
  { id: "design", name: "Design", color: "#E8457C", icon: "◆", gradient: "linear-gradient(135deg,#E8457C,#C93060)" },
  { id: "engineering", name: "Engineering", color: "#3A8BF5", icon: "⬡", gradient: "linear-gradient(135deg,#3A8BF5,#1D6FD9)" },
  { id: "marketing", name: "Marketing", color: "#F0A030", icon: "▲", gradient: "linear-gradient(135deg,#F0A030,#D48A18)" },
  { id: "product", name: "Product", color: "#18C27A", icon: "●", gradient: "linear-gradient(135deg,#18C27A,#0FA060)" },
  { id: "operations", name: "Operations", color: "#9B6CF0", icon: "■", gradient: "linear-gradient(135deg,#9B6CF0,#7B4CD0)" },
];

const STATUSES = {
  todo: { label: "To Do", color: "#8896AB", bg: "rgba(136,150,171,0.1)", dot: "#8896AB" },
  in_progress: { label: "In Progress", color: "#3A8BF5", bg: "rgba(58,139,245,0.1)", dot: "#3A8BF5" },
  review: { label: "Review", color: "#F0A030", bg: "rgba(240,160,48,0.1)", dot: "#F0A030" },
  done: { label: "Done", color: "#18C27A", bg: "rgba(24,194,122,0.1)", dot: "#18C27A" },
};

const PRIORITIES = {
  high: { label: "High", color: "#E8457C", icon: "▲" },
  medium: { label: "Medium", color: "#F0A030", icon: "◆" },
  low: { label: "Low", color: "#8896AB", icon: "▽" },
};

const MEMBERS = [
  { id: 1, name: "Somsak P.", team: "design", avatar: "SP", role: "Lead Designer" },
  { id: 2, name: "Naree K.", team: "design", avatar: "NK", role: "UI Designer" },
  { id: 3, name: "Tanawat S.", team: "design", avatar: "TS", role: "UX Researcher" },
  { id: 4, name: "Ploy M.", team: "design", avatar: "PM", role: "Visual Designer" },
  { id: 5, name: "Korn R.", team: "design", avatar: "KR", role: "Motion Designer" },
  { id: 6, name: "Arjin W.", team: "design", avatar: "AW", role: "Brand Designer" },
  { id: 7, name: "Prem T.", team: "engineering", avatar: "PT", role: "Tech Lead" },
  { id: 8, name: "Chai L.", team: "engineering", avatar: "CL", role: "Frontend Dev" },
  { id: 9, name: "Niran D.", team: "engineering", avatar: "ND", role: "Backend Dev" },
  { id: 10, name: "Suda V.", team: "engineering", avatar: "SV", role: "Full Stack Dev" },
  { id: 11, name: "Wit B.", team: "engineering", avatar: "WB", role: "DevOps Engineer" },
  { id: 12, name: "Fah C.", team: "engineering", avatar: "FC", role: "QA Engineer" },
  { id: 13, name: "Lek A.", team: "marketing", avatar: "LA", role: "Marketing Lead" },
  { id: 14, name: "Boom N.", team: "marketing", avatar: "BN", role: "Content Creator" },
  { id: 15, name: "May J.", team: "marketing", avatar: "MJ", role: "Social Media Mgr" },
  { id: 16, name: "Top S.", team: "marketing", avatar: "TS", role: "SEO Specialist" },
  { id: 17, name: "Gift P.", team: "marketing", avatar: "GP", role: "Growth Hacker" },
  { id: 18, name: "Joy R.", team: "marketing", avatar: "JR", role: "PR Manager" },
  { id: 19, name: "Bank K.", team: "product", avatar: "BK", role: "Product Lead" },
  { id: 20, name: "Mint T.", team: "product", avatar: "MT", role: "Product Manager" },
  { id: 21, name: "Pong W.", team: "product", avatar: "PW", role: "Product Analyst" },
  { id: 22, name: "Ice D.", team: "product", avatar: "ID", role: "Scrum Master" },
  { id: 23, name: "Bew L.", team: "product", avatar: "BL", role: "BA Analyst" },
  { id: 24, name: "Nan S.", team: "product", avatar: "NS", role: "UX Writer" },
  { id: 25, name: "Ohm P.", team: "operations", avatar: "OP", role: "Ops Lead" },
  { id: 26, name: "Palm R.", team: "operations", avatar: "PR", role: "HR Coordinator" },
  { id: 27, name: "Film K.", team: "operations", avatar: "FK", role: "Finance Analyst" },
  { id: 28, name: "Pear W.", team: "operations", avatar: "PW", role: "Admin Manager" },
  { id: 29, name: "Earn T.", team: "operations", avatar: "ET", role: "Procurement" },
  { id: 30, name: "Bow M.", team: "operations", avatar: "BM", role: "Legal Counsel" },
];

const INITIAL_TASKS = [
  { id: 1, title: "Redesign Dashboard UI", team: "design", assignee: 1, status: "in_progress", priority: "high", dueDate: "2026-05-15", progress: 65, tags: ["ui", "dashboard"] },
  { id: 2, title: "Design System v2.0", team: "design", assignee: 2, status: "review", priority: "high", dueDate: "2026-05-12", progress: 90, tags: ["design-system"] },
  { id: 3, title: "User Research Report", team: "design", assignee: 3, status: "done", priority: "medium", dueDate: "2026-05-08", progress: 100, tags: ["research"] },
  { id: 4, title: "API Gateway Migration", team: "engineering", assignee: 7, status: "in_progress", priority: "high", dueDate: "2026-05-20", progress: 40, tags: ["api", "infra"] },
  { id: 5, title: "React 19 Upgrade", team: "engineering", assignee: 8, status: "todo", priority: "medium", dueDate: "2026-05-25", progress: 0, tags: ["frontend"] },
  { id: 6, title: "Database Optimization", team: "engineering", assignee: 9, status: "in_progress", priority: "high", dueDate: "2026-05-18", progress: 55, tags: ["backend", "perf"] },
  { id: 7, title: "CI/CD Pipeline Fix", team: "engineering", assignee: 11, status: "done", priority: "high", dueDate: "2026-05-07", progress: 100, tags: ["devops"] },
  { id: 8, title: "Q2 Campaign Launch", team: "marketing", assignee: 13, status: "in_progress", priority: "high", dueDate: "2026-05-14", progress: 70, tags: ["campaign"] },
  { id: 9, title: "Blog Series: AI Trends", team: "marketing", assignee: 14, status: "review", priority: "medium", dueDate: "2026-05-11", progress: 85, tags: ["content"] },
  { id: 10, title: "Social Media Calendar", team: "marketing", assignee: 15, status: "done", priority: "low", dueDate: "2026-05-06", progress: 100, tags: ["social"] },
  { id: 11, title: "Product Roadmap Q3", team: "product", assignee: 19, status: "in_progress", priority: "high", dueDate: "2026-05-16", progress: 50, tags: ["roadmap"] },
  { id: 12, title: "Sprint Planning Doc", team: "product", assignee: 22, status: "todo", priority: "medium", dueDate: "2026-05-13", progress: 0, tags: ["agile"] },
  { id: 13, title: "Feature Spec: Analytics", team: "product", assignee: 20, status: "review", priority: "high", dueDate: "2026-05-10", progress: 80, tags: ["specs"] },
  { id: 14, title: "Office Relocation Plan", team: "operations", assignee: 25, status: "in_progress", priority: "medium", dueDate: "2026-05-22", progress: 30, tags: ["facilities"] },
  { id: 15, title: "Budget Review Q2", team: "operations", assignee: 27, status: "todo", priority: "high", dueDate: "2026-05-19", progress: 0, tags: ["finance"] },
  { id: 16, title: "Vendor Contract Renewal", team: "operations", assignee: 30, status: "review", priority: "medium", dueDate: "2026-05-09", progress: 75, tags: ["legal"] },
  { id: 17, title: "Icon Library Update", team: "design", assignee: 5, status: "todo", priority: "low", dueDate: "2026-05-28", progress: 0, tags: ["icons"] },
  { id: 18, title: "Load Testing Suite", team: "engineering", assignee: 12, status: "in_progress", priority: "medium", dueDate: "2026-05-21", progress: 35, tags: ["testing"] },
  { id: 19, title: "Influencer Outreach", team: "marketing", assignee: 17, status: "todo", priority: "medium", dueDate: "2026-05-26", progress: 0, tags: ["growth"] },
  { id: 20, title: "Onboarding Revamp", team: "operations", assignee: 26, status: "in_progress", priority: "medium", dueDate: "2026-05-23", progress: 45, tags: ["hr"] },
];

// ─── UTILS ──────────────────────────────────────────────
const getMember = (id) => MEMBERS.find((m) => m.id === id);
const getTeam = (id) => TEAMS.find((t) => t.id === id);
const daysUntil = (d) => Math.ceil((new Date(d) - new Date()) / 86400000);

// ─── STYLES ─────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  :root {
    --bg-primary: #08090E;
    --bg-secondary: #0F1118;
    --bg-card: #151822;
    --bg-card-hover: #1A1E2A;
    --bg-elevated: #1E2230;
    --border: rgba(255,255,255,0.06);
    --border-hover: rgba(255,255,255,0.1);
    --text-primary: #F0F2F5;
    --text-secondary: #8896AB;
    --text-muted: #556178;
    --accent: #7C6EF6;
    --accent-hover: #6B5CE5;
    --accent-glow: rgba(124,110,246,0.15);
    --radius-sm: 8px;
    --radius-md: 12px;
    --radius-lg: 16px;
    --radius-xl: 20px;
    --font: 'Outfit', sans-serif;
    --mono: 'IBM Plex Mono', monospace;
    --shadow-card: 0 1px 3px rgba(0,0,0,0.3), 0 0 0 1px var(--border);
    --shadow-hover: 0 4px 20px rgba(0,0,0,0.4), 0 0 0 1px var(--border-hover);
    --transition: 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .app {
    display: flex;
    height: 100vh;
    background: var(--bg-primary);
    color: var(--text-primary);
    font-family: var(--font);
    overflow: hidden;
  }

  /* ─── Sidebar ─── */
  .sidebar {
    width: 260px;
    background: var(--bg-secondary);
    border-right: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    flex-shrink: 0;
    z-index: 10;
  }
  .sidebar-logo {
    padding: 24px 22px 20px;
    border-bottom: 1px solid var(--border);
  }
  .sidebar-logo h1 {
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.03em;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .sidebar-logo h1 span {
    width: 32px; height: 32px;
    background: var(--accent);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
  }
  .sidebar-logo p {
    font-size: 12px;
    color: var(--text-muted);
    margin-top: 4px;
    padding-left: 42px;
    font-family: var(--mono);
  }
  .sidebar-nav {
    padding: 16px 12px;
    flex: 1;
    overflow-y: auto;
  }
  .sidebar-section {
    font-size: 10px;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.1em;
    padding: 16px 10px 8px;
  }
  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: var(--radius-sm);
    cursor: pointer;
    font-size: 14px;
    font-weight: 450;
    color: var(--text-secondary);
    transition: all var(--transition);
    border: none;
    background: none;
    width: 100%;
    font-family: var(--font);
    text-align: left;
  }
  .nav-item:hover { background: rgba(255,255,255,0.04); color: var(--text-primary); }
  .nav-item.active {
    background: var(--accent-glow);
    color: var(--accent);
    font-weight: 600;
  }
  .nav-item .icon { font-size: 16px; width: 22px; text-align: center; }
  .nav-item .badge {
    margin-left: auto;
    font-size: 11px;
    font-family: var(--mono);
    font-weight: 600;
    background: rgba(232,69,124,0.15);
    color: #E8457C;
    padding: 2px 8px;
    border-radius: 10px;
  }

  .team-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  /* ─── Main ─── */
  .main {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    min-width: 0;
  }

  /* ─── Header ─── */
  .header {
    padding: 20px 32px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;
    background: var(--bg-secondary);
  }
  .header-left h2 {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }
  .header-left p {
    font-size: 13px;
    color: var(--text-muted);
    margin-top: 2px;
  }
  .header-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .search-box {
    display: flex;
    align-items: center;
    gap: 8px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 8px 14px;
    min-width: 240px;
    transition: all var(--transition);
  }
  .search-box:focus-within {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-glow);
  }
  .search-box input {
    background: none;
    border: none;
    outline: none;
    color: var(--text-primary);
    font-size: 13px;
    font-family: var(--font);
    width: 100%;
  }
  .search-box input::placeholder { color: var(--text-muted); }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: var(--radius-sm);
    font-size: 13px;
    font-weight: 600;
    font-family: var(--font);
    cursor: pointer;
    transition: all var(--transition);
    border: 1px solid var(--border);
    background: var(--bg-card);
    color: var(--text-secondary);
  }
  .btn:hover { border-color: var(--border-hover); color: var(--text-primary); background: var(--bg-card-hover); }
  .btn-primary {
    background: var(--accent);
    color: white;
    border-color: transparent;
  }
  .btn-primary:hover { background: var(--accent-hover); }

  /* ─── Content ─── */
  .content {
    flex: 1;
    overflow-y: auto;
    padding: 28px 32px;
    background: var(--bg-primary);
  }

  /* ─── Stats Grid ─── */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 28px;
  }
  .stat-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 20px;
    transition: all var(--transition);
  }
  .stat-card:hover { border-color: var(--border-hover); transform: translateY(-1px); box-shadow: var(--shadow-hover); }
  .stat-label {
    font-size: 11px;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .stat-value {
    font-size: 32px;
    font-weight: 800;
    font-family: var(--mono);
    letter-spacing: -0.03em;
    line-height: 1;
  }
  .stat-sub {
    font-size: 12px;
    color: var(--text-muted);
    margin-top: 6px;
    font-family: var(--mono);
  }

  /* ─── Section ─── */
  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }
  .section-title {
    font-size: 16px;
    font-weight: 700;
    letter-spacing: -0.01em;
  }

  /* ─── Filter Bar ─── */
  .filter-bar {
    display: flex;
    gap: 8px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }
  .filter-pill {
    padding: 6px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all var(--transition);
    border: 1px solid var(--border);
    background: transparent;
    color: var(--text-secondary);
    font-family: var(--font);
  }
  .filter-pill:hover { border-color: var(--border-hover); color: var(--text-primary); }
  .filter-pill.active {
    border-color: var(--accent);
    background: var(--accent-glow);
    color: var(--accent);
    font-weight: 600;
  }

  /* ─── Kanban ─── */
  .kanban {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
    min-height: 400px;
  }
  .kanban-col {
    background: var(--bg-secondary);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 16px;
    display: flex;
    flex-direction: column;
    min-height: 0;
  }
  .kanban-col-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
    padding-bottom: 12px;
    border-bottom: 1px solid var(--border);
  }
  .kanban-col-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    font-weight: 600;
  }
  .kanban-count {
    font-size: 11px;
    font-family: var(--mono);
    color: var(--text-muted);
    background: rgba(255,255,255,0.04);
    padding: 2px 8px;
    border-radius: 10px;
  }
  .kanban-cards {
    flex: 1;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  /* ─── Task Card ─── */
  .task-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    padding: 14px;
    cursor: pointer;
    transition: all var(--transition);
  }
  .task-card:hover { border-color: var(--border-hover); box-shadow: var(--shadow-hover); transform: translateY(-1px); }
  .task-title { font-size: 13px; font-weight: 600; line-height: 1.4; margin-bottom: 10px; color: var(--text-primary); }
  .task-meta { display: flex; align-items: center; justify-content: space-between; }
  .task-tags { display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 10px; }
  .task-tag {
    font-size: 10px;
    font-family: var(--mono);
    padding: 2px 8px;
    border-radius: 4px;
    background: rgba(255,255,255,0.04);
    color: var(--text-muted);
  }
  .task-avatar {
    width: 26px; height: 26px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 9px;
    font-weight: 700;
    color: white;
    flex-shrink: 0;
  }
  .task-due {
    font-size: 11px;
    font-family: var(--mono);
    color: var(--text-muted);
  }
  .task-due.overdue { color: #E8457C; font-weight: 600; }
  .task-due.soon { color: #F0A030; }
  .priority-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  /* ─── Progress Bar ─── */
  .progress-track {
    width: 100%;
    height: 3px;
    border-radius: 3px;
    background: rgba(255,255,255,0.06);
    overflow: hidden;
    margin-top: 10px;
  }
  .progress-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 0.4s ease;
  }

  /* ─── Team Grid ─── */
  .team-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 16px;
  }
  .team-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 22px;
    cursor: pointer;
    transition: all var(--transition);
  }
  .team-card:hover { border-color: var(--border-hover); box-shadow: var(--shadow-hover); transform: translateY(-2px); }

  /* ─── People Grid ─── */
  .people-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 12px;
  }
  .person-card {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-md);
    transition: all var(--transition);
  }
  .person-card:hover { border-color: var(--border-hover); background: var(--bg-card-hover); }
  .person-avatar {
    width: 42px; height: 42px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 700;
    color: white;
    flex-shrink: 0;
  }

  /* ─── Table View ─── */
  .table-wrap {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
  }
  .table-wrap table { width: 100%; border-collapse: collapse; }
  .table-wrap th {
    text-align: left;
    padding: 12px 16px;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    background: var(--bg-secondary);
    border-bottom: 1px solid var(--border);
  }
  .table-wrap td {
    padding: 12px 16px;
    font-size: 13px;
    border-bottom: 1px solid var(--border);
    vertical-align: middle;
  }
  .table-wrap tr:last-child td { border-bottom: none; }
  .table-wrap tr:hover td { background: rgba(255,255,255,0.02); }

  /* ─── Modal ─── */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.6);
    backdrop-filter: blur(8px);
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: fadeIn 0.15s ease;
  }
  .modal {
    background: var(--bg-elevated);
    border: 1px solid var(--border);
    border-radius: var(--radius-xl);
    width: 480px;
    max-width: 90vw;
    max-height: 85vh;
    overflow-y: auto;
    padding: 28px;
    animation: slideUp 0.2s ease;
  }
  .modal h3 { font-size: 18px; font-weight: 700; margin-bottom: 20px; }
  .form-group { margin-bottom: 16px; }
  .form-label {
    display: block;
    font-size: 11px;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.06em;
    margin-bottom: 6px;
  }
  .form-input {
    width: 100%;
    padding: 10px 14px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    color: var(--text-primary);
    font-size: 14px;
    font-family: var(--font);
    outline: none;
    transition: all var(--transition);
  }
  .form-input:focus { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-glow); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .chip-group { display: flex; gap: 6px; flex-wrap: wrap; }
  .chip {
    padding: 7px 14px;
    border-radius: var(--radius-sm);
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: all var(--transition);
    border: 1px solid var(--border);
    background: transparent;
    color: var(--text-secondary);
    font-family: var(--font);
  }
  .chip:hover { border-color: var(--border-hover); }
  .chip.active { border-color: var(--accent); background: var(--accent-glow); color: var(--accent); font-weight: 600; }

  /* ─── Detail Panel ─── */
  .detail-panel {
    width: 420px;
    background: var(--bg-secondary);
    border-left: 1px solid var(--border);
    flex-shrink: 0;
    overflow-y: auto;
    padding: 24px;
    animation: slideInRight 0.2s ease;
  }
  .detail-section {
    margin-bottom: 20px;
    padding-bottom: 20px;
    border-bottom: 1px solid var(--border);
  }
  .detail-section:last-child { border-bottom: none; }
  .detail-label {
    font-size: 10px;
    font-weight: 600;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 8px;
  }

  .avatar-stack {
    display: flex;
    align-items: center;
  }
  .avatar-stack > div {
    margin-left: -8px;
    border: 2px solid var(--bg-card);
  }
  .avatar-stack > div:first-child { margin-left: 0; }

  /* ─── Animations ─── */
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
  @keyframes slideInRight { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

  /* ─── Scrollbar ─── */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); border-radius: 3px; }
  ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.14); }

  /* ─── View Toggle ─── */
  .view-toggle {
    display: flex;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    overflow: hidden;
  }
  .view-toggle button {
    padding: 6px 12px;
    font-size: 12px;
    font-weight: 500;
    border: none;
    background: none;
    color: var(--text-muted);
    cursor: pointer;
    font-family: var(--font);
    transition: all var(--transition);
  }
  .view-toggle button:hover { color: var(--text-secondary); }
  .view-toggle button.active { background: var(--accent-glow); color: var(--accent); font-weight: 600; }
`;

// ─── COMPONENTS ─────────────────────────────────────────
const ProgressBar = ({ value, color, height = 3 }) => (
  <div className="progress-track" style={{ height }}>
    <div className="progress-fill" style={{ width: `${value}%`, background: color || "var(--accent)" }} />
  </div>
);

const Avatar = ({ member, size = 26, style = {} }) => {
  const team = getTeam(member.team);
  return (
    <div className="task-avatar" style={{ width: size, height: size, background: team?.gradient, borderRadius: size > 30 ? 12 : 8, fontSize: size > 30 ? 13 : 9, ...style }}>
      {member.avatar.slice(0, 2)}
    </div>
  );
};

const AvatarStack = ({ members, max = 5 }) => (
  <div className="avatar-stack">
    {members.slice(0, max).map((m) => <Avatar key={m.id} member={m} size={28} />)}
    {members.length > max && (
      <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--bg-elevated)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 600, color: "var(--text-muted)", marginLeft: -8, border: "2px solid var(--bg-card)" }}>+{members.length - max}</div>
    )}
  </div>
);

const StatusBadge = ({ status }) => {
  const s = STATUSES[status];
  return <span style={{ padding: "3px 10px", borderRadius: 6, background: s.bg, color: s.color, fontSize: 11, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 5 }}><span style={{ width: 5, height: 5, borderRadius: "50%", background: s.dot }} />{s.label}</span>;
};

const PriorityBadge = ({ priority }) => {
  const p = PRIORITIES[priority];
  return <span style={{ fontSize: 11, color: p.color, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 3 }}>{p.icon} {p.label}</span>;
};

// ─── TASK CARD ──────────────────────────────────────────
const TaskCard = ({ task, onClick }) => {
  const member = getMember(task.assignee);
  const team = getTeam(task.team);
  const days = daysUntil(task.dueDate);
  const overdue = days < 0 && task.status !== "done";

  return (
    <div className="task-card" onClick={onClick}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
        <span className="priority-dot" style={{ background: PRIORITIES[task.priority].color }} />
        <span style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--mono)" }}>{team?.name}</span>
      </div>
      <div className="task-title">{task.title}</div>
      {task.tags.length > 0 && (
        <div className="task-tags">
          {task.tags.map(t => <span key={t} className="task-tag">#{t}</span>)}
        </div>
      )}
      <div className="task-meta">
        <Avatar member={member} />
        <span className={`task-due ${overdue ? 'overdue' : days <= 3 ? 'soon' : ''}`}>
          {task.status === 'done' ? '✓ Done' : overdue ? `${Math.abs(days)}d late` : `${days}d`}
        </span>
      </div>
      {task.progress > 0 && task.progress < 100 && <ProgressBar value={task.progress} color={team?.color} />}
    </div>
  );
};

// ─── DETAIL PANEL ───────────────────────────────────────
const DetailPanel = ({ task, tasks, setTasks, onClose }) => {
  if (!task) return null;
  const member = getMember(task.assignee);
  const team = getTeam(task.team);
  const days = daysUntil(task.dueDate);
  const teamMembers = MEMBERS.filter(m => m.team === task.team);

  const update = (u) => setTasks(tasks.map(t => t.id === task.id ? { ...t, ...u } : t));

  return (
    <div className="detail-panel">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
        </div>
        <button onClick={onClose} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: 18, padding: 4 }}>✕</button>
      </div>

      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6, lineHeight: 1.35 }}>{task.title}</h3>
      <div style={{ display: "flex", gap: 6, marginBottom: 20 }}>
        {task.tags.map(t => <span key={t} className="task-tag">#{t}</span>)}
      </div>

      <div className="detail-section">
        <div className="detail-label">Progress</div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ flex: 1 }}><ProgressBar value={task.progress} color={team?.color} height={6} /></div>
          <span style={{ fontFamily: "var(--mono)", fontWeight: 600, color: team?.color, fontSize: 14 }}>{task.progress}%</span>
        </div>
        <input type="range" min={0} max={100} value={task.progress} onChange={e => {
          const v = parseInt(e.target.value);
          update({ progress: v, status: v === 100 ? "done" : v > 0 ? "in_progress" : "todo" });
        }} style={{ width: "100%", marginTop: 10, accentColor: team?.color }} />
      </div>

      <div className="detail-section">
        <div className="detail-label">Status</div>
        <div className="chip-group">
          {Object.entries(STATUSES).map(([k, v]) => (
            <button key={k} className={`chip ${task.status === k ? 'active' : ''}`} onClick={() => update({ status: k, progress: k === "done" ? 100 : task.progress })}
              style={task.status === k ? { borderColor: v.color, color: v.color, background: v.bg } : {}}>
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div className="detail-section">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <div className="detail-label">Assignee</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Avatar member={member} size={34} />
              <div>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{member?.name}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{member?.role}</div>
              </div>
            </div>
          </div>
          <div>
            <div className="detail-label">Due Date</div>
            <div style={{ fontSize: 15, fontWeight: 600, fontFamily: "var(--mono)", color: task.status === "done" ? "#18C27A" : days < 0 ? "#E8457C" : "var(--text-primary)" }}>
              {new Date(task.dueDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
            </div>
            <div style={{ fontSize: 11, color: task.status === "done" ? "#18C27A" : days < 0 ? "#E8457C" : "var(--text-muted)", marginTop: 2 }}>
              {task.status === "done" ? "Completed" : days < 0 ? `${Math.abs(days)} days overdue` : `${days} days remaining`}
            </div>
          </div>
        </div>
      </div>

      <div className="detail-section">
        <div className="detail-label">Team · {team?.name}</div>
        <AvatarStack members={teamMembers} max={6} />
        <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 8 }}>{teamMembers.length} members</div>
      </div>
    </div>
  );
};

// ─── ADD TASK MODAL ─────────────────────────────────────
const AddTaskModal = ({ show, onClose, onAdd }) => {
  const [title, setTitle] = useState("");
  const [team, setTeam] = useState("design");
  const [assignee, setAssignee] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("2026-05-20");

  if (!show) return null;
  const teamMembers = MEMBERS.filter(m => m.team === team);

  const handleAdd = () => {
    if (!title.trim()) return;
    onAdd({ id: Date.now(), title: title.trim(), team, assignee: parseInt(assignee) || teamMembers[0]?.id, status: "todo", priority, dueDate, progress: 0, tags: [] });
    setTitle(""); onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Create New Task</h3>
        <div className="form-group">
          <label className="form-label">Title</label>
          <input className="form-input" value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to be done?" autoFocus />
        </div>
        <div className="form-group">
          <label className="form-label">Team</label>
          <div className="chip-group">
            {TEAMS.filter(t => t.id !== "all").map(t => (
              <button key={t.id} className={`chip ${team === t.id ? 'active' : ''}`} onClick={() => { setTeam(t.id); setAssignee(""); }}
                style={team === t.id ? { borderColor: t.color, color: t.color } : {}}>
                {t.icon} {t.name}
              </button>
            ))}
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Assignee</label>
          <select className="form-input" value={assignee} onChange={e => setAssignee(e.target.value)} style={{ appearance: "auto" }}>
            <option value="">Select member...</option>
            {teamMembers.map(m => <option key={m.id} value={m.id}>{m.name} — {m.role}</option>)}
          </select>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label">Priority</label>
            <select className="form-input" value={priority} onChange={e => setPriority(e.target.value)} style={{ appearance: "auto" }}>
              {Object.entries(PRIORITIES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Due Date</label>
            <input className="form-input" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
          <button className="btn" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
          <button className="btn btn-primary" onClick={handleAdd} style={{ flex: 1 }}>Create Task</button>
        </div>
      </div>
    </div>
  );
};

// ─── MAIN APP ───────────────────────────────────────────
export default function WorkTracker() {
  const [page, setPage] = useState("dashboard");
  const [activeTeam, setActiveTeam] = useState("all");
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [selectedTask, setSelectedTask] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("kanban");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    if (selectedTask) {
      const updated = tasks.find(t => t.id === selectedTask.id);
      if (updated) setSelectedTask(updated);
    }
  }, [tasks]);

  const filtered = useMemo(() => {
    let f = activeTeam === "all" ? tasks : tasks.filter(t => t.team === activeTeam);
    if (statusFilter !== "all") f = f.filter(t => t.status === statusFilter);
    if (searchQuery) f = f.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.tags.some(tag => tag.includes(searchQuery.toLowerCase())));
    return f;
  }, [tasks, activeTeam, statusFilter, searchQuery]);

  const stats = useMemo(() => {
    const f = activeTeam === "all" ? tasks : tasks.filter(t => t.team === activeTeam);
    return {
      total: f.length,
      done: f.filter(t => t.status === "done").length,
      inProgress: f.filter(t => t.status === "in_progress").length,
      overdue: f.filter(t => daysUntil(t.dueDate) < 0 && t.status !== "done").length,
    };
  }, [tasks, activeTeam]);

  const pageTitle = { dashboard: "Dashboard", tasks: "Tasks", teams: "Teams", people: "People" }[page];
  const pageSub = { dashboard: "Overview of all work", tasks: `${filtered.length} tasks`, teams: "5 teams · 30 members", people: "Team directory" }[page];

  return (
    <>
      <style>{css}</style>
      <div className="app">
        {/* ─── SIDEBAR ─── */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <h1><span>W</span> WorkTracker</h1>
            <p>30 members · 5 teams</p>
          </div>
          <nav className="sidebar-nav">
            <div className="sidebar-section">Main</div>
            {[
              { id: "dashboard", icon: "◉", label: "Dashboard" },
              { id: "tasks", icon: "☰", label: "Tasks", badge: stats.overdue > 0 ? stats.overdue : null },
              { id: "teams", icon: "◈", label: "Teams" },
              { id: "people", icon: "◎", label: "People" },
            ].map(item => (
              <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} onClick={() => { setPage(item.id); setSelectedTask(null); }}>
                <span className="icon">{item.icon}</span>
                {item.label}
                {item.badge && <span className="badge">{item.badge}</span>}
              </button>
            ))}

            <div className="sidebar-section">Teams</div>
            {TEAMS.filter(t => t.id !== "all").map(team => {
              const count = tasks.filter(t => t.team === team.id && t.status !== "done").length;
              return (
                <button key={team.id} className={`nav-item ${activeTeam === team.id && page === 'tasks' ? 'active' : ''}`}
                  onClick={() => { setActiveTeam(team.id); setPage("tasks"); setSelectedTask(null); }}>
                  <span className="team-dot" style={{ background: team.color }} />
                  {team.name}
                  <span style={{ marginLeft: "auto", fontSize: 11, fontFamily: "var(--mono)", color: "var(--text-muted)" }}>{count}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* ─── MAIN CONTENT ─── */}
        <div className="main">
          <header className="header">
            <div className="header-left">
              <h2>{pageTitle}</h2>
              <p>{pageSub}</p>
            </div>
            <div className="header-actions">
              {(page === "dashboard" || page === "tasks") && (
                <div className="search-box">
                  <span style={{ color: "var(--text-muted)", fontSize: 14 }}>⌕</span>
                  <input placeholder="Search tasks..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                </div>
              )}
              {page === "tasks" && (
                <div className="view-toggle">
                  <button className={viewMode === "kanban" ? "active" : ""} onClick={() => setViewMode("kanban")}>Board</button>
                  <button className={viewMode === "table" ? "active" : ""} onClick={() => setViewMode("table")}>Table</button>
                </div>
              )}
              <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ New Task</button>
            </div>
          </header>

          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            <div className="content" style={{ flex: 1 }}>

              {/* ═══ DASHBOARD ═══ */}
              {page === "dashboard" && (
                <>
                  <div className="filter-bar">
                    {TEAMS.map(t => (
                      <button key={t.id} className={`filter-pill ${activeTeam === t.id ? 'active' : ''}`} onClick={() => setActiveTeam(t.id)}
                        style={activeTeam === t.id ? { borderColor: t.color, color: t.color, background: `${t.color}15` } : {}}>
                        {t.icon} {t.name}
                      </button>
                    ))}
                  </div>

                  <div className="stats-grid">
                    <div className="stat-card">
                      <div className="stat-label">📋 Total Tasks</div>
                      <div className="stat-value" style={{ color: "var(--accent)" }}>{stats.total}</div>
                      <div className="stat-sub">{activeTeam === "all" ? "across all teams" : getTeam(activeTeam)?.name}</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-label">✅ Completed</div>
                      <div className="stat-value" style={{ color: "#18C27A" }}>{stats.done}</div>
                      <div className="stat-sub">{stats.total ? Math.round((stats.done / stats.total) * 100) : 0}% completion</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-label">🔄 In Progress</div>
                      <div className="stat-value" style={{ color: "#3A8BF5" }}>{stats.inProgress}</div>
                      <div className="stat-sub">active right now</div>
                    </div>
                    <div className="stat-card">
                      <div className="stat-label">⚠️ Overdue</div>
                      <div className="stat-value" style={{ color: "#E8457C" }}>{stats.overdue}</div>
                      <div className="stat-sub">needs attention</div>
                    </div>
                  </div>

                  {/* Team Performance */}
                  <div className="section-header">
                    <h3 className="section-title">Team Performance</h3>
                  </div>
                  <div className="team-grid" style={{ marginBottom: 28 }}>
                    {TEAMS.filter(t => t.id !== "all").map(team => {
                      const tt = tasks.filter(t => t.team === team.id);
                      const done = tt.filter(t => t.status === "done").length;
                      const pct = tt.length ? Math.round((done / tt.length) * 100) : 0;
                      const members = MEMBERS.filter(m => m.team === team.id);
                      return (
                        <div key={team.id} className="team-card" onClick={() => { setActiveTeam(team.id); setPage("tasks"); }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              <div style={{ width: 38, height: 38, borderRadius: 10, background: team.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{team.icon}</div>
                              <div>
                                <div style={{ fontSize: 15, fontWeight: 700 }}>{team.name}</div>
                                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{members.length} members</div>
                              </div>
                            </div>
                            <div style={{ textAlign: "right" }}>
                              <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "var(--mono)", color: team.color }}>{pct}%</div>
                            </div>
                          </div>
                          <ProgressBar value={pct} color={team.color} height={4} />
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
                            <AvatarStack members={members} max={4} />
                            <div style={{ display: "flex", gap: 12, fontSize: 11, color: "var(--text-muted)" }}>
                              <span><span style={{ color: "#18C27A", fontWeight: 600 }}>{done}</span> done</span>
                              <span><span style={{ fontWeight: 600, color: "var(--text-secondary)" }}>{tt.length - done}</span> left</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Recent Tasks */}
                  <div className="section-header">
                    <h3 className="section-title">Recent Tasks</h3>
                    <button className="btn" onClick={() => setPage("tasks")}>View All →</button>
                  </div>
                  <div className="table-wrap">
                    <table>
                      <thead><tr><th>Task</th><th>Team</th><th>Assignee</th><th>Status</th><th>Priority</th><th>Due</th><th>Progress</th></tr></thead>
                      <tbody>
                        {filtered.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).slice(0, 8).map(task => {
                          const m = getMember(task.assignee);
                          const t = getTeam(task.team);
                          const d = daysUntil(task.dueDate);
                          return (
                            <tr key={task.id} onClick={() => { setSelectedTask(task); setPage("tasks"); }} style={{ cursor: "pointer" }}>
                              <td style={{ fontWeight: 600, maxWidth: 250 }}>{task.title}</td>
                              <td><span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span className="team-dot" style={{ background: t?.color }} />{t?.name}</span></td>
                              <td><div style={{ display: "flex", alignItems: "center", gap: 8 }}><Avatar member={m} /><span style={{ fontSize: 12 }}>{m?.name}</span></div></td>
                              <td><StatusBadge status={task.status} /></td>
                              <td><PriorityBadge priority={task.priority} /></td>
                              <td><span className={`task-due ${d < 0 && task.status !== "done" ? "overdue" : d <= 3 ? "soon" : ""}`}>{new Date(task.dueDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span></td>
                              <td style={{ width: 120 }}><div style={{ display: "flex", alignItems: "center", gap: 8 }}><ProgressBar value={task.progress} color={t?.color} /><span style={{ fontSize: 11, fontFamily: "var(--mono)", color: "var(--text-muted)" }}>{task.progress}%</span></div></td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {/* ═══ TASKS ═══ */}
              {page === "tasks" && (
                <>
                  <div className="filter-bar">
                    {TEAMS.map(t => (
                      <button key={t.id} className={`filter-pill ${activeTeam === t.id ? 'active' : ''}`} onClick={() => setActiveTeam(t.id)}
                        style={activeTeam === t.id ? { borderColor: t.color, color: t.color, background: `${t.color}15` } : {}}>
                        {t.name}
                      </button>
                    ))}
                    <span style={{ width: 1, height: 20, background: "var(--border)", margin: "0 4px" }} />
                    {[{ id: "all", label: "All Status" }, ...Object.entries(STATUSES).map(([k, v]) => ({ id: k, label: v.label }))].map(s => (
                      <button key={s.id} className={`filter-pill ${statusFilter === s.id ? 'active' : ''}`} onClick={() => setStatusFilter(s.id)}>
                        {s.label}
                      </button>
                    ))}
                  </div>

                  {viewMode === "kanban" ? (
                    <div className="kanban">
                      {Object.entries(STATUSES).map(([statusKey, statusVal]) => {
                        const colTasks = filtered.filter(t => t.status === statusKey);
                        return (
                          <div key={statusKey} className="kanban-col">
                            <div className="kanban-col-header">
                              <div className="kanban-col-title">
                                <span style={{ width: 8, height: 8, borderRadius: "50%", background: statusVal.dot }} />
                                {statusVal.label}
                              </div>
                              <span className="kanban-count">{colTasks.length}</span>
                            </div>
                            <div className="kanban-cards">
                              {colTasks.sort((a, b) => { const p = { high: 0, medium: 1, low: 2 }; return p[a.priority] - p[b.priority]; }).map(task => (
                                <TaskCard key={task.id} task={task} onClick={() => setSelectedTask(task)} />
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="table-wrap">
                      <table>
                        <thead><tr><th>Task</th><th>Team</th><th>Assignee</th><th>Status</th><th>Priority</th><th>Due</th><th>Progress</th></tr></thead>
                        <tbody>
                          {filtered.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).map(task => {
                            const m = getMember(task.assignee);
                            const t = getTeam(task.team);
                            const d = daysUntil(task.dueDate);
                            return (
                              <tr key={task.id} onClick={() => setSelectedTask(task)} style={{ cursor: "pointer" }}>
                                <td style={{ fontWeight: 600 }}>{task.title}</td>
                                <td><span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><span className="team-dot" style={{ background: t?.color }} />{t?.name}</span></td>
                                <td><div style={{ display: "flex", alignItems: "center", gap: 8 }}><Avatar member={m} /><span style={{ fontSize: 12 }}>{m?.name}</span></div></td>
                                <td><StatusBadge status={task.status} /></td>
                                <td><PriorityBadge priority={task.priority} /></td>
                                <td><span className={`task-due ${d < 0 && task.status !== "done" ? "overdue" : d <= 3 ? "soon" : ""}`}>{new Date(task.dueDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</span></td>
                                <td style={{ width: 120 }}><div style={{ display: "flex", alignItems: "center", gap: 8 }}><ProgressBar value={task.progress} color={t?.color} /><span style={{ fontSize: 11, fontFamily: "var(--mono)", color: "var(--text-muted)" }}>{task.progress}%</span></div></td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </>
              )}

              {/* ═══ TEAMS ═══ */}
              {page === "teams" && (
                <div className="team-grid">
                  {TEAMS.filter(t => t.id !== "all").map(team => {
                    const members = MEMBERS.filter(m => m.team === team.id);
                    const tt = tasks.filter(t => t.team === team.id);
                    const done = tt.filter(t => t.status === "done").length;
                    const inProg = tt.filter(t => t.status === "in_progress").length;
                    const review = tt.filter(t => t.status === "review").length;
                    const pct = tt.length ? Math.round((done / tt.length) * 100) : 0;

                    return (
                      <div key={team.id} className="team-card" onClick={() => { setActiveTeam(team.id); setPage("tasks"); }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{ width: 44, height: 44, borderRadius: 12, background: team.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{team.icon}</div>
                            <div>
                              <div style={{ fontSize: 17, fontWeight: 700 }}>{team.name}</div>
                              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{members.length} members · {tt.length} tasks</div>
                            </div>
                          </div>
                          <div style={{ fontSize: 28, fontWeight: 800, fontFamily: "var(--mono)", color: team.color }}>{pct}%</div>
                        </div>
                        <ProgressBar value={pct} color={team.color} height={5} />
                        <div style={{ display: "flex", gap: 16, margin: "16px 0", fontSize: 12, color: "var(--text-muted)" }}>
                          <span><span style={{ color: "#18C27A", fontWeight: 600 }}>{done}</span> done</span>
                          <span><span style={{ color: "#3A8BF5", fontWeight: 600 }}>{inProg}</span> active</span>
                          <span><span style={{ color: "#F0A030", fontWeight: 600 }}>{review}</span> review</span>
                          <span><span style={{ fontWeight: 600, color: "var(--text-secondary)" }}>{tt.length - done - inProg - review}</span> todo</span>
                        </div>
                        <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14 }}>
                          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                            {members.map(m => (
                              <div key={m.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 10px", background: "rgba(255,255,255,0.03)", borderRadius: 8 }}>
                                <Avatar member={m} size={22} />
                                <div>
                                  <div style={{ fontSize: 12, fontWeight: 500 }}>{m.name}</div>
                                  <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{m.role}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ═══ PEOPLE ═══ */}
              {page === "people" && (
                <>
                  <div className="filter-bar">
                    {TEAMS.map(t => (
                      <button key={t.id} className={`filter-pill ${activeTeam === t.id ? 'active' : ''}`} onClick={() => setActiveTeam(t.id)}
                        style={activeTeam === t.id ? { borderColor: t.color, color: t.color, background: `${t.color}15` } : {}}>
                        {t.name}
                      </button>
                    ))}
                  </div>
                  <div className="people-grid">
                    {(activeTeam === "all" ? MEMBERS : MEMBERS.filter(m => m.team === activeTeam)).map(member => {
                      const team = getTeam(member.team);
                      const mt = tasks.filter(t => t.assignee === member.id);
                      const done = mt.filter(t => t.status === "done").length;
                      return (
                        <div key={member.id} className="person-card">
                          <Avatar member={member} size={42} />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 14, fontWeight: 600 }}>{member.name}</div>
                            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{member.role}</div>
                            <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
                              <span className="team-dot" style={{ background: team?.color }} />
                              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{team?.name}</span>
                            </div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontSize: 16, fontWeight: 700, fontFamily: "var(--mono)", color: team?.color }}>{done}/{mt.length}</div>
                            <div style={{ fontSize: 10, color: "var(--text-muted)" }}>tasks</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* ─── DETAIL PANEL ─── */}
            {selectedTask && (
              <DetailPanel task={selectedTask} tasks={tasks} setTasks={setTasks} onClose={() => setSelectedTask(null)} />
            )}
          </div>
        </div>

        <AddTaskModal show={showAdd} onClose={() => setShowAdd(false)} onAdd={t => setTasks([...tasks, t])} />
      </div>
    </>
  );
}
