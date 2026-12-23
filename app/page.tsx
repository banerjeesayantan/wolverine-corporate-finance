"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getPageFromPath, getPathForPage } from "../lib/page-routes";
import "./dashboard.css";
import { OrganizationSwitcher, type OrganizationOption } from "../components/organization-switcher";
import {
  ArrowDownRight, ArrowLeftRight, ArrowRight, ArrowUpRight, Bell, Bot, Building2, CalendarDays, Check,
  ChevronDown, ChevronLeft, ChevronRight, CircleHelp, CreditCard,
  Download, Ellipsis, FileText, Filter, LayoutDashboard, LogOut, Menu,
  PanelLeftClose, PanelLeftOpen, Plus, Search, Send, Settings2, ShieldCheck, Sparkles, Users, Wallet, X
} from "lucide-react";

const navGroups = [
  { label: "WORKSPACE", items: [{ label: "Overview", icon: LayoutDashboard, active: true }, { label: "Budgets", icon: Wallet }, { label: "Expenses", icon: CreditCard }, { label: "Approvals", icon: ShieldCheck }, { label: "Notifications", icon: Bell }] },
  { label: "INTELLIGENCE", items: [{ label: "AI Personal Assistant", icon: Bot }, { label: "Reports & Analytics", icon: FileText }, { label: "Financial Insights", icon: Sparkles }] }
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

function Sidebar({ open, onClose, collapsed, onToggleCollapse, activePage, onNavigate, onSecuritySettings, pendingApprovalCount }: { open: boolean; onClose: () => void; collapsed: boolean; onToggleCollapse: () => void; activePage: string; onNavigate: (page: string) => void; onSecuritySettings: () => void; pendingApprovalCount: number }) {
  const [adminOpen, setAdminOpen] = useState(false);
  const adminMenuRef = useRef<HTMLDivElement>(null);
  const adminTriggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!adminOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!adminMenuRef.current?.contains(event.target as Node)) setAdminOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAdminOpen(false);
        adminTriggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [adminOpen]);
  const handleBrandToggle = () => { if (collapsed) onToggleCollapse(); else { onNavigate("Overview"); onClose(); } };
  const managementItems = [{ label: "Departments", icon: Building2 }, { label: "Team & Access", icon: Users }, { label: "Project Budgets", icon: Wallet }, { label: "Vendor Management", icon: Building2 }, { label: "Settings", icon: Settings2 }];
  return <>
    {open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-40 bg-black/30 lg:hidden" />}
    <aside className={`sidebar ${open ? "sidebar-open" : ""} ${collapsed ? "sidebar-collapsed" : ""}`}>
      <div className="brand"><button type="button" className="brand-mark brand-home-toggle" onClick={handleBrandToggle} aria-label="Wolverine home" title="Wolverine">{collapsed ? <><span className="brand-logo-letter">W</span><PanelLeftOpen className="brand-open-icon" size={17}/></> : "W"}</button><span>WOLVERINE</span><span className="brand-ai">AI</span>{!collapsed && <button className="sidebar-collapse-toggle" onClick={onToggleCollapse} aria-label="Collapse sidebar" title="Collapse sidebar"><PanelLeftClose size={17}/></button>}<button className="mobile-close" onClick={onClose} aria-label="Close menu"><X size={18}/></button></div>
      <div className="nav-scroll">
        {navGroups.map(group => <section className="nav-group" key={group.label}><p className="nav-label">{group.label}</p>{group.items.map(item => <Link key={item.label} href={getPathForPage(item.label)} className={`nav-item ${activePage === item.label ? "active" : ""}`} aria-label={item.label} aria-current={activePage === item.label ? "page" : undefined} title={collapsed ? item.label : undefined} onClick={onClose}><item.icon size={18}/><span>{item.label}</span>{item.label === "Approvals" && <span className="nav-count">{pendingApprovalCount}</span>}</Link>)}</section>)}
      </div>
      <div className="sidebar-bottom"><button className="help-card" type="button" disabled title="Help center is not connected in this preview"><div className="help-icon"><CircleHelp size={17}/></div><div><strong>Need a hand?</strong><span>Help center unavailable in preview</span></div><ArrowUpRight size={14}/></button><div className="admin-menu-wrap" ref={adminMenuRef}>{adminOpen && <div className="admin-menu"><p className="admin-menu-heading">ADMIN &amp; ORGANIZATION</p>{managementItems.map(item => <Link key={item.label} href={getPathForPage(item.label)} className={`admin-menu-link ${activePage === item.label ? "active" : ""}`} onClick={() => setAdminOpen(false)}><item.icon size={15}/>{item.label}</Link>)}<div className="admin-menu-divider"/><p className="admin-menu-heading">SECURITY &amp; SESSION</p><button onClick={() => { onSecuritySettings(); setAdminOpen(false); }}><ShieldCheck size={15}/> Security &amp; access</button><button type="button" disabled title="Authentication is not connected in this preview"><LogOut size={15}/> Sign out unavailable</button></div>}<button ref={adminTriggerRef} type="button" className="profile-row" onClick={() => setAdminOpen(!adminOpen)} aria-expanded={adminOpen}><div className="profile-avatar">SB</div><div className="profile-copy"><strong>Sayantan Banerjee</strong><span>Workspace admin</span></div><ChevronDown className={`admin-chevron ${adminOpen ? "rotated" : ""}`} size={15}/></button></div></div>
    </aside>
  </>;
}

function Topbar({ onMenu, onNotifications, activeOrganizationId, onOrganizationChange, unreadNotifications }: { onMenu: () => void; onNotifications: () => void; activeOrganizationId: string; onOrganizationChange: (organizationId: string) => void; unreadNotifications: number }) {
  const [accountOpen, setAccountOpen] = useState(false);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const accountTriggerRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!accountOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!accountMenuRef.current?.contains(event.target as Node)) setAccountOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAccountOpen(false);
        accountTriggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [accountOpen]);
  return <header className="topbar">
    <button className="mobile-menu icon-button" onClick={onMenu} aria-label="Open navigation"><Menu size={20}/></button>
    <OrganizationSwitcher organizations={demoOrganizations} activeOrganizationId={activeOrganizationId} onOrganizationChange={onOrganizationChange}/>
    <div className="top-actions">
      <button className="icon-button notification-button" onClick={onNotifications} aria-label={`Open notifications, ${unreadNotifications} unread`}><Bell size={18}/>{unreadNotifications > 0 && <i aria-hidden="true"/>}</button>
      <div className="account-menu-wrap" ref={accountMenuRef}>
        <button ref={accountTriggerRef} className="account-trigger" type="button" onClick={() => setAccountOpen(value => !value)} aria-expanded={accountOpen} aria-label="Open personal account"><span className="top-profile">SB</span></button>
        {accountOpen && <div className="account-menu" role="menu"><div className="account-menu-person"><span className="top-profile">SB</span><div><strong>Sayantan Banerjee</strong><small>Workspace admin</small></div></div><div className="account-menu-divider"/><button role="menuitem" type="button" disabled title="Personal account settings require the authentication integration.">Personal account</button><button role="menuitem" type="button" disabled title="Account management requires the authentication integration.">Manage account</button><p>Personal profile and account management are unavailable until the authentication integration is connected.</p></div>}
      </div>
    </div>
  </header>;
}

function buildWorkflowHref(page: string, params: Record<string,string>, returnTo?: string) {
 const query=new URLSearchParams(params);if(returnTo)query.set("returnTo",returnTo);return getPathForPage(page)+"?"+query.toString();
}
function currentWorkflowPath(){return window.location.pathname+window.location.search;}
function WorkflowContextLink({page,params,children}:{page:string;params:Record<string,string>;children:React.ReactNode}){
 const router=useRouter();
 return <Link className="text-link" href={buildWorkflowHref(page,params)} onClick={event=>{event.preventDefault();router.push(buildWorkflowHref(page,params,currentWorkflowPath()));}}>{children}</Link>;
}
function WorkflowReturnLink(){
 const [href,setHref]=useState<string|null>(null);
 useEffect(()=>{const candidate=new URLSearchParams(window.location.search).get("returnTo");if(candidate&&candidate.startsWith("/")&&!candidate.startsWith("//"))setHref(candidate);},[]);
 return href?<div className="workflow-return"><Link className="text-link" href={href}>← Back to previous view</Link></div>:null;
}
function MetricCard({ title, value, change, note, icon: Icon }: { title: string; value: string; change: string; note: string; icon: React.ElementType }) {
  return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className="metric-icon"><Icon size={17}/></div></div><div className="metric-value">{value}</div><div className="metric-foot"><span className="change neutral">{change}</span><span>{note}</span></div></div>;
}

function BudgetChart({ utilization, spent, allocated }: { utilization: number; spent: number; allocated: number }) {
  const safeUtilization = Math.max(0, Math.min(100, utilization));
  const safeAllocated = Math.max(0, allocated);
  const safeSpent = Math.max(0, Math.min(spent, safeAllocated));
  const remaining = Math.max(0, safeAllocated - safeSpent);
  const maxValue = safeAllocated || 1;
  const ticks = [1, 0.75, 0.5, 0.25, 0];
  return <div className="overview-utilization-visual" role="img" aria-label={`Illustrative annual budget comparison. Actual spend ${formatCompactMoney(safeSpent)} of allocated budget ${formatCompactMoney(safeAllocated)}; ${safeUtilization.toFixed(1)} percent used and ${formatCompactMoney(remaining)} remaining.`}>
    <div className="overview-utilization-heading"><span>Annual spend vs. budget limit</span><strong>{safeUtilization.toFixed(1)}% used</strong></div>
    <div className="budget-bar-chart" aria-hidden="true">
      <div className="budget-bar-axis">{ticks.map(tick => <div className="budget-bar-tick" key={tick}><span>{formatCompactMoney(maxValue * tick)}</span><i/></div>)}</div>
      <div className="budget-bar-columns">
        <div className="budget-bar-column">
          <div className="budget-bar-value">{formatCompactMoney(safeSpent)}</div>
          <div className="budget-bar-plot"><i className="budget-bar-fill actual" style={{height: (safeSpent / maxValue * 100) + "%"}}/></div>
          <strong>Actual spend</strong>
          <span>{safeUtilization.toFixed(1)}% of budget</span>
        </div>
        <div className="budget-bar-column">
          <div className="budget-bar-value">{formatCompactMoney(safeAllocated)}</div>
          <div className="budget-bar-plot"><i className="budget-bar-fill limit" style={{height: "100%"}}/></div>
          <strong>Budget limit</strong>
          <span>100% allocated</span>
        </div>
      </div>
    </div>
    <div className="budget-bar-remaining"><span><i/> Remaining budget</span><strong>{formatCompactMoney(remaining)}</strong><small>{(100 - safeUtilization).toFixed(1)}% available</small></div>
    <p>Annual totals only · Monthly transaction history is not available in this preview.</p>
  </div>;
}


function buildAssistantReply(question: string) {
  const q = question.toLowerCase();
  if (q.includes("budget") || q.includes("overspend") || q.includes("forecast") || q.includes("department")) return "I reviewed the sample budget workspace. Engineering has the largest allocation at $820,000, while total organization spend is $1.68M against $2.45M allocated. That leaves $765,680 (31.2%) available.\n\nSuggested next step: review department-level burn rates and flag any team projected to exceed its approved allocation before the next reporting cycle.";
  if (q.includes("expense") || q.includes("receipt") || q.includes("spend")) return "The sample expense queue shows 24 pending approvals, including 6 marked urgent. I would prioritize items by policy risk, amount, and submission age, then route exceptions to the relevant budget owner.\n\nSuggested next step: review high-value or out-of-policy claims first. No expense has been approved or changed by this demo.";
  if (q.includes("vendor") || q.includes("supplier")) return "A useful vendor review should group spend by supplier, department, renewal date, and contract owner. The current preview data does not include vendor-level records, so I can't responsibly name a supplier or claim savings.\n\nSuggested next step: connect vendor records and contracts to surface duplicate suppliers, renewal exposure, and concentration risk.";
  if (q.includes("approval") || q.includes("policy")) return "For an approval review, I would check the requester, department budget, expense category, amount, supporting receipt, and policy limits before recommending an outcome.\n\nSuggested next step: prioritize the 6 urgent items in the sample queue. This preview explains the review process, but does not make or execute approval decisions.";
  return "I can help interpret budgets, investigate expense patterns, prepare approval reviews, and explain financial policy. I’ll use the sample figures shown in this preview and call out missing data rather than inventing an answer.\n\nTry asking: “Which department has the largest budget?” or “How should I prioritize pending approvals?”";
}

function AiPersonalAssistantPage() {
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string }[]>([]);
  const prompts = ["Summarize our budget position", "How should I prioritize pending approvals?", "Which department has the largest allocation?", "How would you review vendor spend?"];
  const sendMessage = (value = draft) => {
    const question = value.trim();
    if (!question) return;
    setMessages(current => [...current, { role: "user", text: question }, { role: "assistant", text: buildAssistantReply(question) }]);
    setDraft("");
  };
  return <div className="ai-assistant-page">
    <div className="ai-page-heading"><div><p className="eyebrow">WOLVERINE INTELLIGENCE</p><h1>AI Personal Assistant <span>✦</span></h1><p className="page-subtitle">Your finance copilot for budgets, expenses, approvals, and decisions.</p></div><div className="ai-status"><i/> Interactive product preview</div></div>
    <div className="ai-workspace">
      <section className="ai-chat-panel">
        <div className="ai-chat-header"><div className="ai-avatar"><Bot size={20}/></div><div><strong>Wolverine Assistant</strong><span>Corporate finance copilot · Sample workspace</span></div><span className="ai-demo-tag">DEMO</span></div>
        <div className="ai-chat-body">{messages.length === 0 ? <div className="ai-welcome"><div className="ai-welcome-icon"><Sparkles size={23}/></div><h2>Good morning. What can I help you with?</h2><p>Ask a question about your company’s finances. I’ll explain the relevant figures and suggest a practical next step.</p><div className="ai-prompt-grid">{prompts.map(prompt => <button type="button" key={prompt} onClick={() => sendMessage(prompt)}>{prompt}<ArrowUpRight size={14}/></button>)}</div></div> : <div className="ai-message-list" role="log" aria-live="polite" aria-relevant="additions" aria-label="Conversation messages">{messages.map((message,index) => <div className={`ai-message ${message.role}`} key={index}>{message.role === "assistant" && <div className="ai-message-avatar"><Bot size={15}/></div>}<div className="ai-message-bubble"><span>{message.role === "assistant" ? "WOLVERINE ASSISTANT" : "YOU"}</span><p>{message.text}</p></div></div>)}</div>}</div>
        <form className="ai-composer" onSubmit={event => { event.preventDefault(); sendMessage(); }}><input value={draft} onChange={event => setDraft(event.target.value)} placeholder="Ask about budgets, expenses, approvals..." aria-label="Ask Wolverine Assistant"/><button type="submit" disabled={!draft.trim()} aria-label="Send message"><Send size={17}/></button></form>
        <p className="ai-disclaimer">Preview responses use illustrative sample data. No live AI model or financial system is connected.</p>
      </section>
      <aside className="ai-side-column">
        <section className="ai-info-card"><div className="ai-card-title"><Sparkles size={16}/><h3>What your assistant can do</h3></div><div className="ai-capability"><span>01</span><div><strong>Understand financial questions</strong><p>Translate natural language into useful finance context.</p></div></div><div className="ai-capability"><span>02</span><div><strong>Analyze company performance</strong><p>Explain budget utilization, department spend, and exceptions.</p></div></div><div className="ai-capability"><span>03</span><div><strong>Recommend next actions</strong><p>Surface priorities while keeping approval decisions with people.</p></div></div></section>
        <section className="ai-info-card"><div className="ai-card-title"><ShieldCheck size={16}/><h3>Connected finance context</h3></div><div className="ai-source-row"><span><Wallet size={15}/> Budget overview</span><b>Sample data</b></div><div className="ai-source-row"><span><CreditCard size={15}/> Expense activity</span><b>Sample data</b></div><div className="ai-source-row"><span><ShieldCheck size={15}/> Approval queue</span><b>Sample data</b></div><div className="ai-source-row"><span><Building2 size={15}/> Department budgets</span><b>Sample data</b></div></section>
        <div className="ai-human-note"><ShieldCheck size={17}/><p><strong>Human-in-the-loop by design</strong><br/>The assistant recommends. Authorized finance team members make the final decisions.</p></div>
      </aside>
    </div>
  </div>;
}


const initialDepartments = [
  { id:"engineering", name:"Engineering", code:"ENG", owner:"Marcus Chen", initials:"MC", members:42, budget:820000, spent:639600, color:"lime" },
  { id:"product", name:"Product", code:"PRD", owner:"Olivia Rhye", initials:"OR", members:18, budget:540000, spent:345600, color:"green" },
  { id:"marketing", name:"Marketing", code:"MKT", owner:"Lana Steiner", initials:"LS", members:24, budget:420000, spent:218400, color:"blue" },
  { id:"operations", name:"Operations", code:"OPS", owner:"Demi Wilkinson", initials:"DW", members:16, budget:380000, spent:148200, color:"amber" },
  { id:"sales", name:"Sales & Growth", code:"SLG", owner:"Phoenix Baker", initials:"PB", members:21, budget:290000, spent:81200, color:"violet" }
];

function formatMoney(value:number) {
  return new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}).format(value);
}

