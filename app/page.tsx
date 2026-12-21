"use client";

import { useState } from "react";
import "./dashboard.css";
import { OrganizationSwitcher, type OrganizationOption } from "../components/organization-switcher";
import {
  ArrowDownRight, ArrowUpRight, Bell, Building2, CalendarDays, Check,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Command, CreditCard,
  Download, Ellipsis, FileText, Filter, LayoutDashboard, LogOut, Menu,
  PanelLeftClose, PanelLeftOpen, Plus, Search, Settings2, ShieldCheck, Sparkles, Users, Wallet, X
} from "lucide-react";

const navGroups = [
  { label: "WORKSPACE", items: [{ label: "Overview", icon: LayoutDashboard, active: true }, { label: "Budgets", icon: Wallet }, { label: "Expenses", icon: CreditCard }, { label: "Approvals", icon: ShieldCheck }] },
  { label: "INTELLIGENCE", items: [{ label: "Reports & Analytics", icon: FileText }, { label: "Financial Insights", icon: Sparkles }] },
  { label: "ORGANIZATION", items: [{ label: "Departments", icon: Building2 }] }
];

const demoOrganizations: OrganizationOption[] = [
  { id: "northstar", name: "Northstar Labs", description: "Enterprise workspace", initials: "N" },
  { id: "vertex", name: "Vertex Systems", description: "Business workspace", initials: "V" },
  { id: "acme", name: "Acme Group", description: "Business workspace", initials: "A" }
];

const expenses = [
  { id: "EXP-2048", person: "Olivia Rhye", initials: "OR", department: "Product", category: "Software", date: "Dec 18, 2026", amount: "$2,450.00", status: "Pending", tone: "amber" },
  { id: "EXP-2047", person: "Phoenix Baker", initials: "PB", department: "Engineering", category: "Equipment", date: "Dec 18, 2026", amount: "$1,280.00", status: "Approved", tone: "green" },
  { id: "EXP-2046", person: "Lana Steiner", initials: "LS", department: "Marketing", category: "Travel", date: "Dec 17, 2026", amount: "$860.00", status: "Approved", tone: "green" },
  { id: "EXP-2045", person: "Demi Wilkinson", initials: "DW", department: "Operations", category: "Office", date: "Dec 16, 2026", amount: "$425.00", status: "In review", tone: "blue" }
];