function formatExpenseMoney(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

const overviewAllocationColors = ["lime", "dark", "gray", "pale", "mid"];

function getOverviewStats() {
  const totalBudget = initialDepartments.reduce((sum, department) => sum + department.budget, 0);
  const totalSpent = initialDepartments.reduce((sum, department) => sum + department.spent, 0);
  const remaining = Math.max(0, totalBudget - totalSpent);
  return {
    totalBudget,
    totalSpent,
    remaining,
    pendingApprovals: initialApprovalItems.filter((item) => item.status === "Pending").length,
    utilization: totalBudget ? Math.round((totalSpent / totalBudget) * 1000) / 10 : 0,
    remainingPercent: totalBudget ? Math.round((remaining / totalBudget) * 1000) / 10 : 0,
  };
}

function getOverviewAllocation() {
  return initialDepartments.map((department, index) => ({
    name: department.name,
    value: formatMoney(department.budget),
    pct: department.budget ? Math.round((department.spent / department.budget) * 100) : 0,
    color: overviewAllocationColors[index % overviewAllocationColors.length],
  }));
}

function formatCompactMoney(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2 }).format(value);
}

function DepartmentsPage() {
  const [departments,setDepartments] = useState(initialDepartments);
  const [query,setQuery] = useState("");
  const [showCreate,setShowCreate] = useState(false);
  const [name,setName] = useState("");
  const [owner,setOwner] = useState("");
  const [memberCount,setMemberCount] = useState("1");
  const [selected,setSelected] = useState<string|null>(null);
  const visible = departments.filter(d => (d.name+" "+d.owner+" "+d.code).toLowerCase().includes(query.toLowerCase()));
  const totalBudget = departments.reduce((sum,d)=>sum+d.budget,0);
  const totalSpent = departments.reduce((sum,d)=>sum+d.spent,0);
  const addDepartment = (event:React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !owner.trim()) return;
    const id = name.trim().toLowerCase().replace(/[^a-z0-9]+/g,"-")+"-"+Date.now();
    setDepartments(current=>[...current,{id,name:name.trim(),code:name.trim().slice(0,3).toUpperCase(),owner:owner.trim(),initials:owner.trim().split(/\s+/).map(part=>part[0]).join("").slice(0,2).toUpperCase(),members:Math.max(1,Number(memberCount)||1),budget:0,spent:0,color:"green"}]);
    setName("");setOwner("");setMemberCount("1");setShowCreate(false);
  };
  const selectedDepartment = departments.find(d=>d.id===selected);
  useEffect(()=>{const p=new URLSearchParams(window.location.search);const id=p.get("departmentId");const name=p.get("department");if(id&&departments.some(x=>x.id===id))setSelected(id);else if(name){const match=departments.find(x=>x.name.toLowerCase()===name.toLowerCase());if(match)setSelected(match.id);setQuery(name);}},[]);
  return <div className="module-page">{!selectedDepartment&&<WorkflowReturnLink/>}
    <div className="page-heading"><div><p className="eyebrow">ORGANIZATION</p><h1>Departments</h1><p className="page-subtitle">Manage teams, department owners, and budget responsibility.</p></div><div className="heading-actions"><button className="button button-primary" onClick={()=>setShowCreate(true)}><Plus size={16}/>Add department</button></div></div>
    <section className="module-metrics">
      <div className="module-stat"><span>Total departments</span><strong>{departments.length}</strong><small>Across this workspace</small></div>
      <div className="module-stat"><span>Department members</span><strong>{departments.reduce((s,d)=>s+d.members,0)}</strong><small>Assigned team members</small></div>
      <div className="module-stat"><span>Allocated budget</span><strong>{formatMoney(totalBudget)}</strong><small>Across listed departments</small></div>
      <div className="module-stat"><span>Budget utilized</span><strong>{totalBudget ? Math.round(totalSpent/totalBudget*100) : 0}%</strong><small>{formatMoney(totalSpent)} spent to date</small></div>
    </section>
    <section className="panel department-panel">
      <div className="panel-header department-header"><div><h2>Department directory</h2><p>Owners, team size, and budget utilization</p></div><label className="department-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search departments..." aria-label="Search departments"/></label></div>
      <div className="department-list">
        {visible.map(d=><article className="department-row" key={d.id}>
          <div className="department-identity"><span className={`department-code ${d.color}`}>{d.code}</span><div><strong>{d.name}</strong><small>{d.code} · Department</small></div></div>
          <div className="department-owner"><span className="department-owner-avatar">{d.initials}</span><div><strong>{d.owner}</strong><small>Department owner</small></div></div>
          <div className="department-members"><strong>{d.members}</strong><small>Members</small></div>
          <div className="department-budget"><div><strong>{formatMoney(d.spent)}</strong><span>of {formatMoney(d.budget)}</span></div><div className="progress-track"><i style={{width:`${d.budget ? Math.min(100,d.spent/d.budget*100) : 0}%`}}/></div><small>{d.budget ? Math.round(d.spent/d.budget*100)+"% utilized" : "No budget assigned"}</small></div>
          <button className="button button-secondary compact" onClick={()=>setSelected(d.id)}>View details</button>
        </article>)}
        {visible.length===0 && <div className="department-empty">No departments match “{query}”.</div>}
      </div>
      <div className="department-foot"><span>Showing {visible.length} of {departments.length} departments</span><span>Illustrative preview data</span></div>
    </section>
    {selectedDepartment && <div className="module-modal-backdrop" onClick={()=>setSelected(null)}><section className="module-modal" role="dialog" aria-modal="true" aria-labelledby="department-detail-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" onClick={()=>setSelected(null)} aria-label="Close details"><X size={17}/></button><p className="eyebrow">DEPARTMENT DETAILS</p><h2 id="department-detail-title">{selectedDepartment.name}</h2><WorkflowReturnLink/><p className="page-subtitle">Owned by {selectedDepartment.owner}</p><div className="module-detail-grid"><div><small>Team members</small><strong>{selectedDepartment.members}</strong></div><div><small>Allocated budget</small><strong>{formatMoney(selectedDepartment.budget)}</strong></div><div><small>Spent to date</small><strong>{formatMoney(selectedDepartment.spent)}</strong></div><div><small>Remaining</small><strong>{formatMoney(selectedDepartment.budget-selectedDepartment.spent)}</strong></div></div><div className="module-form-actions"><Link className="button button-secondary" href={buildWorkflowHref("Budgets",{budgetId:({Engineering:"BUD-2026-02",Product:"BUD-2026-03",Marketing:"BUD-2026-04",Operations:"BUD-2026-05","Sales & Growth":"BUD-2026-06"} as Record<string,string>)[selectedDepartment.name]||"BUD-2026-01"},currentWorkflowPath())}>View department budget</Link><Link className="button button-secondary" href={buildWorkflowHref("Project Budgets",{department:selectedDepartment.name},currentWorkflowPath())}>Related projects</Link><Link className="button button-secondary" href={buildWorkflowHref("Expenses",{department:selectedDepartment.name},currentWorkflowPath())}>Related expenses</Link></div><p className="module-demo-note">Illustrative preview only. Links preserve department context; no live directory or accounting records are connected.</p></section></div>}
    {showCreate && <div className="module-modal-backdrop" onClick={()=>setShowCreate(false)}><section className="module-modal" role="dialog" aria-modal="true" aria-labelledby="department-create-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" onClick={()=>setShowCreate(false)} aria-label="Close form"><X size={17}/></button><p className="eyebrow">NEW WORKSPACE UNIT</p><h2 id="department-create-title">Add department</h2><p className="page-subtitle">Create a department in this preview workspace.</p><form className="department-form" onSubmit={addDepartment}><label>Department name<input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Customer Success" required/></label><label>Department owner<input value={owner} onChange={e=>setOwner(e.target.value)} placeholder="Full name" required/></label><label>Initial team size<input type="number" min="1" max="999" value={memberCount} onChange={e=>setMemberCount(e.target.value)} required/></label><div className="module-form-actions"><button type="button" className="button button-secondary" onClick={()=>setShowCreate(false)}>Cancel</button><button type="submit" className="button button-primary"><Plus size={15}/>Create department</button></div></form><p className="module-demo-note">Preview only: this addition is held in local page state and is not saved to a live database.</p></section></div>}
  </div>;
}


const initialTeamMembers = [
{id:"mem-01",name:"Sayantan Banerjee",email:"sayantan@northstarlabs.example",initials:"SB",department:"Executive",role:"Owner",status:"Active",lastActive:"Just now"},
{id:"mem-02",name:"Marcus Chen",email:"marcus@northstarlabs.example",initials:"MC",department:"Engineering",role:"Admin",status:"Active",lastActive:"12 min ago"},
{id:"mem-03",name:"Olivia Rhye",email:"olivia@northstarlabs.example",initials:"OR",department:"Product",role:"Budget Manager",status:"Active",lastActive:"1 hour ago"},
{id:"mem-04",name:"Lana Steiner",email:"lana@northstarlabs.example",initials:"LS",department:"Marketing",role:"Member",status:"Active",lastActive:"Yesterday"},
{id:"mem-05",name:"Demi Wilkinson",email:"demi@northstarlabs.example",initials:"DW",department:"Operations",role:"Approver",status:"Active",lastActive:"Yesterday"},
{id:"mem-06",name:"Phoenix Baker",email:"phoenix@northstarlabs.example",initials:"PB",department:"Sales & Growth",role:"Member",status:"Invited",lastActive:"Invitation pending"}
];
const teamRoles = [
{name:"Owner",description:"Full workspace control, billing, and role management",access:"All permissions"},
{name:"Admin",description:"Manage members, departments, settings, and workspace operations",access:"Workspace administration"},
{name:"Budget Manager",description:"Create and manage assigned budgets and allocations",access:"Budget management"},
{name:"Approver",description:"Review and decide on assigned expense and budget requests",access:"Assigned approvals"},
{name:"Member",description:"Submit expenses and view permitted team information",access:"Limited workspace access"}
];
function TeamAccessPage() {
 const [members,setMembers]=useState(initialTeamMembers);
 const [query,setQuery]=useState("");
 const [statusFilter,setStatusFilter]=useState("All members");
 const [roleFilter,setRoleFilter]=useState("All roles");
 const [showInvite,setShowInvite]=useState(false);
 const [inviteEmail,setInviteEmail]=useState("");
 const [inviteName,setInviteName]=useState("");
 const [inviteRole,setInviteRole]=useState("Member");
 const [inviteDepartment,setInviteDepartment]=useState("Engineering");
 const [showRoles,setShowRoles]=useState(false);
 const [selectedMemberId,setSelectedMemberId]=useState<string|null>(null);
 const [notice,setNotice]=useState("");
 const activeCount=members.filter(m=>m.status==="Active").length;
 const invitedCount=members.filter(m=>m.status==="Invited").length;
 const visible=members.filter(m=>(m.name+" "+m.email+" "+m.department).toLowerCase().includes(query.toLowerCase())&&(statusFilter==="All members"||m.status===statusFilter)&&(roleFilter==="All roles"||m.role===roleFilter));
 const inviteMember=(event:React.FormEvent<HTMLFormElement>)=>{
  event.preventDefault(); const email=inviteEmail.trim().toLowerCase();
  if(!email||!email.includes("@"))return;
  if(members.some(m=>m.email.toLowerCase()===email)){setNotice("This email is already in the workspace directory.");return;}
  const name=inviteName.trim()||email.split("@")[0].replace(/[._-]+/g," ");
  const initials=name.split(/\s+/).map(part=>part[0]).join("").slice(0,2).toUpperCase();
  setMembers(current=>[{id:"invite-"+Date.now(),name,email,initials,department:inviteDepartment,role:inviteRole,status:"Invited",lastActive:"Invitation pending"},...current]);
  setInviteEmail("");setInviteName("");setInviteRole("Member");setShowInvite(false);setNotice("Invitation added to this local preview. No email was sent.");
 };
 const changeRole=(id:string,role:string)=>{setMembers(current=>current.map(m=>m.id===id?{...m,role}:m));setNotice("Role updated in this local preview only.");};
 const toggleStatus=(id:string)=>{setMembers(current=>current.map(m=>m.id===id?{...m,status:m.status==="Active"?"Suspended":"Active",lastActive:m.status==="Active"?"Access paused in preview":m.lastActive}:m));setNotice("Member status changed in this local preview only.");};
 const selectedMember=members.find(m=>m.id===selectedMemberId);
 useEffect(()=>{const id=new URLSearchParams(window.location.search).get("memberId");if(id&&members.some(m=>m.id===id))setSelectedMemberId(id);},[]);
 return <div className="module-page team-access-page">{!selectedMember&&<WorkflowReturnLink/>}
  <div className="page-heading"><div><p className="eyebrow">WORKSPACE ADMINISTRATION</p><h1>Team & Access</h1><p className="page-subtitle">Manage workspace members, invitations, and role-based access.</p></div><div className="heading-actions"><button className="button button-secondary" onClick={()=>setShowRoles(!showRoles)}><ShieldCheck size={15}/>{showRoles?"Hide role guide":"Role guide"}</button><button className="button button-primary" onClick={()=>setShowInvite(true)}><Plus size={16}/>Invite member</button></div></div>
  {notice&&<div className="team-notice"><span>{notice}</span><button onClick={()=>setNotice("")} aria-label="Dismiss notice"><X size={14}/></button></div>}
  <section className="module-metrics team-metrics"><div className="module-stat"><span>Total members</span><strong>{members.length}</strong><small>In this workspace preview</small></div><div className="module-stat"><span>Active members</span><strong>{activeCount}</strong><small>Active sample accounts</small></div><div className="module-stat"><span>Pending invitations</span><strong>{invitedCount}</strong><small>Not yet accepted</small></div><div className="module-stat"><span>Access roles</span><strong>{teamRoles.length}</strong><small>Defined role templates</small></div></section>
  {showRoles&&<section className="panel team-role-panel"><div className="panel-header"><div><h2>Role guide</h2><p>Illustrative permission boundaries for the workspace.</p></div></div><div className="team-role-grid">{teamRoles.map(role=><article className="team-role-card" key={role.name}><div><strong>{role.name}</strong><span>{role.access}</span></div><p>{role.description}</p></article>)}</div><p className="module-demo-note">These are product-design role definitions only. Enforced permissions require server-side authorization policies.</p></section>}
  <section className="panel team-directory-panel"><div className="panel-header team-directory-header"><div><h2>Member directory</h2><p>People, roles, departments, and account status</p></div><div className="team-filters"><label className="department-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search people..." aria-label="Search members"/></label><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} aria-label="Filter by status"><option>All members</option><option>Active</option><option>Invited</option><option>Suspended</option></select><select value={roleFilter} onChange={e=>setRoleFilter(e.target.value)} aria-label="Filter by role"><option>All roles</option>{teamRoles.map(role=><option key={role.name}>{role.name}</option>)}</select></div></div>
   <div className="team-table-wrap"><table className="team-table"><thead><tr><th>MEMBER</th><th>DEPARTMENT</th><th>ROLE</th><th>STATUS</th><th>LAST ACTIVITY</th><th>ACCESS</th></tr></thead><tbody>{visible.map(member=><tr key={member.id}><td><div className="team-person"><span className="team-avatar">{member.initials}</span><span><strong>{member.name}</strong><small>{member.email}</small><button className="text-link" type="button" onClick={()=>setSelectedMemberId(member.id)}>View access details</button></span></div></td><td>{member.department}</td><td><select className="team-role-select" value={member.role} disabled={member.role==="Owner"} onChange={e=>changeRole(member.id,e.target.value)} aria-label={"Change role for "+member.name}>{teamRoles.map(role=><option key={role.name}>{role.name}</option>)}</select></td><td><span className={"team-status "+member.status.toLowerCase()}>{member.status}</span></td><td className="team-last-active">{member.lastActive}</td><td><button className="button button-secondary compact" disabled={member.role==="Owner"} onClick={()=>toggleStatus(member.id)}>{member.status==="Suspended"?"Restore access":"Suspend"}</button></td></tr>)}{visible.length===0&&<tr><td colSpan={6}><div className="department-empty">No members match these filters.</div></td></tr>}</tbody></table></div>
   <div className="department-foot"><span>Showing {visible.length} of {members.length} members</span><span>Illustrative preview data · Changes are not saved</span></div>
  </section>
  {selectedMember&&<div className="module-modal-backdrop" onClick={()=>setSelectedMemberId(null)}><section className="module-modal" role="dialog" aria-modal="true" aria-labelledby="member-detail-title" onClick={e=>e.stopPropagation()}><button className="module-modal-close" onClick={()=>setSelectedMemberId(null)} aria-label="Close member details"><X size={17}/></button><p className="eyebrow">ACCESS CONTEXT · {selectedMember.id}</p><h2 id="member-detail-title">{selectedMember.name}</h2><WorkflowReturnLink/><div className="module-detail-grid"><div><small>Email</small><strong>{selectedMember.email}</strong></div><div><small>Department</small><strong>{selectedMember.department}</strong></div><div><small>Workspace role</small><strong>{selectedMember.role}</strong></div><div><small>Account status</small><strong>{selectedMember.status}</strong></div><div><small>Last activity</small><strong>{selectedMember.lastActive}</strong></div><div><small>Role access</small><strong>{teamRoles.find(role=>role.name===selectedMember.role)?.access||"No access profile"}</strong></div></div><p className="module-demo-note">Role definitions are illustrative UI guidance only. Server-side permission enforcement is not connected.</p><div className="module-form-actions"><button className="button button-secondary" onClick={()=>setSelectedMemberId(null)}>Return to team directory</button></div></section></div>}
  {showInvite&&<div className="module-modal-backdrop" onClick={()=>setShowInvite(false)}><section className="module-modal team-invite-modal" role="dialog" aria-modal="true" aria-labelledby="team-invite-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" onClick={()=>setShowInvite(false)} aria-label="Close invite form"><X size={17}/></button><p className="eyebrow">WORKSPACE INVITATION</p><h2 id="team-invite-title">Invite a team member</h2><p className="page-subtitle">Add a person to the preview directory and choose their starting role.</p><form className="department-form" onSubmit={inviteMember}><label>Email address<input type="email" value={inviteEmail} onChange={e=>setInviteEmail(e.target.value)} placeholder="name@company.com" required/></label><label>Full name (optional)<input value={inviteName} onChange={e=>setInviteName(e.target.value)} placeholder="e.g. Taylor Morgan"/></label><label>Department<select value={inviteDepartment} onChange={e=>setInviteDepartment(e.target.value)}><option>Engineering</option><option>Product</option><option>Marketing</option><option>Operations</option><option>Sales & Growth</option><option>Executive</option></select></label><label>Workspace role<select value={inviteRole} onChange={e=>setInviteRole(e.target.value)}>{teamRoles.filter(r=>r.name!=="Owner").map(role=><option key={role.name}>{role.name}</option>)}</select></label><div className="module-form-actions"><button type="button" className="button button-secondary" onClick={()=>setShowInvite(false)}>Cancel</button><button type="submit" className="button button-primary"><Plus size={15}/>Add to preview</button></div></form><p className="module-demo-note">Preview only: no email is sent, no account is created, and no permissions are granted.</p></section></div>}
 </div>;
}


const initialBudgets = [
 {id:"BUD-2026-01",name:"FY 2026 Operating Budget",owner:"Finance",period:"Jan – Dec 2026",allocated:2450000,spent:1684320,committed:0,department:"All departments",status:"Active"},
 {id:"BUD-2026-02",name:"Engineering Platform & Infrastructure",owner:"Marcus Chen",period:"Jan – Dec 2026",allocated:820000,spent:639600,committed:42000,department:"Engineering",status:"Active"},
 {id:"BUD-2026-03",name:"Product Development",owner:"Olivia Rhye",period:"Jan – Dec 2026",allocated:540000,spent:345600,committed:18000,department:"Product",status:"Active"},
 {id:"BUD-2026-04",name:"Marketing & Demand Generation",owner:"Lana Steiner",period:"Jan – Dec 2026",allocated:420000,spent:218400,committed:12000,department:"Marketing",status:"Active"},
 {id:"BUD-2026-05",name:"Operations & Workplace",owner:"Demi Wilkinson",period:"Jan – Dec 2026",allocated:380000,spent:148200,committed:9000,department:"Operations",status:"Active"},
 {id:"BUD-2026-06",name:"Sales Enablement",owner:"Phoenix Baker",period:"Jan – Dec 2026",allocated:290000,spent:81200,committed:6000,department:"Sales & Growth",status:"Active"}
];
function BudgetPlanningPage(){
 const [budgets,setBudgets]=useState(initialBudgets);
 const [query,setQuery]=useState("");
 const [departmentFilter,setDepartmentFilter]=useState("All departments");
 const [statusFilter,setStatusFilter]=useState("All statuses");
 const [showCreate,setShowCreate]=useState(false);
 const [name,setName]=useState("");
 const [department,setDepartment]=useState("Engineering");
 const [owner,setOwner]=useState("");
 const [amount,setAmount]=useState("");
 const [notice,setNotice]=useState("");
 const [selected,setSelected]=useState<string|null>(null);
 const [showReallocation,setShowReallocation]=useState(false);
 const [fromDepartment,setFromDepartment]=useState("Engineering");
 const [toDepartment,setToDepartment]=useState("Product");
 const [transferAmount,setTransferAmount]=useState("");
 const [transferReason,setTransferReason]=useState("");
 const [reallocationNotice,setReallocationNotice]=useState("");
 const [reallocationDrafts,setReallocationDrafts]=useState<Array<{id:string;from:string;to:string;amount:number;reason:string;createdAt:string;status:"Draft · not submitted"}>>([]);
 const activeDepartmentBudgets=budgets.filter(b=>b.department!=="All departments"&&b.status==="Active");
 const totalAllocated=activeDepartmentBudgets.reduce((sum,b)=>sum+b.allocated,0);
 const totalSpent=activeDepartmentBudgets.reduce((sum,b)=>sum+b.spent,0);
 const totalCommitted=activeDepartmentBudgets.reduce((sum,b)=>sum+(b.committed||0),0);
 const remaining=totalAllocated-totalSpent-totalCommitted;
 const sourceBudget=activeDepartmentBudgets.find(b=>b.department===fromDepartment);
 const sourceAvailable=sourceBudget?sourceBudget.allocated-sourceBudget.spent-(sourceBudget.committed||0):0;
 const createReallocationDraft=(event:React.FormEvent<HTMLFormElement>)=>{
  event.preventDefault();const value=Number(transferAmount);
  if(fromDepartment===toDepartment){setReallocationNotice("Choose two different departments for a reallocation.");return;}
  if(!Number.isSafeInteger(value)||value<=0){setReallocationNotice("Enter a positive whole-dollar transfer amount.");return;}
  if(value>sourceAvailable){setReallocationNotice("The transfer exceeds the source department’s uncommitted balance of "+formatMoney(sourceAvailable)+".");return;}
  if(!transferReason.trim()){setReallocationNotice("Add a business reason before saving this proposal.");return;}
  setReallocationDrafts(current=>[{id:"RAL-"+Date.now(),from:fromDepartment,to:toDepartment,amount:value,reason:transferReason.trim(),createdAt:new Date().toLocaleString("en-US"),status:"Draft · not submitted"},...current]);
  setTransferAmount("");setTransferReason("");setShowReallocation(false);
  setReallocationNotice("Reallocation proposal saved in this browser preview. No funds were moved and no approver was notified.");
 };
 const draftCount=budgets.filter(b=>b.department!=="All departments"&&b.status==="Draft").length;
 const visible=budgets.filter(b=>(b.name+" "+b.department+" "+b.owner+" "+b.id).toLowerCase().includes(query.trim().toLowerCase())&&(departmentFilter==="All departments"||b.department===departmentFilter)&&(statusFilter==="All statuses"||b.status===statusFilter));
 const createBudget=(event:React.FormEvent<HTMLFormElement>)=>{
  event.preventDefault();
  const value=Number(amount);
  if(!name.trim()||!owner.trim()||!Number.isSafeInteger(value)||value<=0){setNotice("Enter a budget name, owner, and a positive whole-dollar allocation.");return;}
  const duplicate=budgets.some(b=>b.department===department&&b.name.trim().toLowerCase()===name.trim().toLowerCase());
  if(duplicate){setNotice("A budget with this name already exists for the selected department.");return;}
  setBudgets(current=>[{id:"BUD-"+Date.now(),name:name.trim(),owner:owner.trim(),period:"Jan – Dec 2027",allocated:value,spent:0,committed:0,department,status:"Draft"},...current]);
  setName("");setOwner("");setAmount("");setShowCreate(false);
  setStatusFilter("Draft");setDepartmentFilter("All departments");setQuery("");
  setNotice("Draft added to this browser preview only. It is not approved, submitted, or saved to a server.");
 };
 const exportBudgets=()=>{
  const headers=["Budget ID","Budget name","Period","Department","Owner","Allocated USD","Spent USD","Committed USD","Uncommitted USD","Status"];
  const rows=visible.map(b=>[b.id,b.name,b.period,b.department,b.owner,b.allocated,b.spent,b.committed||0,b.allocated-b.spent-(b.committed||0),b.status]);
  const csv=[headers,...rows].map(row=>row.map(value=>'"'+String(value??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
  const url=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8;"}));
  const anchor=document.createElement("a");anchor.href=url;anchor.download="wolverine-illustrative-budgets.csv";anchor.click();URL.revokeObjectURL(url);
 };
 useEffect(()=>{
  if(!showCreate&&selected===null)return;
  const onKeyDown=(event:KeyboardEvent)=>{if(event.key==="Escape"){setShowCreate(false);setShowReallocation(false);setSelected(null);}};
  window.addEventListener("keydown",onKeyDown);
  return()=>window.removeEventListener("keydown",onKeyDown);
 },[showCreate,showReallocation,selected]);
 const chosen=budgets.find(b=>b.id===selected);
 useEffect(()=>{const p=new URLSearchParams(window.location.search);const id=p.get("budgetId");const dept=p.get("department");if(id&&budgets.some(x=>x.id===id))setSelected(id);if(dept)setDepartmentFilter(dept);},[]);
 return <div className="module-page budget-planning-page">{!chosen&&<WorkflowReturnLink/>}
  <div className="page-heading"><div><p className="eyebrow">FINANCIAL PLANNING</p><h1>Budgets</h1><p className="page-subtitle">Manage department allocations, review available funds, and track draft plans.</p></div><div className="heading-actions"><button className="button button-secondary" type="button" onClick={exportBudgets}><Download size={15}/>Export CSV</button><button className="button button-primary" type="button" onClick={()=>{setNotice("");setShowCreate(true);}}><Plus size={16}/>Create budget</button></div></div>
  {notice&&<div className="team-notice" role="status" aria-live="polite"><span>{notice}</span><button type="button" onClick={()=>setNotice("")} aria-label="Dismiss notice"><X size={14}/></button></div>}
  <section className="module-metrics budget-metrics" aria-label="Budget summary">
   <div className="module-stat"><span>Approved allocation</span><strong>{formatMoney(totalAllocated)}</strong><small>Active department budgets</small></div>
   <div className="module-stat"><span>Spent to date</span><strong>{formatMoney(totalSpent)}</strong><small>{totalAllocated?((totalSpent/totalAllocated)*100).toFixed(1):"0.0"}% of approved allocation</small></div>
   <div className="module-stat"><span>Uncommitted balance</span><strong>{formatMoney(remaining)}</strong><small>Allocation less actual and committed spend</small></div>
   <div className="module-stat"><span>Committed spend</span><strong>{formatMoney(totalCommitted)}</strong><small>Reserved against active allocations</small></div>
   <div className="module-stat"><span>Active department plans</span><strong>{activeDepartmentBudgets.length}</strong><small>{draftCount} draft plans excluded from totals</small></div>
  </section>
  <section className="panel budget-health-panel"><div className="panel-header"><div><h2>Allocation health</h2><p>Actual spend compared with active department allocations</p></div><span className="budget-health-legend"><i/> Spent <i className="remaining-dot"/> Available</span></div>
   <div className="budget-health-list">{activeDepartmentBudgets.map(b=>{const pct=b.allocated>0?b.spent/b.allocated*100:0;const safePct=Math.max(0,Math.min(100,pct));return <div className="budget-health-row" key={b.id}><div className="budget-health-name"><strong>{b.department}</strong><small>{b.owner}</small></div><div className="budget-health-track" role="meter" aria-label={b.department+" budget utilization"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(safePct)}><i style={{width:safePct+"%"}}/></div><div className="budget-health-values"><strong>{pct.toFixed(1)}%</strong><small>{formatMoney(b.spent)} actual · {formatMoney(b.committed||0)} committed</small></div></div>})}{activeDepartmentBudgets.length===0&&<p className="department-empty">No active department allocations yet.</p>}</div>
  </section>
  <section className="panel reallocation-panel"><div className="panel-header"><div><h2>Department reallocations</h2><p>Prepare a proposed transfer using uncommitted funds only</p></div><button type="button" className="button button-secondary compact" onClick={()=>{setReallocationNotice("");setShowReallocation(true);}}><ArrowLeftRight size={14}/> Propose reallocation</button></div>
   <div className="reallocation-summary"><span><strong>{reallocationDrafts.length}</strong> local proposals</span><span>Drafts do not change department allocations</span></div>
   {reallocationDrafts.length>0?<div className="reallocation-list">{reallocationDrafts.map(item=><article className="reallocation-item" key={item.id}><div className="reallocation-route"><strong>{item.from}</strong><ArrowRight size={14}/><strong>{item.to}</strong></div><div><strong>{formatMoney(item.amount)}</strong><small>{item.reason}</small></div><span className="team-status invited">{item.status}</span><small>{item.createdAt}</small></article>)}</div>:<p className="reallocation-empty">No proposals yet. Create a draft to document a potential transfer for finance review.</p>}
   <p className="module-demo-note">Preview workflow only: proposals are held in browser memory. They are not submitted, approved, audited, or applied to budgets.</p>
  </section>
  <section className="panel budget-directory-panel"><div className="panel-header budget-directory-header"><div><h2>Budget register</h2><p>Search and filter budget plans, owners, and status</p></div><div className="budget-filters"><label className="department-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search budgets..." aria-label="Search budgets"/></label><select value={departmentFilter} onChange={e=>setDepartmentFilter(e.target.value)} aria-label="Filter by department"><option>All departments</option><option>Engineering</option><option>Product</option><option>Marketing</option><option>Operations</option><option>Sales & Growth</option></select><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} aria-label="Filter by status"><option>All statuses</option><option>Active</option><option>Draft</option></select></div></div>
   <div className="team-table-wrap"><table className="team-table budget-table"><thead><tr><th>BUDGET</th><th>DEPARTMENT</th><th>OWNER</th><th>ALLOCATED</th><th>ACTUAL</th><th>COMMITTED</th><th>UNCOMMITTED</th><th>STATUS</th><th>DETAILS</th></tr></thead><tbody>{visible.map(b=><tr key={b.id}><td><div className="budget-name-cell"><strong>{b.name}</strong><small>{b.id} · {b.period}</small></div></td><td>{b.department==="All departments"?"Organization roll-up":b.department}</td><td>{b.owner}</td><td>{formatMoney(b.allocated)}</td><td>{formatMoney(b.spent)}</td><td>{formatMoney(b.committed||0)}</td><td>{formatMoney(b.allocated-b.spent-(b.committed||0))}</td><td><span className={"team-status "+(b.status==="Active"?"active":"invited")}>{b.status}</span></td><td><button type="button" className="button button-secondary compact" aria-label={"View details for "+b.name} onClick={()=>setSelected(b.id)}>Details</button></td></tr>)}{visible.length===0&&<tr><td colSpan={8}><div className="department-empty" role="status">No budgets match these filters. <button type="button" className="text-link" onClick={()=>{setQuery("");setDepartmentFilter("All departments");setStatusFilter("All statuses");}}>Clear filters</button></div></td></tr>}</tbody></table></div>
   <div className="department-foot"><span>Showing {visible.length} of {budgets.length} budget records</span><span>Illustrative preview · Changes reset on refresh</span></div>
  </section>
  {showCreate&&<div className="module-modal-backdrop" onClick={()=>setShowCreate(false)}><section className="module-modal" role="dialog" aria-modal="true" aria-labelledby="budget-create-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" onClick={()=>setShowCreate(false)} aria-label="Close form"><X size={17}/></button><p className="eyebrow">BUDGET WORKFLOW</p><h2 id="budget-create-title">Create a budget draft</h2><p className="page-subtitle">Prepare a proposed allocation for the 2027 planning cycle.</p><form className="department-form" onSubmit={createBudget}><label>Budget name<input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Customer success expansion" maxLength={80} required/></label><label>Department<select aria-label="Budget department" value={department} onChange={e=>setDepartment(e.target.value)}><option>Engineering</option><option>Product</option><option>Marketing</option><option>Operations</option><option>Sales & Growth</option></select></label><label>Budget owner<input value={owner} onChange={e=>setOwner(e.target.value)} placeholder="Responsible budget owner" maxLength={80} required/></label><label>Requested allocation (USD)<input type="number" min="1" max="1000000000" step="1" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="e.g. 125000" required/></label><div className="module-form-actions"><button type="button" className="button button-secondary" onClick={()=>setShowCreate(false)}>Cancel</button><button type="submit" className="button button-primary"><Plus size={15}/>Create draft</button></div></form><p className="module-demo-note">Drafts are held in browser memory only. They do not change approved totals or create a persistent finance record.</p></section></div>}
  {chosen&&<div className="module-modal-backdrop" onClick={()=>setSelected(null)}><section className="module-modal" role="dialog" aria-modal="true" aria-labelledby="budget-detail-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" onClick={()=>setSelected(null)} aria-label="Close details"><X size={17}/></button><p className="eyebrow">BUDGET DETAILS · {chosen.id}</p><h2 id="budget-detail-title">{chosen.name}</h2><WorkflowReturnLink/><div className="module-detail-grid"><div><small>Allocated</small><strong>{formatMoney(chosen.allocated)}</strong></div><div><small>Spent</small><strong>{formatMoney(chosen.spent)}</strong></div><div><small>Committed</small><strong>{formatMoney(chosen.committed||0)}</strong></div><div><small>Uncommitted</small><strong>{formatMoney(chosen.allocated-chosen.spent-(chosen.committed||0))}</strong></div><div><small>Utilization</small><strong>{chosen.allocated?((chosen.spent/chosen.allocated)*100).toFixed(1):"0.0"}%</strong></div></div><p className="page-subtitle">Owner: {chosen.owner} · Department: {chosen.department==="All departments"?"Organization roll-up":chosen.department} · Period: {chosen.period}</p><div className="module-form-actions"><Link className="button button-secondary" href={buildWorkflowHref("Departments",{department:chosen.department},currentWorkflowPath())}>Open department</Link><Link className="button button-secondary" href={buildWorkflowHref("Project Budgets",{department:chosen.department},currentWorkflowPath())}>Project budgets</Link><Link className="button button-secondary" href={buildWorkflowHref("Expenses",{department:chosen.department},currentWorkflowPath())}>Related expenses</Link></div><p className="module-demo-note">Illustrative sample data. Navigation preserves department context; no connected accounting record is available.</p></section></div>}
  {reallocationNotice&&<div className="team-notice" role="status" aria-live="polite"><span>{reallocationNotice}</span><button type="button" onClick={()=>setReallocationNotice("")} aria-label="Dismiss reallocation notice"><X size={14}/></button></div>}
  {showReallocation&&<div className="module-modal-backdrop" onClick={()=>setShowReallocation(false)}><section className="module-modal" role="dialog" aria-modal="true" aria-labelledby="reallocation-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" onClick={()=>setShowReallocation(false)} aria-label="Close reallocation form"><X size={17}/></button><p className="eyebrow">BUDGET CONTROL</p><h2 id="reallocation-title">Propose a reallocation</h2><p className="page-subtitle">Prepare a proposed transfer between department plans. This saves a draft only.</p><form className="department-form" onSubmit={createReallocationDraft}><label>Source department<select value={fromDepartment} onChange={e=>setFromDepartment(e.target.value)}>{activeDepartmentBudgets.map(b=><option key={b.department}>{b.department}</option>)}</select></label><label>Destination department<select value={toDepartment} onChange={e=>setToDepartment(e.target.value)}>{activeDepartmentBudgets.map(b=><option key={b.department}>{b.department}</option>)}</select></label><div className="reallocation-available" id="reallocation-available"><span>Uncommitted source balance</span><strong>{formatMoney(sourceAvailable)}</strong></div><label>Transfer amount (USD)<input type="number" min="1" step="1" aria-describedby="reallocation-available" value={transferAmount} onChange={e=>setTransferAmount(e.target.value)} placeholder="e.g. 25000" required/></label><label>Business reason<textarea value={transferReason} onChange={e=>setTransferReason(e.target.value)} placeholder="Explain why the receiving department needs this allocation..." maxLength={500} required/></label><div className="module-form-actions"><button type="button" className="button button-secondary" onClick={()=>setShowReallocation(false)}>Cancel</button><button type="submit" className="button button-primary"><Plus size={15}/>Save proposal draft</button></div></form><p className="module-demo-note">No allocation changes when this draft is saved. Approval routing and audit history require the backend workflow.</p></section></div>}
 </div>;
}




const initialApprovalItems = [
 {id:"APR-0084",title:"Annual design platform renewal",type:"Expense",requester:"Olivia Rhye",initials:"OR",department:"Product",amount:2450,date:"2026-12-18",priority:"High",status:"Pending",owner:"Marcus Chen",description:"Annual Figma collaboration subscription for the product design team.",checks:["Within illustrative department allocation","Receipt attached"],flags:["High-value review threshold applies"]},
 {id:"APR-0083",title:"Development workstation accessories",type:"Expense",requester:"Phoenix Baker",initials:"PB",department:"Engineering",amount:1280,date:"2026-12-18",priority:"Normal",status:"Pending",owner:"Marcus Chen",description:"Accessories required for engineering workstation upgrades.",checks:["Receipt attached","Category is Equipment"],flags:[]},
 {id:"APR-0082",title:"Regional campaign travel",type:"Expense",requester:"Lana Steiner",initials:"LS",department:"Marketing",amount:860,date:"2026-12-17",priority:"Normal",status:"Approved",owner:"Demi Wilkinson",description:"Travel for regional campaign planning and customer meetings.",checks:["Receipt attached","Within illustrative travel policy"],flags:[]},
 {id:"APR-0081",title:"Workspace meeting room",type:"Expense",requester:"Demi Wilkinson",initials:"DW",department:"Operations",amount:425,date:"2026-12-16",priority:"High",status:"Pending",owner:"Sayantan Banerjee",description:"Room booking for a cross-functional operations review.",checks:["Business purpose provided"],flags:["Receipt missing"]},
 {id:"APR-0080",title:"Infrastructure service renewal",type:"Expense",requester:"Marcus Chen",initials:"MC",department:"Engineering",amount:3280,date:"2026-12-15",priority:"Urgent",status:"Pending",owner:"Sayantan Banerjee",description:"Cloud infrastructure service renewal for production workloads.",checks:["Receipt attached"],flags:["Exceeds illustrative $2,500 review threshold"]},
 {id:"APR-0079",title:"Q1 product research allocation",type:"Budget request",requester:"Olivia Rhye",initials:"OR",department:"Product",amount:18500,date:"2026-12-14",priority:"Normal",status:"Pending",owner:"Sayantan Banerjee",description:"Incremental allocation for customer research interviews and prototype testing.",checks:["Department owner assigned"],flags:["Requires budget-owner confirmation"]},
 {id:"APR-0078",title:"Product leadership offsite",type:"Expense",requester:"Olivia Rhye",initials:"OR",department:"Product",amount:1940,date:"2026-12-13",priority:"Normal",status:"Rejected",owner:"Marcus Chen",description:"Travel and venue costs for the product leadership offsite.",checks:["Receipt attached"],flags:["Rejected in sample history"]}
];
function ApprovalsPage(){
 const [items,setItems]=useState(initialApprovalItems);
 const [query,setQuery]=useState("");
 const [status,setStatus]=useState("Pending");
 const [type,setType]=useState("All types");
 const [priority,setPriority]=useState("All priorities");
 const [selected,setSelected]=useState<string|null>(null);
 const [comment,setComment]=useState("");
 const [reviewNotes,setReviewNotes]=useState<Record<string,string>>({});
 const [notice,setNotice]=useState("");
 const visible=items.filter(x=>(x.id+" "+x.title+" "+x.requester+" "+x.department).toLowerCase().includes(query.toLowerCase())&&(status==="All statuses"||x.status===status)&&(type==="All types"||x.type===type)&&(priority==="All priorities"||x.priority===priority));
 const pending=items.filter(x=>x.status==="Pending").length;
 const approved=items.filter(x=>x.status==="Approved").length;
 const flagged=items.filter(x=>x.status==="Pending"&&x.flags.length>0).length;
 const total=items.filter(x=>x.status==="Pending").reduce((sum,x)=>sum+x.amount,0);
 const chosen=items.find(x=>x.id===selected);
 useEffect(()=>{try{const saved=JSON.parse(sessionStorage.getItem("wolverine-preview-expense-status")||"{}") as Record<string,string>;if(Object.keys(saved).length)setItems(current=>current.map(item=>saved[item.id]?{...item,status:saved[item.id]}:item));}catch{}const p=new URLSearchParams(window.location.search);const id=p.get("approvalId");const expense=p.get("expenseId");const map:Record<string,string>={"EXP-2048":"APR-0084","EXP-2047":"APR-0083","EXP-2046":"APR-0082","EXP-2045":"APR-0081","EXP-2044":"APR-0080","EXP-2043":"APR-0078"};const target=id||(expense?map[expense]:null);if(target&&items.some(x=>x.id===target))setSelected(target);},[]);
 const decide=(id:string,next:"Approved"|"Rejected")=>{const expenseMap:Record<string,string>={"APR-0084":"EXP-2048","APR-0083":"EXP-2047","APR-0082":"EXP-2046","APR-0081":"EXP-2045","APR-0080":"EXP-2044","APR-0078":"EXP-2043"};const expenseId=expenseMap[id];if(expenseId){try{const current=JSON.parse(sessionStorage.getItem("wolverine-preview-expense-status")||"{}") as Record<string,string>;sessionStorage.setItem("wolverine-preview-expense-status",JSON.stringify({...current,[expenseId]:next}));}catch{}}setItems(current=>current.map(x=>x.id===id?{...x,status:next}:x));setReviewNotes(current=>({...current,[id]:comment.trim()}));setSelected(null);setComment("");setNotice("Decision recorded in this browser session preview only. No real approval, payment, or audit event was created.");};
 return <div className="module-page approvals-page">{!chosen&&<WorkflowReturnLink/>}
  <div className="page-heading"><div><p className="eyebrow">WORKSPACE · CONTROL & GOVERNANCE</p><h1>Approvals</h1><p className="page-subtitle">Review employee expenses and budget requests before a decision is made.</p></div></div>
  {notice&&<div className="team-notice" role="status" aria-live="polite"><span>{notice}</span><button onClick={()=>setNotice("")} aria-label="Dismiss notice"><X size={14}/></button></div>}
  <section className="module-metrics approval-metrics">
   <div className="module-stat"><span>Pending decisions</span><strong>{pending}</strong><small>Awaiting reviewer action</small></div>
   <div className="module-stat"><span>Pending value</span><strong>{formatExpenseMoney(total)}</strong><small>Across pending requests</small></div>
   <div className="module-stat"><span>Approved</span><strong>{approved}</strong><small>Sample decisions recorded</small></div>
   <div className="module-stat"><span>Needs attention</span><strong>{flagged}</strong><small>Pending requests with review flags</small></div>
  </section>
  <section className="panel approval-guidance"><div className="approval-guidance-icon"><ShieldCheck size={18}/></div><div><strong>Review before deciding</strong><p>Check requester identity, department ownership, amount, business purpose, supporting evidence, and applicable policy signals. A flag is a prompt for review—not an automatic rejection.</p></div></section>
  <section className="panel approval-queue-panel"><div className="panel-header approval-queue-header"><div><h2>Approval queue</h2><p>Requests routed for workspace review</p></div><div className="approval-filters"><label className="department-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search requests..." aria-label="Search approvals"/></label><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Filter approval status"><option>Pending</option><option>Approved</option><option>Rejected</option><option>All statuses</option></select><select value={type} onChange={e=>setType(e.target.value)} aria-label="Filter request type"><option>All types</option><option>Expense</option><option>Budget request</option></select><select value={priority} onChange={e=>setPriority(e.target.value)} aria-label="Filter priority"><option>All priorities</option><option>Urgent</option><option>High</option><option>Normal</option></select></div></div>
   <div className="team-table-wrap"><table className="team-table approval-table"><thead><tr><th>REQUEST</th><th>REQUESTER</th><th>DEPARTMENT</th><th>TYPE</th><th>SUBMITTED</th><th>AMOUNT</th><th>PRIORITY</th><th>STATUS</th><th></th></tr></thead><tbody>{visible.map(item=><tr key={item.id}><td><div className="budget-name-cell"><strong>{item.title}</strong><small>{item.id}{item.flags.length?" · "+item.flags.length+" review flag(s)":""}</small></div></td><td><div className="team-person"><span className="team-avatar">{item.initials}</span><span><strong>{item.requester}</strong><small>Reviewer: {item.owner}</small></span></div></td><td>{item.department}</td><td>{item.type}</td><td>{new Date(item.date+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})}</td><td>{formatExpenseMoney(item.amount)}</td><td><span className={"approval-priority "+item.priority.toLowerCase()}>{item.priority}</span></td><td><span className={"team-status "+(item.status==="Approved"?"active":item.status==="Rejected"?"suspended":"invited")}>{item.status}</span></td><td><button className="button button-secondary compact" onClick={()=>setSelected(item.id)}>Review</button></td></tr>)}{visible.length===0&&<tr><td colSpan={9}><div className="department-empty">No requests match these filters.</div></td></tr>}</tbody></table></div>
   <div className="department-foot"><span>Showing {visible.length} of {items.length} requests</span><span>Illustrative queue · Local preview only</span></div>
  </section>
  {chosen&&<div className="module-modal-backdrop" onClick={()=>setSelected(null)}><section className="module-modal approval-detail-modal" role="dialog" aria-modal="true" aria-labelledby="approval-detail-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" onClick={()=>setSelected(null)} aria-label="Close review"><X size={17}/></button><p className="eyebrow">REVIEW REQUEST · {chosen.id}</p><h2 id="approval-detail-title">{chosen.title}</h2><WorkflowReturnLink/><p className="page-subtitle">{chosen.requester} · {chosen.department} · {chosen.type}</p><div className="module-detail-grid"><div><small>Requested amount</small><strong>{formatExpenseMoney(chosen.amount)}</strong></div><div><small>Submitted</small><strong>{new Date(chosen.date+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}</strong></div><div><small>Assigned reviewer</small><strong>{chosen.owner}</strong></div><div><small>Current status</small><strong>{chosen.status}</strong></div></div><p className="approval-description">{chosen.description}</p>{reviewNotes[chosen.id]&&<p className="approval-description"><strong>Previous reviewer note:</strong> {reviewNotes[chosen.id]}</p>}<div className="approval-checks"><h3>Review checklist</h3>{chosen.checks.map(check=><p key={check}><span className="check-dot"/> {check}</p>)}{chosen.flags.map(flag=><p className="flag" key={flag}><span/> {flag}</p>)}</div><label className="approval-comment-label">Reviewer note (optional)<textarea value={comment} onChange={e=>setComment(e.target.value)} placeholder="Add the reason for your decision..."/></label>{chosen.status==="Pending"?<div className="module-form-actions"><button className="button button-secondary" onClick={()=>setSelected(null)}>Close</button><button className="button button-secondary" onClick={()=>decide(chosen.id,"Rejected")}>Reject request</button><button className="button button-primary" onClick={()=>decide(chosen.id,"Approved")}><Check size={15}/>Approve request</button></div>:<div className="module-form-actions"><button className="button button-secondary" onClick={()=>setSelected(null)}>Close review</button></div>}<div className="module-form-actions"><Link className="button button-secondary" href={buildWorkflowHref("Expenses",{expenseId:({"APR-0084":"EXP-2048","APR-0083":"EXP-2047","APR-0082":"EXP-2046","APR-0081":"EXP-2045","APR-0080":"EXP-2044","APR-0078":"EXP-2043"} as Record<string,string>)[chosen.id]||"EXP-2048"},currentWorkflowPath())}>Return to expense</Link></div><p className="module-demo-note">Preview environment: decisions are held in this browser session only. Approval routing, authorization, audit records, notifications, and payment execution require connected services.</p></section></div>}
 </div>;
}


const initialManagedExpenses = [
 {id:"EXP-2048",person:"Olivia Rhye",initials:"OR",department:"Product",category:"Software",merchant:"Figma, Inc.",date:"2026-12-18",amount:2450,description:"Annual design collaboration subscription",status:"Pending",receipt:"Attached"},
 {id:"EXP-2047",person:"Phoenix Baker",initials:"PB",department:"Engineering",category:"Equipment",merchant:"Apple Store",date:"2026-12-18",amount:1280,description:"Development workstation accessories",status:"Approved",receipt:"Attached"},
 {id:"EXP-2046",person:"Lana Steiner",initials:"LS",department:"Marketing",category:"Travel",merchant:"Delta Air Lines",date:"2026-12-17",amount:860,description:"Client campaign planning travel",status:"Approved",receipt:"Attached"},
 {id:"EXP-2045",person:"Demi Wilkinson",initials:"DW",department:"Operations",category:"Office",merchant:"WeWork",date:"2026-12-16",amount:425,description:"Regional team meeting room",status:"In review",receipt:"Missing"},
 {id:"EXP-2044",person:"Marcus Chen",initials:"MC",department:"Engineering",category:"Software",merchant:"Cloudflare",date:"2026-12-15",amount:3280,description:"Infrastructure service renewal",status:"Flagged",receipt:"Attached"},
 {id:"EXP-2043",person:"Olivia Rhye",initials:"OR",department:"Product",category:"Travel",merchant:"United Airlines",date:"2026-12-14",amount:1940,description:"Product leadership offsite",status:"Pending",receipt:"Missing"}
];
function ExpenseManagementPage(){
 const router=useRouter();
 const [items,setItems]=useState(initialManagedExpenses);
 const [query,setQuery]=useState("");
 const [department,setDepartment]=useState("All departments");
 const [status,setStatus]=useState("All statuses");
 const [category,setCategory]=useState("All categories");
 const [selected,setSelected]=useState<string|null>(null);
 const [showSubmit,setShowSubmit]=useState(false);
 const [person,setPerson]=useState("Sayantan Banerjee");
 const [newDepartment,setNewDepartment]=useState("Engineering");
 const [merchant,setMerchant]=useState("");
 const [amount,setAmount]=useState("");
 const [newCategory,setNewCategory]=useState("Software");
 const [date,setDate]=useState(()=>new Date().toISOString().slice(0,10));
 const [description,setDescription]=useState("");
 const [receiptName,setReceiptName]=useState("");
 const [notice,setNotice]=useState("");
 const reviewTriggerRef=useRef<HTMLButtonElement|null>(null);
 const submitTriggerRef=useRef<HTMLButtonElement|null>(null);
 const formatExpenseMoney=(value:number)=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:2,maximumFractionDigits:2}).format(value);
 const closeSubmit=()=>{setShowSubmit(false);submitTriggerRef.current?.focus();};
 const hasFilters=Boolean(query.trim())||department!=="All departments"||status!=="All statuses"||category!=="All categories";
 const policyFlags=(item:typeof initialManagedExpenses[number])=>{
  const flags:string[]=[];
  if(item.amount>2500)flags.push("Amount exceeds the illustrative $2,500 review threshold");
  if(item.receipt==="Missing")flags.push("Receipt is missing");
  if(item.receipt==="Not uploaded")flags.push("Receipt was selected locally but has not been uploaded");
  if(items.some(other=>other.id!==item.id&&other.person===item.person&&other.merchant===item.merchant&&other.amount===item.amount))flags.push("Possible duplicate merchant and amount");
  return flags;
 };
 const visible=items.filter(x=>(x.id+" "+x.person+" "+x.merchant+" "+x.description+" "+x.department+" "+x.category+" "+x.status).toLowerCase().includes(query.trim().toLowerCase())&&(department==="All departments"||x.department===department)&&(status==="All statuses"||x.status===status)&&(category==="All categories"||x.category===category));
 const total=items.reduce((s,x)=>s+x.amount,0);
 const pending=items.filter(x=>x.status==="Pending"||x.status==="In review").length;
 const approved=items.filter(x=>x.status==="Approved").length;
 const flagged=items.filter(item=>policyFlags(item).length>0).length;
 const clearFilters=()=>{setQuery("");setDepartment("All departments");setStatus("All statuses");setCategory("All categories");};
 const exportExpenses=()=>{
  const headers=["Expense ID","Merchant","Employee","Department","Category","Date","Amount USD","Receipt state","Status","Description"];
  const rows=visible.map(x=>[x.id,x.merchant,x.person,x.department,x.category,x.date,x.amount,x.receipt,x.status,x.description]);
  const csv=[headers,...rows].map(row=>row.map(value=>'"'+String(value??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
  const url=URL.createObjectURL(new Blob(["\uFEFF",csv],{type:"text/csv;charset=utf-8;"}));
  const anchor=document.createElement("a");anchor.href=url;anchor.download="wolverine-illustrative-expenses.csv";document.body.appendChild(anchor);anchor.click();anchor.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
 };
 const createExpense=(event:React.FormEvent<HTMLFormElement>)=>{
  event.preventDefault();
  const value=Number(amount);const cents=Math.round(value*100);
  if(!merchant.trim()||!description.trim()||!Number.isFinite(value)||value<=0||!Number.isSafeInteger(cents)||Math.abs(value*100-cents)>1e-7||value>100000000){
   setNotice("Enter a merchant, business purpose, and a valid amount with no more than two decimal places (maximum $100,000,000).");return;
  }
  const nextNumber=Math.max(2048,...items.map(item=>Number(item.id.replace("EXP-",""))||0))+1;
  const employee=person.trim()||"Workspace member";
  const next={id:"EXP-"+nextNumber,person:employee,initials:employee.split(/\s+/).map(v=>v[0]).join("").slice(0,2).toUpperCase(),department:newDepartment,category:newCategory,merchant:merchant.trim(),date,amount:value,description:description.trim(),status:"Pending",receipt:receiptName?"Not uploaded":"Missing"};
  setItems(current=>[next,...current]);setShowSubmit(false);submitTriggerRef.current?.focus();setMerchant("");setAmount("");setDescription("");setReceiptName("");
  setNotice("Expense added to this browser preview queue. The selected receipt was not uploaded; no payment, email, or backend record was created.");
 };
 useEffect(()=>{
  if(!showSubmit&&selected===null)return;
  const onKeyDown=(event:KeyboardEvent)=>{if(event.key==="Escape"){if(showSubmit){setShowSubmit(false);submitTriggerRef.current?.focus();}if(selected!==null){setSelected(null);if(new URLSearchParams(window.location.search).has("expenseId"))router.replace(getPathForPage("Expenses"),{scroll:false});reviewTriggerRef.current?.focus();}}};
  window.addEventListener("keydown",onKeyDown);
  return()=>window.removeEventListener("keydown",onKeyDown);
 },[showSubmit,selected,router]);
 useEffect(()=>{try{const saved=JSON.parse(sessionStorage.getItem("wolverine-preview-expense-status")||"{}") as Record<string,string>;if(Object.keys(saved).length)setItems(current=>current.map(item=>saved[item.id]?{...item,status:saved[item.id]}:item));}catch{}const p=new URLSearchParams(window.location.search);const id=p.get("expenseId");const dept=p.get("department");if(id&&initialManagedExpenses.some(x=>x.id===id))setSelected(id);if(dept)setDepartment(dept);},[]);
 const closeDetail=()=>{setSelected(null);if(new URLSearchParams(window.location.search).has("expenseId"))router.replace(getPathForPage("Expenses"),{scroll:false});reviewTriggerRef.current?.focus();};
 const chosen=items.find(x=>x.id===selected);
 const changeStatus=(id:string,next:string)=>{setItems(current=>current.map(x=>x.id===id?{...x,status:next}:x));try{const current=JSON.parse(sessionStorage.getItem("wolverine-preview-expense-status")||"{}") as Record<string,string>;sessionStorage.setItem("wolverine-preview-expense-status",JSON.stringify({...current,[id]:next}));}catch{}closeDetail();setNotice("Status changed in this local preview only (this browser session). No real approval, payment, or reimbursement was executed.");};
 return <div className="module-page expense-management-page">{!chosen&&<WorkflowReturnLink/>}
  <div className="page-heading"><div><p className="eyebrow">WORKSPACE · SPEND CONTROL</p><h1>Expense Management</h1><p className="page-subtitle">Review employee claims, supporting receipts, and policy exceptions across departments.</p></div><div className="heading-actions"><button className="button button-secondary" type="button" onClick={exportExpenses}><Download size={15}/>Export CSV</button><button className="button button-primary" type="button" onClick={event=>{setNotice("");submitTriggerRef.current=event.currentTarget;setShowSubmit(true);}}><Plus size={16}/>Submit expense</button></div></div>
  {notice&&<div className="team-notice" role="status" aria-live="polite"><span>{notice}</span><button type="button" onClick={()=>setNotice("")} aria-label="Dismiss notice"><X size={14}/></button></div>}
  <section className="module-metrics expense-metrics" aria-label="Expense summary">
   <div className="module-stat"><span>Submitted amount</span><strong>{formatMoney(total)}</strong><small>{items.length} claims in register</small></div>
   <div className="module-stat"><span>Awaiting review</span><strong>{pending}</strong><small>Pending or in-review claims</small></div>
   <div className="module-stat"><span>Approved claims</span><strong>{approved}</strong><small>Illustrative status only</small></div>
   <div className="module-stat"><span>Policy attention</span><strong>{flagged}</strong><small>Claims with one or more review signals</small></div>
  </section>
  <section className="panel expense-policy-panel"><div className="panel-header"><div><h2>Policy review signals</h2><p>Illustrative checks applied to the sample expense register</p></div><span className="budget-health-legend"><i/> Review required</span></div><div className="expense-policy-grid"><div><strong>$2,500</strong><span>High-value review threshold</span></div><div><strong>Receipt required</strong><span>Missing or locally selected receipts are not treated as uploaded</span></div><div><strong>Duplicate check</strong><span>Same employee, merchant, and amount</span></div></div></section>
  <section className="panel expense-register-panel"><div className="panel-header expense-register-header"><div><h2>Expense register</h2><p>Claims, employee ownership, receipts, and review status</p></div><div className="expense-filters"><label className="department-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search expenses..." aria-label="Search expenses"/></label><select value={department} onChange={e=>setDepartment(e.target.value)} aria-label="Filter department"><option>All departments</option><option>Engineering</option><option>Product</option><option>Marketing</option><option>Operations</option><option>Sales & Growth</option></select><select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Filter status"><option>All statuses</option><option>Pending</option><option>In review</option><option>Approved</option><option>Flagged</option><option>Rejected</option></select><select value={category} onChange={e=>setCategory(e.target.value)} aria-label="Filter category"><option>All categories</option><option>Software</option><option>Equipment</option><option>Travel</option><option>Office</option><option>Meals</option><option>Other</option></select>{hasFilters&&<button type="button" className="text-link expense-clear-filters" onClick={clearFilters}>Clear filters</button>}</div></div>
   <div className="team-table-wrap"><table className="team-table expense-table"><thead><tr><th>EXPENSE / MERCHANT</th><th>EMPLOYEE</th><th>DEPARTMENT</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th><th>RECEIPT</th><th>STATUS</th><th>REVIEW</th></tr></thead><tbody>{visible.map(item=>{const flags=policyFlags(item);return <tr key={item.id}><td><div className="budget-name-cell"><strong>{item.id}</strong><small>{item.merchant}{flags.length?" · "+flags.length+" review signal(s)":""}</small></div></td><td><div className="team-person"><span className="team-avatar">{item.initials}</span><span><strong>{item.person}</strong><small>{item.description}</small></span></div></td><td>{item.department}</td><td>{item.category}</td><td>{new Date(item.date+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}</td><td>{formatMoney(item.amount)}</td><td><span className={"receipt-state "+(item.receipt==="Attached"?"present":"missing")}>{item.receipt}</span></td><td><span className={"team-status "+(item.status==="Approved"?"active":item.status==="Flagged"||item.status==="Rejected"?"suspended":"invited")}>{item.status}</span></td><td><button type="button" className="button button-secondary compact" aria-label={"Review "+item.id} onClick={event=>{reviewTriggerRef.current=event.currentTarget;setSelected(item.id);}}>Review</button></td></tr>})}{visible.length===0&&<tr><td colSpan={9}><div className="department-empty" role="status">No expenses match these filters. {hasFilters&&<button type="button" className="text-link" onClick={clearFilters}>Clear filters</button>}</div></td></tr>}</tbody></table></div>
   <div className="department-foot"><span>Showing {visible.length} of {items.length} expenses</span><span>Illustrative claims · Local preview only</span></div>
  </section>
  {showSubmit&&<div className="module-modal-backdrop" onClick={closeSubmit}><section className="module-modal expense-submit-modal" role="dialog" aria-modal="true" aria-labelledby="expense-submit-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" onClick={closeSubmit} aria-label="Close form"><X size={17}/></button><p className="eyebrow">EMPLOYEE REIMBURSEMENT</p><h2 id="expense-submit-title">Submit an expense</h2><p className="page-subtitle">Provide claim details and supporting documentation.</p><form className="department-form" onSubmit={createExpense}><label>Employee<input autoFocus value={person} onChange={e=>setPerson(e.target.value)} maxLength={80} required/></label><label>Department<select value={newDepartment} onChange={e=>setNewDepartment(e.target.value)}><option>Engineering</option><option>Product</option><option>Marketing</option><option>Operations</option><option>Sales & Growth</option></select></label><label>Merchant<input value={merchant} onChange={e=>setMerchant(e.target.value)} placeholder="e.g. AWS, hotel, airline" maxLength={100} required/></label><label>Amount (USD)<input type="number" min="0.01" max="100000000" step="0.01" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="e.g. 249.50" required/></label><label>Category<select value={newCategory} onChange={e=>setNewCategory(e.target.value)}><option>Software</option><option>Equipment</option><option>Travel</option><option>Office</option><option>Meals</option><option>Other</option></select></label><label>Expense date<input type="date" value={date} max={new Date().toISOString().slice(0,10)} onChange={e=>setDate(e.target.value)} required/></label><label>Description<textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Business purpose and expense details" maxLength={500} required/></label><label>Receipt selection (not uploaded)<input type="file" accept="image/*,.pdf" onChange={e=>setReceiptName(e.target.files?.[0]?.name||"")}/></label>{receiptName&&<p className="receipt-file-name">Selected locally: {receiptName} · this preview does not upload or store the file.</p>}<div className="module-form-actions"><button type="button" className="button button-secondary" onClick={closeSubmit}>Cancel</button><button type="submit" className="button button-primary"><Check size={15}/>Add claim to preview</button></div></form><p className="module-demo-note">Preview only: claim data stays in page memory. Receipt selection is not uploaded, and no reimbursement or notification is triggered.</p></section></div>}
  {chosen&&<div className="module-modal-backdrop" onClick={closeDetail}><section className="module-modal expense-detail-modal" role="dialog" aria-modal="true" aria-labelledby="expense-detail-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" autoFocus onClick={closeDetail} aria-label="Close review"><X size={17}/></button><p className="eyebrow">EXPENSE REVIEW · {chosen.id}</p><h2 id="expense-detail-title">{chosen.merchant}</h2><WorkflowReturnLink/><p className="page-subtitle">{chosen.person} · {chosen.department} · {chosen.category}</p><div className="module-detail-grid"><div><small>Claim amount</small><strong>{formatMoney(chosen.amount)}</strong></div><div><small>Receipt</small><strong>{chosen.receipt}</strong></div><div><small>Submitted</small><strong>{new Date(chosen.date+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric"})}</strong></div><div><small>Current status</small><strong>{chosen.status}</strong></div></div><p className="expense-description">{chosen.description}</p><div className="expense-flags"><h3>Policy review</h3>{policyFlags(chosen).length?policyFlags(chosen).map(flag=><p key={flag}><span/> {flag}</p>):<p className="no-flags">No illustrative policy flags detected.</p>}</div><div className="module-form-actions"><Link className="button button-secondary" href={buildWorkflowHref("Approvals",{approvalId:({"EXP-2048":"APR-0084","EXP-2047":"APR-0083","EXP-2046":"APR-0082","EXP-2045":"APR-0081","EXP-2044":"APR-0080","EXP-2043":"APR-0078"} as Record<string,string>)[chosen.id]||"APR-0084",expenseId:chosen.id},currentWorkflowPath())}>Open approval review</Link><button type="button" className="button button-secondary" onClick={closeDetail}>Close</button><button type="button" className="button button-secondary" onClick={()=>changeStatus(chosen.id,"Rejected")} disabled={chosen.status==="Rejected"}>Mark rejected</button><button type="button" className="button button-primary" onClick={()=>changeStatus(chosen.id,"Approved")} disabled={chosen.status==="Approved"}>Mark approved</button></div><p className="module-demo-note">These review actions update only this local preview. Real policy enforcement, authorization, audit history, and reimbursement are not connected.</p></section></div>}
 </div>;
}


const initialProjects = [
 {id:"PRJ-2601",name:"Cloud Infrastructure Modernization",code:"CLOUD-26",department:"Engineering",owner:"Marcus Chen",budget:320000,committed:184000,actual:146800,forecast:298000,stage:"In progress",priority:"High",endDate:"Sep 30, 2026"},
 {id:"PRJ-2602",name:"Customer Data Platform",code:"CDP-26",department:"Engineering",owner:"Olivia Rhye",budget:240000,committed:162000,actual:112400,forecast:252000,stage:"At risk",priority:"High",endDate:"Oct 15, 2026"},
 {id:"PRJ-2603",name:"Enterprise Brand Refresh",code:"BRAND-26",department:"Marketing",owner:"Lana Steiner",budget:145000,committed:92000,actual:68400,forecast:131000,stage:"In progress",priority:"Medium",endDate:"Aug 20, 2026"},
 {id:"PRJ-2604",name:"Regional Sales Expansion",code:"GROW-26",department:"Sales & Growth",owner:"Phoenix Baker",budget:180000,committed:74000,actual:52600,forecast:158000,stage:"Planning",priority:"Medium",endDate:"Dec 15, 2026"},
 {id:"PRJ-2605",name:"Workplace Experience Upgrade",code:"WORK-26",department:"Operations",owner:"Demi Wilkinson",budget:96000,committed:58000,actual:39400,forecast:89000,stage:"In progress",priority:"Low",endDate:"Nov 01, 2026"},
 {id:"PRJ-2606",name:"Product Analytics Suite",code:"ANALYTICS-26",department:"Product",owner:"Olivia Rhye",budget:125000,committed:31000,actual:22400,forecast:118000,stage:"Planning",priority:"Low",endDate:"Dec 01, 2026"}
];
function ProjectBudgetsPage(){
 const [projects,setProjects]=useState(initialProjects);
 const [query,setQuery]=useState("");
 const [department,setDepartment]=useState("All departments");
 const [stage,setStage]=useState("All stages");
 const [selected,setSelected]=useState<string|null>(null);
 const [showCreate,setShowCreate]=useState(false);
 const [name,setName]=useState("");
 const [code,setCode]=useState("");
 const [owner,setOwner]=useState("");
 const [budget,setBudget]=useState("");
 const [newDepartment,setNewDepartment]=useState("Engineering");
 const [endDate,setEndDate]=useState("2027-06-30");
 const [notice,setNotice]=useState("");
 const visible=projects.filter(p=>(p.name+" "+p.code+" "+p.owner).toLowerCase().includes(query.toLowerCase())&&(department==="All departments"||p.department===department)&&(stage==="All stages"||p.stage===stage));
 const totalBudget=projects.reduce((s,p)=>s+p.budget,0);
 const totalActual=projects.reduce((s,p)=>s+p.actual,0);
 const totalCommitted=projects.reduce((s,p)=>s+p.committed,0);
 const totalForecast=projects.reduce((s,p)=>s+p.forecast,0);
 const createProject=(event:React.FormEvent<HTMLFormElement>)=>{
  event.preventDefault();const amount=Number(budget);
  if(!name.trim()||!code.trim()||!owner.trim()||!Number.isFinite(amount)||amount<=0)return;
  setProjects(current=>[{id:"PRJ-"+Date.now(),name:name.trim(),code:code.trim().toUpperCase(),department:newDepartment,owner:owner.trim(),budget:amount,committed:0,actual:0,forecast:amount,stage:"Planning",priority:"Medium",endDate:new Date(endDate+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"2-digit",year:"numeric"})},...current]);
  setName("");setCode("");setOwner("");setBudget("");setShowCreate(false);setNotice("Project budget added to this local preview only. No project record was saved.");
 };
 const chosen=projects.find(p=>p.id===selected);
 useEffect(()=>{const p=new URLSearchParams(window.location.search);const dept=p.get("department");const id=p.get("projectId");if(dept)setDepartment(dept);if(id&&projects.some(x=>x.id===id))setSelected(id);},[]);
 return <div className="module-page project-budgets-page">{!chosen&&<WorkflowReturnLink/>}
  <div className="page-heading"><div><p className="eyebrow">PROJECT FINANCIAL CONTROL</p><h1>Project Budgets</h1><p className="page-subtitle">Track project allocations, committed costs, actual spend, and forecast exposure.</p></div><div className="heading-actions"><button className="button button-primary" onClick={()=>setShowCreate(true)}><Plus size={16}/>New project budget</button></div></div>
  {notice&&<div className="team-notice"><span>{notice}</span><button onClick={()=>setNotice("")} aria-label="Dismiss notice"><X size={14}/></button></div>}
  <section className="module-metrics project-budget-metrics">
   <div className="module-stat"><span>Portfolio allocation</span><strong>{formatMoney(totalBudget)}</strong><small>{projects.length} sample projects</small></div>
   <div className="module-stat"><span>Actual spend</span><strong>{formatMoney(totalActual)}</strong><small>{Math.round(totalActual/totalBudget*100)}% of project budgets</small></div>
   <div className="module-stat"><span>Committed costs</span><strong>{formatMoney(totalCommitted)}</strong><small>Purchase orders and commitments</small></div>
   <div className="module-stat"><span>Forecast at completion</span><strong>{formatMoney(totalForecast)}</strong><small>{formatMoney(totalForecast-totalBudget)} vs. allocation</small></div>
  </section>
  <section className="panel project-budget-summary"><div className="panel-header"><div><h2>Portfolio exposure</h2><p>Budget compared with actuals and forecast costs</p></div><span className="budget-health-legend"><i/> Actual spend <i className="remaining-dot"/> Forecast remainder</span></div>
   <div className="project-exposure-list">{projects.slice(0,5).map(project=>{const pct=Math.min(100,project.budget?project.actual/project.budget*100:0);const forecastPct=Math.min(100,project.budget?project.forecast/project.budget*100:0);return <div className="project-exposure-row" key={project.id}><div className="project-exposure-label"><strong>{project.name}</strong><small>{project.code}</small></div><div className="project-exposure-track"><i style={{width:pct+"%"}}/><b style={{left:forecastPct+"%"}}/></div><div className="project-exposure-value"><strong>{Math.round(project.forecast/project.budget*100)}%</strong><small>{formatMoney(project.forecast)} forecast</small></div></div>})}</div>
  </section>
  <section className="panel project-register-panel"><div className="panel-header project-register-header"><div><h2>Project register</h2><p>Project owners, cost position, and delivery status</p></div><div className="project-filters"><label className="department-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects..." aria-label="Search projects"/></label><select value={department} onChange={e=>setDepartment(e.target.value)} aria-label="Filter department"><option>All departments</option><option>Engineering</option><option>Product</option><option>Marketing</option><option>Operations</option><option>Sales & Growth</option></select><select value={stage} onChange={e=>setStage(e.target.value)} aria-label="Filter project stage"><option>All stages</option><option>Planning</option><option>In progress</option><option>At risk</option></select></div></div>
   <div className="team-table-wrap"><table className="team-table project-budget-table"><thead><tr><th>PROJECT</th><th>DEPARTMENT / OWNER</th><th>ALLOCATION</th><th>COMMITTED</th><th>ACTUAL</th><th>FORECAST</th><th>STATUS</th><th></th></tr></thead><tbody>{visible.map(project=><tr key={project.id}><td><div className="budget-name-cell"><strong>{project.name}</strong><small>{project.code} · {project.id}</small></div></td><td><div className="project-owner-cell"><strong>{project.department}</strong><small>{project.owner}</small></div></td><td>{formatMoney(project.budget)}</td><td>{formatMoney(project.committed)}</td><td>{formatMoney(project.actual)}</td><td className={project.forecast>project.budget?"project-overrun":""}>{formatMoney(project.forecast)}</td><td><span className={"team-status "+(project.stage==="At risk"?"invited":"active")}>{project.stage}</span></td><td><button className="button button-secondary compact" onClick={()=>setSelected(project.id)}>Details</button></td></tr>)}{visible.length===0&&<tr><td colSpan={8}><div className="department-empty">No projects match these filters.</div></td></tr>}</tbody></table></div>
   <div className="department-foot"><span>Showing {visible.length} of {projects.length} projects</span><span>Illustrative project costs · Local preview only</span></div>
  </section>
  {showCreate&&<div className="module-modal-backdrop" onClick={()=>setShowCreate(false)}><section className="module-modal" role="dialog" aria-modal="true" aria-labelledby="project-create-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" onClick={()=>setShowCreate(false)} aria-label="Close form"><X size={17}/></button><p className="eyebrow">PROJECT FINANCIAL SETUP</p><h2 id="project-create-title">Create project budget</h2><p className="page-subtitle">Set an initial financial envelope and accountable owner.</p><form className="department-form" onSubmit={createProject}><label>Project name<input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Customer portal redesign" required/></label><label>Project code<input value={code} onChange={e=>setCode(e.target.value)} placeholder="e.g. PORTAL-27" required/></label><label>Department<select value={newDepartment} onChange={e=>setNewDepartment(e.target.value)}><option>Engineering</option><option>Product</option><option>Marketing</option><option>Operations</option><option>Sales & Growth</option></select></label><label>Project owner<input value={owner} onChange={e=>setOwner(e.target.value)} placeholder="Accountable project owner" required/></label><label>Approved budget (USD)<input type="number" min="1" step="1" value={budget} onChange={e=>setBudget(e.target.value)} placeholder="e.g. 150000" required/></label><label>Target completion<input type="date" value={endDate} onChange={e=>setEndDate(e.target.value)} required/></label><div className="module-form-actions"><button type="button" className="button button-secondary" onClick={()=>setShowCreate(false)}>Cancel</button><button type="submit" className="button button-primary"><Plus size={15}/>Create project</button></div></form><p className="module-demo-note">Preview only: no project, purchase order, or accounting budget is created in a backend.</p></section></div>}
  {chosen&&<div className="module-modal-backdrop" onClick={()=>setSelected(null)}><section className="module-modal project-detail-modal" role="dialog" aria-modal="true" aria-labelledby="project-detail-title" onClick={e=>e.stopPropagation()}><button type="button" className="module-modal-close" onClick={()=>setSelected(null)} aria-label="Close details"><X size={17}/></button><p className="eyebrow">PROJECT COST CONTROL · {chosen.id}</p><h2 id="project-detail-title">{chosen.name}</h2><WorkflowReturnLink/><div className="module-detail-grid"><div><small>Approved allocation</small><strong>{formatMoney(chosen.budget)}</strong></div><div><small>Committed</small><strong>{formatMoney(chosen.committed)}</strong></div><div><small>Actual spend</small><strong>{formatMoney(chosen.actual)}</strong></div><div><small>Forecast at completion</small><strong className={chosen.forecast>chosen.budget?"project-overrun":""}>{formatMoney(chosen.forecast)}</strong></div><div><small>Uncommitted balance</small><strong className={chosen.budget-chosen.actual-chosen.committed<0?"project-overrun":""}>{formatMoney(chosen.budget-chosen.actual-chosen.committed)}</strong></div><div><small>Forecast variance</small><strong className={chosen.forecast>chosen.budget?"project-overrun":""}>{formatMoney(chosen.budget-chosen.forecast)}</strong></div></div><p className="page-subtitle">Owner: {chosen.owner} · {chosen.department} · Target: {chosen.endDate}</p><div className="module-form-actions"><Link className="button button-secondary" href={buildWorkflowHref("Departments",{department:chosen.department},currentWorkflowPath())}>Open department</Link><Link className="button button-secondary" href={buildWorkflowHref("Expenses",{department:chosen.department},currentWorkflowPath())}>Department expenses</Link></div><p className="module-demo-note">Forecast and cost figures are illustrative. Navigation preserves department context; live project accounting is not connected.</p></section></div>}
 </div>;
}


const reportRows = [
 {month:"Jan",department:"Engineering",budget:68000,actual:55200,category:"People & payroll"},
 {month:"Jan",department:"Product",budget:42000,actual:33800,category:"Software"},
 {month:"Feb",department:"Engineering",budget:68000,actual:58400,category:"People & payroll"},
 {month:"Feb",department:"Marketing",budget:35000,actual:29100,category:"Campaigns"},
 {month:"Mar",department:"Engineering",budget:70000,actual:61200,category:"People & payroll"},
 {month:"Mar",department:"Operations",budget:31000,actual:24700,category:"Facilities"},
 {month:"Apr",department:"Product",budget:45000,actual:39100,category:"Software"},
 {month:"Apr",department:"Marketing",budget:36000,actual:32700,category:"Campaigns"},
 {month:"May",department:"Engineering",budget:72000,actual:68900,category:"People & payroll"},
 {month:"May",department:"Sales & Growth",budget:28000,actual:21600,category:"Travel"},
 {month:"Jun",department:"Product",budget:46000,actual:41200,category:"Software"},
 {month:"Jun",department:"Operations",budget:32000,actual:28300,category:"Facilities"}
];
const reportMonths = ["Jan","Feb","Mar","Apr","May","Jun"];

function ReportsAnalyticsPage() {
 const [department,setDepartment]=useState("All departments");
 useEffect(()=>{const value=new URLSearchParams(window.location.search).get("department");if(value)setDepartment(value);},[]);
 const [period,setPeriod]=useState("First half");
 const filtered=reportRows.filter(row=>(department==="All departments"||row.department===department)&&(period==="First quarter"?["Jan","Feb","Mar"].includes(row.month):period==="Second quarter"?["Apr","May","Jun"].includes(row.month):true));
 const totalBudget=filtered.reduce((sum,row)=>sum+row.budget,0);
 const totalActual=filtered.reduce((sum,row)=>sum+row.actual,0);
 const variance=totalBudget-totalActual;
 const utilization=totalBudget?Math.round(totalActual/totalBudget*100):0;
 const monthly=reportMonths.filter(month=>period==="First quarter"?["Jan","Feb","Mar"].includes(month):period==="Second quarter"?["Apr","May","Jun"].includes(month):true).map(month=>{const rows=filtered.filter(row=>row.month===month);return {month,budget:rows.reduce((s,r)=>s+r.budget,0),actual:rows.reduce((s,r)=>s+r.actual,0)};});
 const categories=[...new Set(filtered.map(row=>row.category))].map(name=>({name,value:filtered.filter(row=>row.category===name).reduce((s,r)=>s+r.actual,0)})).sort((a,b)=>b.value-a.value);
 const departments=[...new Set(reportRows.map(row=>row.department))];
 const exportCsv=()=>{
  const lines=[["Month","Department","Budget USD","Actual USD","Category"],...filtered.map(row=>[row.month,row.department,row.budget,row.actual,row.category])];
  const csv=lines.map(line=>line.map(value=>'"'+String(value).replace(/"/g,'""')+'"').join(",")).join("\r\n");
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
  const url=URL.createObjectURL(blob);const anchor=document.createElement("a");anchor.href=url;anchor.download="wolverine-finance-report.csv";anchor.click();URL.revokeObjectURL(url);
 };
 const maxMonthly=Math.max(1,...monthly.flatMap(row=>[row.budget,row.actual]));
 const maxCategory=Math.max(1,...categories.map(row=>row.value));
 return <div className="reports-page"><WorkflowReturnLink/>
  <div className="page-heading"><div><p className="eyebrow">FINANCIAL INTELLIGENCE</p><h1>Reports &amp; Analytics</h1><p className="page-subtitle">Understand spend, budget performance, and financial trends across your organization.</p></div><div className="heading-actions"><button className="button button-primary" onClick={exportCsv}><Download size={16}/>Export CSV</button></div></div>
  <div className="reports-preview-note"><span/> Sample reporting dataset · USD · Illustrative figures only</div>
  <section className="reports-toolbar"><div><label>Reporting period<select value={period} onChange={e=>setPeriod(e.target.value)}><option>First half</option><option>First quarter</option><option>Second quarter</option></select></label><label>Department<select value={department} onChange={e=>setDepartment(e.target.value)}><option>All departments</option>{departments.map(name=><option key={name}>{name}</option>)}</select></label></div><div className="reports-data-caption">Jan – Jun 2026 · Preview dataset</div></section>
  <section className="reports-kpis"><article><span>Budget in scope</span><strong>{formatMoney(totalBudget)}</strong><small>Approved allocation in selected view</small></article><article><span>Actual spend</span><strong>{formatMoney(totalActual)}</strong><small>Recorded spend in selected view</small></article><article><span>Unspent allocation</span><strong>{formatMoney(variance)}</strong><small>{variance>=0?"Remaining against budget":"Over budget"}</small></article><article><span>Budget utilization</span><strong>{utilization}%</strong><small>Actual spend / budget in scope</small></article></section>
  <section className="reports-main-grid">
   <article className="panel reports-chart-panel"><div className="panel-header"><div><h2>Budget vs. actual spend</h2><p>Monthly financial performance · USD</p></div><div className="reports-legend"><span><i/>Actual</span><span><i/>Budget</span></div></div><div className="reports-bars">{monthly.map(row=><div className="reports-month" key={row.month}><div className="reports-bar-pair"><div className="reports-bar actual" style={{height:Math.max(3,row.actual/maxMonthly*100)+"%"}} title={"Actual "+formatMoney(row.actual)}/><div className="reports-bar budget" style={{height:Math.max(3,row.budget/maxMonthly*100)+"%"}} title={"Budget "+formatMoney(row.budget)}/></div><span>{row.month}</span></div>)}</div><div className="reports-chart-foot"><span>Actual spend</span><strong>{formatMoney(totalActual)}</strong><span>Budget allocation</span><strong>{formatMoney(totalBudget)}</strong></div></article>
   <article className="panel reports-category-panel"><div className="panel-header"><div><h2>Spend by category</h2><p>Share of actual spend</p></div></div><div className="reports-category-list">{categories.map(row=><div className="reports-category-row" key={row.name}><div><span>{row.name}</span><strong>{formatMoney(row.value)}</strong></div><div className="reports-category-track"><i style={{width:(row.value/maxCategory*100)+"%"}}/></div><small>{totalActual?Math.round(row.value/totalActual*100):0}% of spend</small></div>)}{categories.length===0&&<p className="reports-empty">No category data for this selection.</p>}</div></article>
  </section>
  <section className="panel reports-register"><div className="panel-header"><div><h2>Department performance</h2><p>Budget utilization and variance in the selected reporting view</p></div></div><div className="table-scroll"><table className="reports-table"><thead><tr><th>DEPARTMENT</th><th>BUDGET</th><th>ACTUAL SPEND</th><th>REMAINING</th><th>UTILIZATION</th></tr></thead><tbody>{departments.filter(name=>department==="All departments"||name===department).map(name=>{const rows=filtered.filter(row=>row.department===name);const budget=rows.reduce((s,r)=>s+r.budget,0);const actual=rows.reduce((s,r)=>s+r.actual,0);return <tr key={name}><td>{name}</td><td>{formatMoney(budget)}</td><td>{formatMoney(actual)}</td><td className={budget-actual<0?"reports-negative":""}>{formatMoney(budget-actual)}</td><td><div className="reports-util-cell"><span>{budget?Math.round(actual/budget*100):0}%</span><i><b style={{width:(budget?Math.min(100,actual/budget*100):0)+"%"}}/></i></div><WorkflowContextLink page="Expenses" params={{department:name}}>View expenses</WorkflowContextLink></td></tr>})}</tbody></table></div><p className="reports-footnote">Reports use a fixed illustrative dataset. Connect your accounting, expense, and budget sources before relying on these figures for financial decisions.</p></section>
 </div>;
}


const insightSample = [
 {department:"Engineering",budget:278000,actual:243700,committed:21800,prior:220000,category:"People & payroll"},
 {department:"Product",budget:133000,actual:114100,committed:8400,prior:105000,category:"Software"},
 {department:"Marketing",budget:71000,actual:61800,committed:4200,prior:49300,category:"Campaigns"},
 {department:"Operations",budget:63000,actual:53000,committed:5100,prior:47500,category:"Facilities"},
 {department:"Sales & Growth",budget:28000,actual:21600,committed:1900,prior:19400,category:"Travel"}
];
function FinancialInsightsPage() {
 const [department,setDepartment]=useState("All departments");
 useEffect(()=>{const value=new URLSearchParams(window.location.search).get("department");if(value)setDepartment(value);},[]);
 const [period,setPeriod]=useState("Current quarter");
 const [expanded,setExpanded]=useState("runway");
 const rows=insightSample.filter(row=>department==="All departments"||row.department===department).map(row=>({...row,budget:period==="Previous quarter"?Math.round(row.budget*.92):row.budget,actual:period==="Previous quarter"?row.prior:row.actual}));
 const totalBudget=rows.reduce((s,r)=>s+r.budget,0);
 const totalActual=rows.reduce((s,r)=>s+r.actual,0);
 const totalCommitted=rows.reduce((s,r)=>s+r.committed,0);
 const remaining=totalBudget-totalActual-totalCommitted;
 const utilization=totalBudget?Math.round(totalActual/totalBudget*100):0;
 const overRows=rows.filter(r=>r.actual+r.committed>r.budget);
 const highRows=rows.filter(r=>r.budget>0&&(r.actual+r.committed)/r.budget>=.85);
 const departmentRank=[...rows].sort((a,b)=>(b.actual+b.committed)/b.budget-(a.actual+a.committed)/a.budget);
 const top=departmentRank[0];
 const topPct=top?Math.round((top.actual+top.committed)/top.budget*100):0;
 const variance=totalBudget-totalActual-totalCommitted;
 const insights=[
  {id:"runway",severity:remaining<0?"critical":remaining<totalBudget*.12?"watch":"stable",label:"Budget headroom",title:remaining<0?"Committed spend exceeds available allocation":remaining<totalBudget*.12?"Remaining headroom is getting tight":"Budget headroom remains available",evidence:formatMoney(totalBudget)+" allocated · "+formatMoney(totalActual)+" actual · "+formatMoney(totalCommitted)+" committed",action:"Review open commitments and refresh forecasts before approving additional spend.",detail:"Headroom is calculated as approved budget minus actual spend and recorded commitments. It does not include unrecorded purchase orders or future obligations."},
  {id:"concentration",severity:topPct>=85?"watch":"stable",label:"Department exposure",title:top?top.department+" is closest to its allocation limit":"No department data available",evidence:top?topPct+"% of budget consumed including commitments":"No matching departments",action:"Ask the budget owner to validate remaining planned work and upcoming purchases.",detail:"Department exposure compares actual plus committed spend with the selected department budget. It is a screening signal, not an automatic spending restriction."},
  {id:"overrun",severity:overRows.length?"critical":highRows.length?"watch":"stable",label:"Potential overrun",title:overRows.length?overRows.length+" department(s) exceed their allocation":highRows.length?highRows.length+" department(s) are above 85% utilization":"No immediate allocation breach detected",evidence:overRows.length?overRows.map(r=>r.department).join(", "):highRows.length?highRows.map(r=>r.department).join(", "):"All selected departments are below the watch threshold",action:"Validate forecast assumptions and consider a budget transfer or formal reforecast.",detail:"The watch threshold is 85% of allocation. A breach occurs when actual plus committed spend exceeds budget. Thresholds are illustrative and configurable in a production policy engine."}
 ];
 const severityText=(value: string)=>value==="critical"?"Needs review":value==="watch"?"Monitor":"On track";
 return <div className="insights-page"><WorkflowReturnLink/>
  <section className="insights-controls"><label>Analysis period<select value={period} onChange={e=>setPeriod(e.target.value)}><option>Current quarter</option><option>Previous quarter</option></select></label><label>Department<select value={department} onChange={e=>setDepartment(e.target.value)}><option>All departments</option>{insightSample.map(row=><option key={row.department}>{row.department}</option>)}</select></label><span>Last calculated from preview figures</span></section>
  <section className="insights-summary-grid">
   <article><span>Budget utilization</span><strong>{utilization}%</strong><div className="insights-meter"><i style={{width:Math.min(100,utilization)+"%"}}/></div><small>{formatMoney(totalActual)} actual spend</small></article>
   <article><span>Committed spend</span><strong>{formatMoney(totalCommitted)}</strong><small>Recorded commitments</small></article>
   <article><span>Available headroom</span><strong className={remaining<0?"insights-value-negative":""}>{formatMoney(remaining)}</strong><small>Budget less actual and committed</small></article>
   <article><span>Departments to review</span><strong>{overRows.length+highRows.filter(r=>r.actual+r.committed<=r.budget).length}</strong><small>Above watch threshold or over budget</small></article>
  </section>
  <section className="insights-main-grid">
   <article className="panel insights-signal-panel"><div className="panel-header"><div><h2>Priority signals</h2><p>Calculated from allocation and spend thresholds</p></div><span className="insights-signal-count">{insights.length} signals</span></div>
    <div className="insights-signal-list">{insights.map(item=><div className={"insight-signal "+item.severity} key={item.id}><button className="insight-signal-toggle" onClick={()=>setExpanded(expanded===item.id?"":item.id)} aria-expanded={expanded===item.id}><span className="insight-severity-dot"/><span className="insight-signal-copy"><small>{item.label} · {severityText(item.severity)}</small><strong>{item.title}</strong><em>{item.evidence}</em></span><ChevronDown size={16} className={expanded===item.id?"insight-chevron open":"insight-chevron"}/></button>{expanded===item.id&&<div className="insight-signal-detail"><p>{item.detail}</p><strong>Suggested action</strong><span>{item.action}</span></div>}</div>)}</div>
   </article>
   <article className="panel insights-department-panel"><div className="panel-header"><div><h2>Department exposure</h2><p>Actual plus committed vs. approved budget</p></div></div><div className="insights-dept-list">{departmentRank.map(row=>{const pct=Math.round((row.actual+row.committed)/row.budget*100);return <div className="insights-dept-row" key={row.department}><div><strong>{row.department}</strong><span className={pct>=100?"insights-pct-critical":pct>=85?"insights-pct-watch":""}>{pct}%</span></div><div className="insights-dept-track"><i className={pct>=100?"critical":pct>=85?"watch":""} style={{width:Math.min(100,pct)+"%"}}/></div><small>{formatMoney(row.actual+row.committed)} of {formatMoney(row.budget)}</small><WorkflowContextLink page="Expenses" params={{department:row.department}}>View expenses</WorkflowContextLink></div>})}{departmentRank.length===0&&<p className="insights-empty">No department data for this selection.</p>}</div></article>
  </section>
  <section className="panel insights-action-panel"><div className="panel-header"><div><h2>Recommended review actions</h2><p>Practical next steps for finance and budget owners</p></div></div><div className="insights-actions-list"><div><span>01</span><p><strong>Validate open commitments</strong><small>Confirm purchase orders and recurring obligations are reflected before releasing more budget.</small></p></div><div><span>02</span><p><strong>Review departments above 85%</strong><small>Ask owners for a month-end forecast and expected remaining spend.</small></p></div><div><span>03</span><p><strong>Reconcile actuals before reforecasting</strong><small>Compare expense submissions and accounting records to avoid decisions based on incomplete data.</small></p></div></div><p className="insights-disclaimer">These signals are transparent threshold calculations on sample values. They do not represent machine-learning predictions, connected accounting data, or autonomous financial advice.</p></section>
 </div>;
}



type VendorRecord = {
  id: string;
  name: string;
  category: string;
  owner: string;
  department: string;
  contract: "Active" | "Renewal due" | "Under review" | "Expired";
  renewal: string;
  spend: number;
  risk: "Low" | "Medium" | "High";
  email: string;
};

const initialVendors: VendorRecord[] = [
  { id:"VND-1042", name:"Atlas Cloud Services", category:"Cloud infrastructure", owner:"Marcus Chen", department:"Engineering", contract:"Active", renewal:"2027-06-30", spend:184500, risk:"Low", email:"accounts@atlascloud.example" },
  { id:"VND-1038", name:"Northstar Office Supply", category:"Office & facilities", owner:"Demi Wilkinson", department:"Operations", contract:"Renewal due", renewal:"2027-01-18", spend:42800, risk:"Medium", email:"billing@northstar-supply.example" },
  { id:"VND-1031", name:"Meridian Research Group", category:"Research services", owner:"Olivia Rhye", department:"Product", contract:"Under review", renewal:"2027-03-12", spend:67200, risk:"Medium", email:"finance@meridian-research.example" },
  { id:"VND-1026", name:"Brightline Media", category:"Marketing services", owner:"Lana Steiner", department:"Marketing", contract:"Active", renewal:"2027-09-01", spend:93600, risk:"Low", email:"ap@brightline-media.example" },
  { id:"VND-1019", name:"Vertex Travel Partners", category:"Travel & mobility", owner:"Phoenix Baker", department:"Sales & Growth", contract:"Expired", renewal:"2026-11-30", spend:28900, risk:"High", email:"settlements@vertex-travel.example" },
  { id:"VND-1012", name:"Secureframe Advisory", category:"Security & compliance", owner:"Marcus Chen", department:"Engineering", contract:"Active", renewal:"2027-10-15", spend:51600, risk:"Low", email:"billing@secureframe-advisory.example" }
];

function VendorManagementPage() {
  const [vendors,setVendors]=useState(initialVendors);
  const [query,setQuery]=useState("");
  const [contractFilter,setContractFilter]=useState("All contracts");
  const [riskFilter,setRiskFilter]=useState("All risk levels");
  const [selected,setSelected]=useState<string|null>(null);
  const [showCreate,setShowCreate]=useState(false);
  const [name,setName]=useState("");
  const [category,setCategory]=useState("Software & technology");
  const [owner,setOwner]=useState("");
  const [department,setDepartment]=useState("Operations");
  const [renewal,setRenewal]=useState("");
  const [email,setEmail]=useState("");
  const [notice,setNotice]=useState("");
  const visible=vendors.filter(v=>(v.name+" "+v.id+" "+v.category+" "+v.owner+" "+v.department).toLowerCase().includes(query.toLowerCase())&&(contractFilter==="All contracts"||v.contract===contractFilter)&&(riskFilter==="All risk levels"||v.risk===riskFilter));
  const totalSpend=vendors.reduce((sum,v)=>sum+v.spend,0);
  const renewalCount=vendors.filter(v=>v.contract==="Renewal due"||v.contract==="Expired").length;
  const highRisk=vendors.filter(v=>v.risk==="High").length;
  const chosen=vendors.find(v=>v.id===selected);
  useEffect(()=>{const id=new URLSearchParams(window.location.search).get("vendorId");if(id&&vendors.some(v=>v.id===id))setSelected(id);},[]);
  const addVendor=(event:React.FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    if(!name.trim()||!owner.trim()||!renewal||!email.trim())return;
    const record:VendorRecord={id:"VND-"+(1043+vendors.length),name:name.trim(),category,owner:owner.trim(),department,contract:"Under review",renewal,spend:0,risk:"Medium",email:email.trim()};
    setVendors(current=>[record,...current]);
    setName("");setOwner("");setRenewal("");setEmail("");setShowCreate(false);
    setNotice("Vendor added to this local preview. No supplier record or contract was created in a backend.");
  };
  return <div className="module-page vendor-page">{!chosen&&<WorkflowReturnLink/>}
    <div className="page-heading"><div><p className="eyebrow">ORGANIZATION · PROCUREMENT</p><h1>Vendor Management</h1><p className="page-subtitle">Keep supplier relationships, contract dates, ownership, and spend in one workspace.</p></div><div className="heading-actions"><button className="button button-primary" onClick={()=>setShowCreate(true)}><Plus size={16}/>Add vendor</button></div></div>
    <div className="vendor-preview-note"><span/>Illustrative supplier register · Sample data only</div>
    <section className="vendor-metrics">
      <article><span>Registered vendors</span><strong>{vendors.length}</strong><small>Suppliers in this preview</small></article>
      <article><span>Tracked spend</span><strong>{formatMoney(totalSpend)}</strong><small>Sample spend to date</small></article>
      <article><span>Renewal attention</span><strong>{renewalCount}</strong><small>Due or expired contracts</small></article>
      <article><span>High-risk vendors</span><strong>{highRisk}</strong><small>Requires owner review</small></article>
    </section>
    <section className="panel vendor-register">
      <div className="panel-header vendor-register-header"><div><h2>Supplier directory</h2><p>Contract status, ownership, and spend visibility</p></div><div className="vendor-controls"><label className="department-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search vendors..." aria-label="Search vendors"/></label><select value={contractFilter} onChange={e=>setContractFilter(e.target.value)} aria-label="Filter contract status"><option>All contracts</option><option>Active</option><option>Renewal due</option><option>Under review</option><option>Expired</option></select><select value={riskFilter} onChange={e=>setRiskFilter(e.target.value)} aria-label="Filter vendor risk"><option>All risk levels</option><option>Low</option><option>Medium</option><option>High</option></select></div></div>
      <div className="vendor-table-scroll"><table className="vendor-table"><thead><tr><th>VENDOR</th><th>CATEGORY</th><th>OWNER / DEPARTMENT</th><th>CONTRACT</th><th>RENEWAL DATE</th><th>SPEND TO DATE</th><th>RISK</th><th/></tr></thead><tbody>{visible.map(v=><tr key={v.id}><td><button className="vendor-name-button" onClick={()=>setSelected(v.id)}><strong>{v.name}</strong><small>{v.id}</small></button></td><td>{v.category}</td><td><strong className="vendor-owner">{v.owner}</strong><small className="vendor-department">{v.department}</small></td><td><span className={"vendor-status "+v.contract.toLowerCase().replaceAll(" ","-")}>{v.contract}</span></td><td>{new Date(v.renewal+"T12:00:00").toLocaleDateString("en-US",{month:"short",day:"2-digit",year:"numeric"})}</td><td className="vendor-spend">{formatMoney(v.spend)}</td><td><span className={"vendor-risk "+v.risk.toLowerCase()}>{v.risk}</span></td><td><button className="icon-button" onClick={()=>setSelected(v.id)} aria-label={"View "+v.name}><ArrowUpRight size={15}/></button></td></tr>)}{visible.length===0&&<tr><td colSpan={8} className="vendor-empty">No vendors match these filters.</td></tr>}</tbody></table></div>
      <p className="vendor-table-footnote">Spend and contract status are illustrative. This page does not connect to procurement, ERP, accounts payable, or contract storage.</p>
    </section>
    {notice&&<div className="vendor-notice" role="status">{notice}<button onClick={()=>setNotice("")} aria-label="Dismiss notice"><X size={14}/></button></div>}
    {showCreate&&<div className="vendor-modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setShowCreate(false);}}><section className="vendor-modal" role="dialog" aria-modal="true" aria-labelledby="vendor-create-title"><div className="vendor-modal-heading"><div><p className="eyebrow">SUPPLIER DIRECTORY</p><h2 id="vendor-create-title">Add a vendor</h2></div><button className="icon-button" onClick={()=>setShowCreate(false)} aria-label="Close"><X size={18}/></button></div><form onSubmit={addVendor}><label>Vendor name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Company or supplier name"/></label><div className="vendor-form-grid"><label>Category<select value={category} onChange={e=>setCategory(e.target.value)}>{["Software & technology","Cloud infrastructure","Professional services","Office & facilities","Travel & mobility","Marketing services","Security & compliance","Other"].map(x=><option key={x}>{x}</option>)}</select></label><label>Department<select value={department} onChange={e=>setDepartment(e.target.value)}>{["Engineering","Product","Marketing","Operations","Sales & Growth"].map(x=><option key={x}>{x}</option>)}</select></label></div><div className="vendor-form-grid"><label>Relationship owner<input required value={owner} onChange={e=>setOwner(e.target.value)} placeholder="Owner name"/></label><label>Contract renewal date<input required type="date" value={renewal} onChange={e=>setRenewal(e.target.value)}/></label></div><label>Billing contact email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="accounts@vendor.com"/></label><div className="vendor-form-note">New entries start as <strong>Under review</strong> with medium risk until reviewed. Adding a vendor here only updates this page preview.</div><div className="vendor-modal-actions"><button type="button" className="button button-secondary" onClick={()=>setShowCreate(false)}>Cancel</button><button type="submit" className="button button-primary"><Plus size={15}/>Add vendor</button></div></form></section></div>}
    {chosen&&<div className="vendor-modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null);}}><section className="vendor-modal vendor-detail-modal" role="dialog" aria-modal="true" aria-labelledby="vendor-detail-title"><div className="vendor-modal-heading"><div><p className="eyebrow">{chosen.id} · SUPPLIER PROFILE</p><h2 id="vendor-detail-title">{chosen.name}</h2><WorkflowReturnLink/></div><button className="icon-button" onClick={()=>setSelected(null)} aria-label="Close"><X size={18}/></button></div><div className="vendor-detail-grid"><div><span>Category</span><strong>{chosen.category}</strong></div><div><span>Contract status</span><strong>{chosen.contract}</strong></div><div><span>Relationship owner</span><strong>{chosen.owner}</strong></div><div><span>Department</span><strong>{chosen.department}</strong></div><div><span>Renewal date</span><strong>{new Date(chosen.renewal+"T12:00:00").toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}</strong></div><div><span>Spend to date</span><strong>{formatMoney(chosen.spend)}</strong></div><div><span>Risk assessment</span><strong>{chosen.risk}</strong></div><div><span>Billing contact</span><strong>{chosen.email}</strong></div></div><p className="vendor-detail-note">Contract and spend context shown here is illustrative sample data. Contract files, due diligence, payment history, and live risk checks are not connected.</p><div className="vendor-modal-actions"><button className="button button-secondary" onClick={()=>setSelected(null)}>Return to vendor directory</button><Link className="button button-secondary" href={buildWorkflowHref("Expenses",{department:chosen.department},currentWorkflowPath())}>Review department expense register</Link></div></section></div>}
  </div>;
}

const initialNotifications = [
  { id:"ntf-01", type:"approval", title:"Approval requires your attention", body:"EXP-2048 · Olivia Rhye submitted a software expense for $2,450.00.", time:"12 minutes ago", read:false, tone:"amber" },
  { id:"ntf-02", type:"budget", title:"Engineering budget is nearing its review threshold", body:"The illustrative department view shows Engineering at 85% utilization including commitments.", time:"1 hour ago", read:false, tone:"green" },
  { id:"ntf-03", type:"team", title:"A workspace invitation is pending", body:"A new team member invitation is awaiting acceptance in this preview.", time:"Yesterday", read:true, tone:"blue" },
  { id:"ntf-04", type:"report", title:"Monthly finance report is ready", body:"The January–June sample reporting view is available to review and export.", time:"2 days ago", read:true, tone:"green" }
];

function SettingsPage({ initialSection = "General" }: { initialSection?: string }) {
  const [section,setSection]=useState(initialSection);
  useEffect(() => { setSection(initialSection); }, [initialSection]);
  const [organization,setOrganization]=useState("Northstar Labs");
  const [timezone,setTimezone]=useState("Asia/Kolkata");
  const [currency,setCurrency]=useState("USD");
  const [fiscalYear,setFiscalYear]=useState("January");
  const [emailUpdates,setEmailUpdates]=useState(true);
  const [inAppAlerts,setInAppAlerts]=useState(true);
  const [weeklyDigest,setWeeklyDigest]=useState(false);
  const [saved,setSaved]=useState(false);
  const router=useRouter();
  const baseline=useRef({organization:"Northstar Labs",timezone:"Asia/Kolkata",currency:"USD",fiscalYear:"January",emailUpdates:true,inAppAlerts:true,weeklyDigest:false});
  const [returnTo,setReturnTo]=useState<string|null>(null);
  const hasChanges=organization!==baseline.current.organization||timezone!==baseline.current.timezone||currency!==baseline.current.currency||fiscalYear!==baseline.current.fiscalYear||emailUpdates!==baseline.current.emailUpdates||inAppAlerts!==baseline.current.inAppAlerts||weeklyDigest!==baseline.current.weeklyDigest;
  useEffect(()=>{const value=new URLSearchParams(window.location.search).get("returnTo");if(value&&value.startsWith("/")&&!value.startsWith("//"))setReturnTo(value);},[]);
  const sections=["General","Preferences","Notifications","Security"];
  useEffect(()=>{
    const syncSectionFromUrl=()=>{
      const requested=new URLSearchParams(window.location.search).get("section");
      const matched=sections.find(item=>item.toLowerCase()===requested?.toLowerCase());
      setSection(matched??initialSection);
    };
    syncSectionFromUrl();
    window.addEventListener("popstate",syncSectionFromUrl);
    return()=>window.removeEventListener("popstate",syncSectionFromUrl);
  },[initialSection]);
  const selectSection=(item:string)=>{
    setSection(item);
    const params=new URLSearchParams(window.location.search);
    params.set("section",item.toLowerCase());
    router.push(`${getPathForPage("Settings")}?${params.toString()}`,{scroll:false});
  };
  useEffect(()=>{try{const raw=sessionStorage.getItem("wolverine-preview-settings");if(raw){const value=JSON.parse(raw) as typeof baseline.current;baseline.current=value;setOrganization(value.organization);setTimezone(value.timezone);setCurrency(value.currency);setFiscalYear(value.fiscalYear);setEmailUpdates(value.emailUpdates);setInAppAlerts(value.inAppAlerts);setWeeklyDigest(value.weeklyDigest);}}catch{}},[]);
  const save=()=>{if(!hasChanges)return;const value={organization,timezone,currency,fiscalYear,emailUpdates,inAppAlerts,weeklyDigest};baseline.current=value;try{sessionStorage.setItem("wolverine-preview-settings",JSON.stringify(value));}catch{}setSaved(true);};
  const cancel=()=>{setOrganization(baseline.current.organization);setTimezone(baseline.current.timezone);setCurrency(baseline.current.currency);setFiscalYear(baseline.current.fiscalYear);setEmailUpdates(baseline.current.emailUpdates);setInAppAlerts(baseline.current.inAppAlerts);setWeeklyDigest(baseline.current.weeklyDigest);setSaved(false);if(returnTo)router.push(returnTo);};
  return <div className="settings-page">
    <div className="page-heading"><div><p className="eyebrow">WORKSPACE ADMINISTRATION</p><h1>Settings</h1><p className="page-subtitle">Manage organization details, workspace preferences, and account controls.</p></div><div className="heading-actions"><button className="button button-secondary" onClick={cancel} disabled={!hasChanges}>Cancel changes</button><button className="button button-primary" onClick={save} disabled={!hasChanges}><Check size={15}/>{hasChanges?"Save changes":saved?"Saved locally":"No changes"}</button>{returnTo&&<button className="button button-secondary" onClick={()=>router.push(returnTo)}>Return to previous view</button>}</div></div>
    <div className="settings-layout">
      <nav className="settings-nav" aria-label="Settings sections">{sections.map(item=><button key={item} className={section===item?"active":""} aria-current={section===item?"page":undefined} onClick={()=>selectSection(item)}>{item==="General"?<Building2 size={16}/>:item==="Preferences"?<Settings2 size={16}/>:item==="Notifications"?<Bell size={16}/>:<ShieldCheck size={16}/>}<span>{item}</span></button>)}</nav>
      <section className="panel settings-panel">
        {section==="General"&&<><div className="settings-section-heading"><h2>Organization profile</h2><p>Manage the workspace identity. Reporting defaults are kept together under Preferences.</p></div><label className="settings-field">Organization name<input value={organization} onChange={e=>setOrganization(e.target.value)} placeholder="Organization name"/></label><div className="settings-readonly"><span>Workspace ID</span><strong>northstar-preview</strong><small>Read-only preview identifier · workspace identity is not connected to a live organization service.</small></div></>}
        {section==="Preferences"&&<><div className="settings-section-heading"><h2>Workspace preferences</h2><p>Set defaults for how financial information is presented.</p></div><div className="settings-preference-row"><div><strong>Default reporting currency</strong><p>Used for summary values and report exports.</p></div><select value={currency} onChange={e=>setCurrency(e.target.value)}><option value="USD">USD</option><option value="EUR">EUR</option><option value="GBP">GBP</option><option value="INR">INR</option></select></div><div className="settings-preference-row"><div><strong>Fiscal year start</strong><p>Controls annual budget and reporting periods.</p></div><select value={fiscalYear} onChange={e=>setFiscalYear(e.target.value)}>{["January","April","July","October"].map(month=><option key={month}>{month}</option>)}</select></div><div className="settings-preference-row"><div><strong>Workspace timezone</strong><p>Used when displaying dates and activity timestamps.</p></div><select value={timezone} onChange={e=>setTimezone(e.target.value)}><option value="Asia/Kolkata">Asia/Kolkata</option><option value="America/New_York">America/New_York</option><option value="Europe/London">Europe/London</option><option value="UTC">UTC</option></select></div></>}
        {section==="Notifications"&&<><div className="settings-section-heading"><h2>Notification preferences</h2><p>Choose which workspace updates appear in this preview.</p></div>{[{label:"In-app notifications",description:"Approval requests, budget alerts, and workspace activity.",value:inAppAlerts,set:setInAppAlerts},{label:"Email updates",description:"Receive important finance and access updates by email.",value:emailUpdates,set:setEmailUpdates},{label:"Weekly finance digest",description:"A weekly summary of budget movement and outstanding reviews.",value:weeklyDigest,set:setWeeklyDigest}].map(item=><div className="settings-toggle-row" key={item.label}><div><strong>{item.label}</strong><p>{item.description}</p></div><button type="button" role="switch" aria-checked={item.value} className={"settings-switch "+(item.value?"on":"")} onClick={()=>item.set(!item.value)}><i/></button></div>)}</>}
        {section==="Security"&&<><div className="settings-section-heading"><h2>Security &amp; access</h2><p>Review the controls that should protect a finance workspace.</p></div><div className="settings-security-card"><ShieldCheck size={19}/><div><strong>Authentication provider</strong><p>Clerk integration is not connected in this product preview.</p><span>Not configured</span></div></div><div className="settings-security-card"><Users size={19}/><div><strong>Role-based permissions</strong><p>Role management UI exists in Team &amp; Access; server-side enforcement is not yet connected.</p><span>UI preview only</span></div></div><div className="settings-security-card"><Check size={19}/><div><strong>Audit history</strong><p>Production audit events and immutable decision history are not configured.</p><span>Planned integration</span></div></div></>}
        <p className="settings-save-note" role="status" aria-live="polite">{hasChanges?"You have unsaved changes in this browser session preview.":saved?"Changes saved in this browser session preview only; no backend persistence occurred.":"Settings are held in local page state and are not persisted to a backend."}</p>
      </section>
    </div>
  </div>;
}

type NotificationItem = (typeof initialNotifications)[number];

function NotificationsPage({ items, setItems }: { items: NotificationItem[]; setItems: React.Dispatch<React.SetStateAction<NotificationItem[]>> }) {
  const router=useRouter();
  const [filter,setFilter]=useState("All");
  const unread=items.filter(item=>!item.read).length;
  const visible=items.filter(item=>filter==="Unread"?!item.read:filter==="Read"?item.read:true);
  const markAll=()=>setItems(current=>current.map(item=>({...item,read:true})));
  const openRelated=(item:NotificationItem)=>{setItems(current=>current.map(row=>row.id===item.id?{...row,read:true}:row));const back=currentWorkflowPath();if(item.type==="approval")router.push(buildWorkflowHref("Approvals",{approvalId:"APR-0084",expenseId:"EXP-2048"},back));else if(item.type==="budget")router.push(buildWorkflowHref("Budgets",{department:"Engineering"},back));else if(item.type==="team")router.push(buildWorkflowHref("Team & Access",{memberId:"mem-06"},back));else router.push(buildWorkflowHref("Reports & Analytics",{department:"All departments"},back));};
  return <div className="notifications-page"><WorkflowReturnLink/>
    <div className="page-heading"><div><p className="eyebrow">WORKSPACE ACTIVITY</p><h1>Notifications</h1><p className="page-subtitle">Stay on top of approvals, budget signals, reports, and team activity.</p></div><div className="heading-actions"><button className="button button-secondary" onClick={markAll} disabled={unread===0}><Check size={15}/>Mark all as read</button></div></div>
    <section className="panel notifications-panel">
      <div className="notifications-toolbar"><div><strong>Inbox</strong><span>{unread} unread</span></div><div className="notifications-filters">{["All","Unread","Read"].map(value=><button key={value} className={filter===value?"active":""} onClick={()=>setFilter(value)}>{value}</button>)}</div></div>
      <div className="notification-list">{visible.map(item=><article className={"notification-row "+(!item.read?"unread":"")} key={item.id}><span className={"notification-type-icon "+item.tone}>{item.type==="approval"?<ShieldCheck size={17}/>:item.type==="budget"?<Wallet size={17}/>:item.type==="team"?<Users size={17}/>:<FileText size={17}/>}</span><div className="notification-copy"><div><strong>{item.title}</strong>{!item.read&&<i/>}</div><p>{item.body}</p><small>{item.time} · {item.type}</small><button className="text-link" type="button" onClick={()=>openRelated(item)}>Open related workflow</button></div><button className="button button-secondary compact" onClick={()=>setItems(current=>current.map(row=>row.id===item.id?{...row,read:!row.read}:row))}>{item.read?"Mark unread":"Mark read"}</button></article>)}{visible.length===0&&<div className="notifications-empty"><Bell size={20}/><strong>You&apos;re all caught up</strong><span>No {filter.toLowerCase()} notifications right now.</span></div>}</div>
      <p className="notifications-disclaimer">Sample workspace notifications only. Email delivery, push alerts, and live event generation are not connected.</p>
    </section>
  </div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [settingsSection, setSettingsSection] = useState("General");
  const [overviewDateLabel, setOverviewDateLabel] = useState("ORGANIZATION OVERVIEW");
  const [overviewGreeting, setOverviewGreeting] = useState("Welcome, Sayantan");
  const pathname = usePathname();
  const router = useRouter();
  const activePage = getPageFromPath(pathname) ?? "Overview";
  const navigateToPage = (page: string) => { if (page === "Settings") { setSettingsSection("General"); router.push(buildWorkflowHref("Settings",{section:"general"},currentWorkflowPath())); return; } router.push(getPathForPage(page)); };
  const navigateToSecuritySettings = () => { setSettingsSection("Security"); router.push(buildWorkflowHref("Settings",{section:"security"},currentWorkflowPath())); };
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeOrganizationId, setActiveOrganizationId] = useState("northstar");
  const [notifications, setNotifications] = useState(initialNotifications);
  const [expenseFilter, setExpenseFilter] = useState("All");
  const [showExpenseFilter, setShowExpenseFilter] = useState(false);
  const expenseFilterButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    setOverviewDateLabel(new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(now).toUpperCase());
    setOverviewGreeting(`${hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening"}, Sayantan`);
  }, []);
  const overviewStats = getOverviewStats();
  const unreadNotifications = notifications.filter((item) => !item.read).length;
  const overviewAllocation = getOverviewAllocation();
  const visibleOverviewExpenses = expenses.filter((row) => expenseFilter === "All" || row.status === expenseFilter);
  const exportOverviewExpenses = () => {
    const columns = ["Expense ID", "Employee", "Department", "Category", "Date", "Amount", "Status"];
    const rows = visibleOverviewExpenses.map((row) => [row.id, row.person, row.department, row.category, row.date, row.amount, row.status]);
    const csv = [columns, ...rows].map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `wolverine-illustrative-expenses-${expenseFilter.toLowerCase().replace(/\s+/g, "-")}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return <div className="app-shell"><Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} collapsed={sidebarCollapsed} onToggleCollapse={() => setSidebarCollapsed((current) => !current)} activePage={activePage} onNavigate={navigateToPage} onSecuritySettings={navigateToSecuritySettings} pendingApprovalCount={overviewStats.pendingApprovals}/><main className="main-area"><Topbar onMenu={() => setMenuOpen(true)} onNotifications={() => navigateToPage("Notifications")} activeOrganizationId={activeOrganizationId} onOrganizationChange={setActiveOrganizationId} unreadNotifications={unreadNotifications}/><div className="page-content">{activePage === "Vendor Management" ? <VendorManagementPage/> : activePage === "Settings" ? <SettingsPage initialSection={settingsSection}/> : activePage === "Notifications" ? <NotificationsPage items={notifications} setItems={setNotifications}/> : activePage === "AI Personal Assistant" ? <AiPersonalAssistantPage/> : activePage === "Departments" ? <DepartmentsPage/> : activePage === "Team & Access" ? <TeamAccessPage/> : activePage === "Budgets" ? <BudgetPlanningPage/> : activePage === "Project Budgets" ? <ProjectBudgetsPage/> : activePage === "Expenses" ? <ExpenseManagementPage/> : activePage === "Approvals" ? <ApprovalsPage/> : activePage === "Reports & Analytics" ? <ReportsAnalyticsPage/> : activePage === "Financial Insights" ? <FinancialInsightsPage/> : <>
    <div className="page-heading"><div><p className="eyebrow">{overviewDateLabel}</p><h1>{overviewGreeting} <span>✦</span></h1><p className="page-subtitle">Here’s what’s happening across your organization.</p></div><div className="heading-actions"><div className="button button-secondary overview-period-label"><CalendarDays size={16}/>Annual preview</div><button className="button button-primary" onClick={() => navigateToPage("Budgets")}><Plus size={16}/>Create budget</button></div></div>
    <section className="metric-grid"><MetricCard title="Total budget" value={formatMoney(overviewStats.totalBudget)} change="Sample" note="illustrative allocation" icon={Wallet}/><MetricCard title="Total expenses" value={formatMoney(overviewStats.totalSpent)} change={`${overviewStats.utilization}%`} note="of allocated budget" icon={CreditCard}/><MetricCard title="Remaining budget" value={formatMoney(overviewStats.remaining)} change={`${overviewStats.remainingPercent}%`} note="of total allocation" icon={ArrowDownRight}/><MetricCard title="Pending approvals" value={String(overviewStats.pendingApprovals)} change="Sample" note="in the preview queue" icon={ShieldCheck}/></section>
    <section className="content-grid"><div className="panel budget-panel"><div className="panel-header"><div><h2>Budget utilization</h2><p>Spending against allocated budget</p></div><span className="chart-period-label">Annual preview</span></div><div className="chart-summary"><div><strong>{formatCompactMoney(overviewStats.totalSpent)}</strong><span>Spent to date</span></div><div><strong>{formatCompactMoney(overviewStats.totalBudget)}</strong><span>Total allocated</span></div><div className="chart-legend"><i/>Actual spend <i className="legend-pale"/>Budget limit</div></div><BudgetChart utilization={overviewStats.utilization} spent={overviewStats.totalSpent} allocated={overviewStats.totalBudget}/></div><div className="panel allocation-panel"><div className="panel-header"><div><h2>Department utilization</h2><p>Spend against each department budget</p></div></div><div className="allocation-total"><strong>{formatCompactMoney(overviewStats.totalBudget)}</strong><span>Across {overviewAllocation.length} departments · illustrative</span></div><div className="allocation-list">{overviewAllocation.map(d=><div className="allocation-item" key={d.name}><div><span>{d.name} <small>{d.pct}% used</small></span><strong>{d.value}</strong></div><div className="progress-track" role="meter" aria-label={`${d.name} budget utilization`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={d.pct}><i className={d.color} style={{width:d.pct+"%"}}/></div></div>)}</div><button className="text-link" onClick={() => navigateToPage("Departments")}>View department budgets <ArrowUpRight size={14}/></button></div></section>
    <section className="panel expenses-panel"><div className="panel-header expenses-heading"><div><h2>Recent expenses</h2><p>Latest activity across your organization</p></div><div className="table-actions"><div className="overview-filter-wrap" onKeyDown={(event) => { if (event.key === "Escape" && showExpenseFilter) { setShowExpenseFilter(false); expenseFilterButtonRef.current?.focus(); } }}><button ref={expenseFilterButtonRef} className="button button-secondary compact" onClick={() => setShowExpenseFilter(!showExpenseFilter)} aria-expanded={showExpenseFilter} aria-controls={showExpenseFilter ? "overview-expense-filter-options" : undefined}><Filter size={15}/>Filter: {expenseFilter}<ChevronDown size={13}/></button>{showExpenseFilter && <div id="overview-expense-filter-options" className="overview-filter-menu" role="group" aria-label="Filter expenses by status">{["All", "Pending", "Approved", "In review"].map((status) => <button key={status} className={expenseFilter === status ? "active" : ""} aria-pressed={expenseFilter === status} onClick={() => { setExpenseFilter(status); setShowExpenseFilter(false); expenseFilterButtonRef.current?.focus(); }}>{status}</button>)}</div>}</div><button className="button button-secondary compact" onClick={exportOverviewExpenses}><Download size={15}/>Export CSV</button><button className="text-link" onClick={() => navigateToPage("Expenses")}>View all <ArrowUpRight size={14}/></button></div></div><div className="table-scroll"><table><thead><tr><th>EXPENSE</th><th>EMPLOYEE</th><th>DEPARTMENT</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th><th>STATUS</th><th/></tr></thead><tbody>{visibleOverviewExpenses.map(row=><tr key={row.id}><td className="expense-id">{row.id}</td><td><div className="employee-cell"><span className="employee-avatar">{row.initials}</span>{row.person}</div></td><td>{row.department}</td><td>{row.category}</td><td>{row.date}</td><td className="amount-cell">{row.amount}</td><td><span className={`status-pill ${row.tone}`}>{row.status}</span></td><td><button className="icon-button row-more" aria-label={`View ${row.id} in expenses`} title="Open expenses" onClick={() => router.push(`${getPathForPage("Expenses")}?expenseId=${encodeURIComponent(row.id)}`)}><ArrowUpRight size={16}/></button></td></tr>)}</tbody></table>{visibleOverviewExpenses.length === 0 && <p className="overview-expenses-empty">No illustrative expenses match this status.</p>}</div></section>
    <footer className="page-footer"><span>© 2026 Wolverine AI</span><span><i/> Preview environment <span className="footer-divider">·</span> No live integrations connected</span></footer>
    </>}
  </div></main></div>;
}