function Sidebar({ open, onClose, collapsed, onToggleCollapse }: { open: boolean; onClose: () => void; collapsed: boolean; onToggleCollapse: () => void }) {
  const [adminOpen, setAdminOpen] = useState(false);
  const [hoverOpened, setHoverOpened] = useState(false);
  const handleSidebarEnter = () => {
    if (window.innerWidth > 800 && collapsed) {
      onToggleCollapse();
      setHoverOpened(true);
    }
  };
  const handleSidebarLeave = () => {
    if (window.innerWidth > 800 && hoverOpened) {
      onToggleCollapse();
      setHoverOpened(false);
    }
  };
  const handleSidebarClose = () => {
    if (!collapsed) onToggleCollapse();
    setHoverOpened(false);
  };
  const handleBrandToggle = () => {
    if (hoverOpened) {
      setHoverOpened(false);
      return;
    }
    onToggleCollapse();
  };
  return <>
    {open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-40 bg-black/30 lg:hidden" />}
    <aside onMouseEnter={handleSidebarEnter} onMouseLeave={handleSidebarLeave} className={`sidebar ${open ? "sidebar-open" : ""} ${collapsed ? "sidebar-collapsed" : ""}`}>
      <div className="brand"><button type="button" className="brand-mark brand-home-toggle" onClick={handleBrandToggle} aria-label={collapsed ? "Open sidebar" : "Collapse sidebar"} title={collapsed ? "Open sidebar" : "Collapse sidebar"}>W</button><span>WOLVERINE</span><span className="brand-ai">AI</span><button className="sidebar-collapse-toggle" onClick={handleSidebarClose} aria-label="Collapse sidebar" title="Collapse sidebar"><PanelLeftClose size={17}/></button><button className="mobile-close" onClick={onClose} aria-label="Close menu"><X size={18}/></button></div>
      <div className="nav-scroll">
        {navGroups.map(group => <section className="nav-group" key={group.label}><p className="nav-label">{group.label}</p>{group.items.map(item => <button key={item.label} className={`nav-item ${item.active ? "active" : ""}`} onClick={() => item.active ? onClose() : undefined} disabled={!item.active}><item.icon size={18}/><span>{item.label}</span>{item.label === "Approvals" && <span className="nav-count">4</span>}</button>)}</section>)}
      </div>
      <div className="sidebar-bottom"><button className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><div><strong>Need a hand?</strong><span>Visit our help center</span></div><ArrowUpRight size={14}/></button><div className="admin-menu-wrap">{adminOpen && <div className="admin-menu"><p>WORKSPACE ADMIN</p><button><Settings2 size={15}/> Settings</button><button><Users size={15}/> Members & roles</button><button><ShieldCheck size={15}/> Security & access</button><button><LogOut size={15}/> Sign out</button></div>}<button className="profile-row" onClick={() => setAdminOpen(!adminOpen)} aria-expanded={adminOpen}><div className="profile-avatar">SB</div><div className="profile-copy"><strong>Sayantan Banerjee</strong><span>Workspace admin</span></div><ChevronDown className={`admin-chevron ${adminOpen ? "rotated" : ""}`} size={15}/></button></div></div>
    </aside>
  </>;
}

function Topbar({ onMenu, activeOrganizationId, onOrganizationChange }: { onMenu: () => void; activeOrganizationId: string; onOrganizationChange: (organizationId: string) => void }) {
  return <header className="topbar"><button className="mobile-menu icon-button" onClick={onMenu} aria-label="Open navigation"><Menu size={20}/></button><OrganizationSwitcher organizations={demoOrganizations} activeOrganizationId={activeOrganizationId} onOrganizationChange={onOrganizationChange}/><div className="top-actions"><button className="search-trigger"><Search size={16}/><span>Search anything...</span><kbd><Command size={11}/> K</kbd></button><button className="icon-button notification-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-divider"/><div className="top-profile">SB</div></div></header>;
}

function MetricCard({ title, value, change, note, icon: Icon, positive = true }: { title: string; value: string; change: string; note: string; icon: React.ElementType; positive?: boolean }) {
  return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className="metric-icon"><Icon size={17}/></div></div><div className="metric-value">{value}</div><div className="metric-foot"><span className={positive ? "change positive" : "change negative"}>{positive ? <ArrowUpRight size={13}/> : <ArrowDownRight size={13}/>} {change}</span><span>{note}</span></div></div>;
}

function BudgetChart() {
  const values = [42, 49, 45, 58, 54, 61, 57, 68, 63, 72, 69, 82];
  return <div className="chart-wrap"><div className="chart-y-labels"><span>$500k</span><span>$375k</span><span>$250k</span><span>$125k</span><span>$0</span></div><div className="chart-main"><div className="chart-grid"><i/><i/><i/><i/><i/></div><svg viewBox="0 0 640 190" preserveAspectRatio="none" className="chart-svg" role="img" aria-label="Illustrative budget utilization trend"><defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#c8f36a" stopOpacity=".35"/><stop offset="100%" stopColor="#c8f36a" stopOpacity="0"/></linearGradient></defs><path d="M0 145 C35 138 45 128 80 132 S130 112 160 120 S210 105 240 111 S290 88 320 98 S370 78 400 84 S450 68 480 77 S530 45 560 57 S610 30 640 23 L640 190 L0 190Z" fill="url(#area)"/><path d="M0 145 C35 138 45 128 80 132 S130 112 160 120 S210 105 240 111 S290 88 320 98 S370 78 400 84 S450 68 480 77 S530 45 560 57 S610 30 640 23" fill="none" stroke="#78b83d" strokeWidth="3" strokeLinecap="round"/></svg><div className="chart-x-labels"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div></div></div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeOrganizationId, setActiveOrganizationId] = useState("northstar");
  const [period, setPeriod] = useState("This year");
  const [showPeriod, setShowPeriod] = useState(false);
  return <div className="app-shell"><Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} collapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed((current) => !current)}/><main className="main-area"><Topbar onMenu={() => setMenuOpen(true)} activeOrganizationId={activeOrganizationId} onOrganizationChange={setActiveOrganizationId}/><div className="page-content">
    <div className="preview-banner"><span className="preview-dot"/><strong>DESIGN PREVIEW</strong><span>Illustrative workspace with sample figures — no live financial data connected.</span><button aria-label="Dismiss preview notice" onClick={(e) => e.currentTarget.parentElement?.remove()}><X size={14}/></button></div>
    <div className="page-heading"><div><p className="eyebrow">MONDAY, DECEMBER 21, 2026</p><h1>Good morning, Sayantan <span>✦</span></h1><p className="page-subtitle">Here’s what’s happening across your organization.</p></div><div className="heading-actions"><div className="period-wrap"><button className="button button-secondary" onClick={() => setShowPeriod(!showPeriod)}><CalendarDays size={16}/>{period}<ChevronDown size={14}/></button>{showPeriod && <div className="period-menu">{["This month","This quarter","This year"].map(p => <button key={p} onClick={() => {setPeriod(p);setShowPeriod(false)}}>{p}{period===p && <Check size={14}/>}</button>)}</div>}</div><button className="button button-primary" onClick={() => alert("Budget creation will be enabled in Phase 3.")}><Plus size={16}/>Create budget</button></div></div>
    <section className="metric-grid"><MetricCard title="Total budget" value="$2,450,000" change="+8.2%" note="vs. previous period" icon={Wallet}/><MetricCard title="Total expenses" value="$1,684,320" change="+4.6%" note="vs. previous period" icon={CreditCard}/><MetricCard title="Remaining budget" value="$765,680" change="31.2%" note="of total allocation" icon={ArrowDownRight}/><MetricCard title="Pending approvals" value="24" change="6 urgent" note="awaiting review" icon={ShieldCheck} positive={false}/></section>
    <section className="content-grid"><div className="panel budget-panel"><div className="panel-header"><div><h2>Budget utilization</h2><p>Spending against allocated budget</p></div><button className="select-button">{period}<ChevronDown size={14}/></button></div><div className="chart-summary"><div><strong>$1.68M</strong><span>Spent to date</span></div><div><strong>$2.45M</strong><span>Total allocated</span></div><div className="chart-legend"><i/>Actual spend <i className="legend-pale"/>Budget limit</div></div><BudgetChart/></div><div className="panel allocation-panel"><div className="panel-header"><div><h2>Department allocation</h2><p>Budget distribution</p></div><button className="icon-button"><Ellipsis size={18}/></button></div><div className="allocation-total"><strong>$2.45M</strong><span>Across 6 departments</span></div><div className="allocation-list">{[{name:"Engineering",value:"$820,000",pct:78,color:"lime"},{name:"Product",value:"$540,000",pct:64,color:"dark"},{name:"Marketing",value:"$420,000",pct:52,color:"gray"},{name:"Operations",value:"$380,000",pct:39,color:"pale"},{name:"Sales & Growth",value:"$290,000",pct:28,color:"mid"}].map(d=><div className="allocation-item" key={d.name}><div><span>{d.name}</span><strong>{d.value}</strong></div><div className="progress-track"><i className={d.color} style={{width:d.pct+"%"}}/></div></div>)}</div><button className="text-link">View department budgets <ArrowUpRight size={14}/></button></div></section>
    <section className="panel expenses-panel"><div className="panel-header expenses-heading"><div><h2>Recent expenses</h2><p>Latest activity across your organization</p></div><div className="table-actions"><button className="button button-secondary compact"><Filter size={15}/>Filter</button><button className="button button-secondary compact"><Download size={15}/>Export</button><button className="text-link">View all <ArrowUpRight size={14}/></button></div></div><div className="table-scroll"><table><thead><tr><th>EXPENSE</th><th>EMPLOYEE</th><th>DEPARTMENT</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th/></tr></thead><tbody>{expenses.map(row=><tr key={row.id}><td className="expense-id">{row.id}</td><td><div className="employee-cell"><span className="employee-avatar">{row.initials}</span>{row.person}</div></td><td>{row.department}</td><td>{row.category}</td><td>{row.date}</td><td className="amount-cell">{row.amount}</td><td><span className={`status-pill ${row.tone}`}>{row.status}</span></td><td><button className="icon-button row-more" aria-label={`More actions for ${row.id}`}><Ellipsis size={17}/></button></td></tr>)}</tbody></table></div></section>
    <footer className="page-footer"><span>© 2026 Wolverine AI</span><span><i/> All systems operational <span className="footer-divider">·</span> Sample data environment</span></footer>
  </div></main></div>;
}
