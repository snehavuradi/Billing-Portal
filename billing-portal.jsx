import { useState } from "react";

const roleConfig = {
  admin: {
    label: "Admin",
    color: "#185FA5",
    bg: "#E6F1FB",
    icon: "🛡",
    perms: { subscription: true, invoices: true, seats: true },
    canEdit: true,
    canInvite: true,
    canUpgrade: true,
    canUpdatePayment: true,
    canCancelPlan: true,
  },
  billing: {
    label: "Billing Manager",
    color: "#3B6D11",
    bg: "#EAF3DE",
    icon: "🧾",
    perms: { subscription: true, invoices: true, seats: false },
    canEdit: false,
    canInvite: false,
    canUpgrade: true,
    canUpdatePayment: true,
    canCancelPlan: false,
  },
  member: {
    label: "Member",
    color: "#5F5E5A",
    bg: "#F1EFE8",
    icon: "👤",
    perms: { subscription: false, invoices: false, seats: false },
    canEdit: false,
    canInvite: false,
    canUpgrade: false,
    canUpdatePayment: false,
    canCancelPlan: false,
  },
};

const invoices = [
  { id: "#INV-0049", period: "Jun 2026", amount: "$429.00", status: "Paid" },
  { id: "#INV-0048", period: "May 2026", amount: "$429.00", status: "Paid" },
  { id: "#INV-0047", period: "Apr 2026", amount: "$380.00", status: "Paid" },
  { id: "#INV-0046", period: "Mar 2026", amount: "$380.00", status: "Paid" },
  { id: "#INV-0045", period: "Feb 2026", amount: "$380.00", status: "Failed" },
  { id: "#INV-0044", period: "Jan 2026", amount: "$380.00", status: "Paid" },
];

const members = [
  { initials: "JK", name: "Jordan Kim", email: "jordan@co.io", role: "Admin", status: "Active", joined: "Jan 12", color: "#185FA5", bg: "#E6F1FB" },
  { initials: "SP", name: "Sofia Patel", email: "sofia@co.io", role: "Billing Mgr", status: "Active", joined: "Feb 3", color: "#534AB7", bg: "#EEEDFE" },
  { initials: "ML", name: "Marcus Lee", email: "marcus@co.io", role: "Member", status: "Active", joined: "Feb 18", color: "#3B6D11", bg: "#EAF3DE" },
  { initials: "AN", name: "Aiko Nakamura", email: "aiko@co.io", role: "Member", status: "Active", joined: "Mar 5", color: "#854F0B", bg: "#FAEEDA" },
  { initials: "TR", name: "Theo Ramos", email: "theo@co.io", role: "Member", status: "Invited", joined: "—", color: "#993C1D", bg: "#FAECE7" },
];

const statusColors = {
  Paid: { bg: "#EAF3DE", color: "#3B6D11" },
  Failed: { bg: "#FCEBEB", color: "#A32D2D" },
  Pending: { bg: "#FAEEDA", color: "#854F0B" },
  Active: { bg: "#E6F1FB", color: "#185FA5" },
  Invited: { bg: "#F1EFE8", color: "#5F5E5A" },
  Admin: { bg: "#EEEDFE", color: "#534AB7" },
  "Billing Mgr": { bg: "#EAF3DE", color: "#3B6D11" },
  Member: { bg: "#F1EFE8", color: "#5F5E5A" },
};

function Pill({ label }) {
  const s = statusColors[label] || { bg: "#F1EFE8", color: "#5F5E5A" };
  return (
    <span style={{ display: "inline-flex", padding: "3px 9px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: s.bg, color: s.color }}>
      {label}
    </span>
  );
}

function PermissionNote({ role, section }) {
  const cfg = roleConfig[role];
  if (cfg.perms[section]) return null;
  return (
    <div style={{ fontSize: 13, color: "#5F5E5A", padding: "10px 14px", background: "#F1EFE8", borderRadius: 8, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
      🔒 Your role ({cfg.label}) cannot access this section. Contact your admin.
    </div>
  );
}

function MetricCard({ label, value, sub, subColor }) {
  return (
    <div style={{ background: "#F1EFE8", borderRadius: 8, padding: "14px 16px" }}>
      <div style={{ fontSize: 12, color: "#888780", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 500, color: "#2C2C2A" }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: subColor || "#888780", marginTop: 3 }}>{sub}</div>}
    </div>
  );
}

function UsageBar({ label, used, total, unit, color }) {
  const pct = Math.round((used / total) * 100);
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
        <span style={{ color: "#888780" }}>{label}</span>
        <span style={{ fontWeight: 500 }}>{used.toLocaleString()} / {total.toLocaleString()}{unit}</span>
      </div>
      <div style={{ background: "#D3D1C7", borderRadius: 4, height: 6, overflow: "hidden", marginTop: 6 }}>
        <div style={{ height: "100%", borderRadius: 4, background: color || "#185FA5", width: pct + "%" }} />
      </div>
    </div>
  );
}

export default function BillingPortal() {
  const [role, setRole] = useState("admin");
  const [activeSection, setActiveSection] = useState("overview");
  const cfg = roleConfig[role];

  const navItems = [
    { id: "overview", label: "Dashboard", icon: "⊞", always: true },
    { id: "subscription", label: "Subscription", icon: "💳", perm: "subscription" },
    { id: "invoices", label: "Invoices", icon: "🧾", perm: "invoices" },
    { id: "seats", label: "Seats & Users", icon: "👥", perm: "seats" },
  ];

  function goTo(id, hasPerm) {
    if (!hasPerm) return;
    setActiveSection(id);
  }

  const pageTitles = { overview: "Dashboard", subscription: "Subscription", invoices: "Invoices", seats: "Seats & Users" };

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", fontSize: 14 }}>
      {/* Role switcher */}
      <div style={{ display: "flex", gap: 8, padding: "12px 0 16px", alignItems: "center", flexWrap: "wrap" }}>
        <span style={{ fontSize: 12, color: "#888780", marginRight: 4 }}>Preview as:</span>
        {["admin", "billing", "member"].map((r) => (
          <button
            key={r}
            onClick={() => { setRole(r); if (!roleConfig[r].perms[activeSection] && activeSection !== "overview") setActiveSection("overview"); }}
            style={{
              padding: "5px 14px", borderRadius: 20, fontSize: 12, cursor: "pointer", border: "1px solid",
              borderColor: role === r ? roleConfig[r].color : "#D3D1C7",
              background: role === r ? roleConfig[r].bg : "transparent",
              color: role === r ? roleConfig[r].color : "#888780",
              fontWeight: role === r ? 500 : 400,
            }}
          >
            {roleConfig[r].label}
          </button>
        ))}
      </div>

      {/* Portal shell */}
      <div style={{ display: "flex", border: "1px solid #D3D1C7", borderRadius: 12, overflow: "hidden", minHeight: 560, background: "#fff" }}>

        {/* Sidebar */}
        <div style={{ width: 210, flexShrink: 0, borderRight: "1px solid #D3D1C7", background: "#F1EFE8", display: "flex", flexDirection: "column" }}>
          {/* Logo */}
          <div style={{ padding: "18px 14px 12px", borderBottom: "1px solid #D3D1C7" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 28, height: 28, background: "#185FA5", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>⚡</div>
              <span style={{ fontSize: 14, fontWeight: 500 }}>Stackwise</span>
            </div>
            <div style={{ marginTop: 8, display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, padding: "3px 8px", borderRadius: 20, background: cfg.bg, color: cfg.color }}>
              {cfg.icon} {cfg.label}
            </div>
          </div>

          {/* Nav */}
          <div style={{ padding: "8px 6px", flex: 1 }}>
            {navItems.map((item) => {
              const hasPerm = item.always || cfg.perms[item.perm];
              const isActive = activeSection === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => goTo(item.id, hasPerm)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 6,
                    cursor: hasPerm ? "pointer" : "not-allowed",
                    opacity: hasPerm ? 1 : 0.4,
                    background: isActive ? "#fff" : "transparent",
                    color: isActive ? "#2C2C2A" : "#888780",
                    fontWeight: isActive ? 500 : 400,
                    fontSize: 13.5, marginBottom: 1,
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                  {!hasPerm && <span style={{ marginLeft: "auto", fontSize: 12 }}>🔒</span>}
                </div>
              );
            })}
          </div>

          <div style={{ padding: "10px 6px", borderTop: "1px solid #D3D1C7" }}>
            {["Help & docs", "Sign out"].map((l) => (
              <div key={l} style={{ padding: "7px 10px", fontSize: 13, color: "#888780", borderRadius: 6, cursor: "pointer" }}>{l}</div>
            ))}
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {/* Topbar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: "1px solid #D3D1C7" }}>
            <span style={{ fontSize: 15, fontWeight: 500 }}>{pageTitles[activeSection]}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 500, color: "#185FA5" }}>JK</div>
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: "18px 20px", overflow: "auto", flex: 1 }}>

            {/* OVERVIEW */}
            {activeSection === "overview" && (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
                  <MetricCard label="MRR" value="$4,290" sub="↑ 12% vs last month" subColor="#3B6D11" />
                  <MetricCard label="Active seats" value="14 / 20" sub="6 seats available" />
                  <MetricCard label="Next invoice" value="Jul 1" sub="$429.00 due" />
                  <MetricCard label="Overdue" value="$0" sub="All clear ✓" subColor="#3B6D11" />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div style={{ border: "1px solid #D3D1C7", borderRadius: 12, overflow: "hidden" }}>
                    <div style={{ padding: "12px 14px", borderBottom: "1px solid #D3D1C7", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13.5, fontWeight: 500 }}>Current plan</span>
                      <span style={{ fontSize: 11, padding: "3px 8px", borderRadius: 20, background: "#EAF3DE", color: "#3B6D11", fontWeight: 500 }}>● Active</span>
                    </div>
                    <div style={{ padding: "14px", display: "flex", gap: 12, alignItems: "center" }}>
                      <div style={{ width: 42, height: 42, borderRadius: 10, background: "#E6F1FB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🚀</div>
                      <div>
                        <div style={{ fontSize: 15, fontWeight: 500 }}>Growth Plan</div>
                        <div style={{ fontSize: 12, color: "#888780", marginTop: 2 }}>$429 / month · billed monthly</div>
                      </div>
                    </div>
                  </div>
                  <div style={{ border: "1px solid #D3D1C7", borderRadius: 12, overflow: "hidden" }}>
                    <div style={{ padding: "12px 14px", borderBottom: "1px solid #D3D1C7" }}>
                      <span style={{ fontSize: 13.5, fontWeight: 500 }}>Usage this month</span>
                    </div>
                    <div style={{ padding: "14px" }}>
                      <UsageBar label="API calls" used={82400} total={100000} unit="k" color="#185FA5" />
                      <UsageBar label="Storage" used={18.4} total={50} unit=" GB" color="#639922" />
                      <UsageBar label="Seats used" used={14} total={20} unit="" color="#854F0B" />
                    </div>
                  </div>
                </div>
                <div style={{ border: "1px solid #D3D1C7", borderRadius: 12, overflow: "hidden" }}>
                  <div style={{ padding: "12px 14px", borderBottom: "1px solid #D3D1C7", fontSize: 13.5, fontWeight: 500 }}>Recent invoices</div>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <thead>
                      <tr>{["Invoice", "Date", "Amount", "Status"].map(h => <th key={h} style={{ textAlign: "left", padding: "9px 14px", fontSize: 11, color: "#888780", textTransform: "uppercase", letterSpacing: ".06em", borderBottom: "1px solid #D3D1C7" }}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {invoices.slice(0,3).map((inv) => (
                        <tr key={inv.id} style={{ borderBottom: "1px solid #F1EFE8" }}>
                          <td style={{ padding: "10px 14px" }}>{inv.id}</td>
                          <td style={{ padding: "10px 14px", color: "#888780" }}>{inv.period}</td>
                          <td style={{ padding: "10px 14px" }}>{inv.amount}</td>
                          <td style={{ padding: "10px 14px" }}><Pill label={inv.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* SUBSCRIPTION */}
            {activeSection === "subscription" && (
              <div>
                <PermissionNote role={role} section="subscription" />
                {cfg.perms.subscription && (
                  <>
                    <div style={{ border: "1px solid #D3D1C7", borderRadius: 12, overflow: "hidden", marginBottom: 16 }}>
                      <div style={{ padding: "12px 14px", borderBottom: "1px solid #D3D1C7", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 13.5, fontWeight: 500 }}>Active plan</span>
                        <div style={{ display: "flex", gap: 8 }}>
                          {cfg.canCancelPlan && <button style={{ padding: "6px 12px", borderRadius: 7, fontSize: 13, cursor: "pointer", border: "1px solid #D3D1C7", background: "transparent" }}>Cancel plan</button>}
                          {cfg.canUpgrade && <button style={{ padding: "6px 12px", borderRadius: 7, fontSize: 13, cursor: "pointer", border: "none", background: "#185FA5", color: "#fff" }}>↑ Upgrade</button>}
                        </div>
                      </div>
                      <div style={{ padding: "14px 16px", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                        {[["Plan", "Growth", "Monthly billing"], ["Price", "$429 / mo", "+$21/extra seat"], ["Renews", "Jul 1, 2026", "Auto-renew on"]].map(([l, v, s]) => (
                          <div key={l}>
                            <div style={{ fontSize: 11, color: "#888780", textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 5 }}>{l}</div>
                            <div style={{ fontSize: 15, fontWeight: 500 }}>{v}</div>
                            <div style={{ fontSize: 12, color: "#888780", marginTop: 2 }}>{s}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div style={{ border: "1px solid #D3D1C7", borderRadius: 12, overflow: "hidden", marginBottom: 16 }}>
                      <div style={{ padding: "12px 14px", borderBottom: "1px solid #D3D1C7", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 13.5, fontWeight: 500 }}>Payment method</span>
                        {cfg.canUpdatePayment && <button style={{ padding: "6px 12px", borderRadius: 7, fontSize: 13, cursor: "pointer", border: "1px solid #D3D1C7", background: "transparent" }}>✏ Update</button>}
                      </div>
                      <div style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 26, border: "1px solid #D3D1C7", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700, color: "#185FA5" }}>VISA</div>
                        <div>
                          <div style={{ fontSize: 13.5, fontWeight: 500 }}>Visa ending in 4242</div>
                          <div style={{ fontSize: 12, color: "#888780" }}>Expires 08 / 2028</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ border: "1px solid #D3D1C7", borderRadius: 12, overflow: "hidden" }}>
                      <div style={{ padding: "12px 14px", borderBottom: "1px solid #D3D1C7", fontSize: 13.5, fontWeight: 500 }}>Plan comparison</div>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                        <thead>
                          <tr>{["Feature", "Starter", <span key="g">Growth <span style={{ background: "#E6F1FB", color: "#185FA5", padding: "2px 6px", borderRadius: 10, fontSize: 10 }}>Current</span></span>, "Enterprise"].map((h, i) => <th key={i} style={{ textAlign: "left", padding: "9px 14px", fontSize: 11, color: "#888780", textTransform: "uppercase", letterSpacing: ".06em", borderBottom: "1px solid #D3D1C7" }}>{h}</th>)}</tr>
                        </thead>
                        <tbody>
                          {[["Seats","5","20","Unlimited"],["API calls/mo","10k","100k","Unlimited"],["Storage","5 GB","50 GB","1 TB"],["Price / mo","$99","$429","Custom"]].map(([f,...v]) => (
                            <tr key={f} style={{ borderBottom: "1px solid #F1EFE8" }}>
                              <td style={{ padding: "9px 14px", color: "#888780" }}>{f}</td>
                              {v.map((val, i) => <td key={i} style={{ padding: "9px 14px" }}>{val}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* INVOICES */}
            {activeSection === "invoices" && (
              <div>
                <PermissionNote role={role} section="invoices" />
                {cfg.perms.invoices && (
                  <div style={{ border: "1px solid #D3D1C7", borderRadius: 12, overflow: "hidden" }}>
                    <div style={{ padding: "12px 14px", borderBottom: "1px solid #D3D1C7", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13.5, fontWeight: 500 }}>All invoices</span>
                      <button style={{ padding: "6px 12px", borderRadius: 7, fontSize: 13, cursor: "pointer", border: "1px solid #D3D1C7", background: "transparent" }}>↓ Export CSV</button>
                    </div>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                      <thead>
                        <tr>{["Invoice", "Period", "Amount", "Status", "Action"].map(h => <th key={h} style={{ textAlign: "left", padding: "9px 14px", fontSize: 11, color: "#888780", textTransform: "uppercase", letterSpacing: ".06em", borderBottom: "1px solid #D3D1C7" }}>{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {invoices.map((inv) => (
                          <tr key={inv.id} style={{ borderBottom: "1px solid #F1EFE8" }}>
                            <td style={{ padding: "10px 14px" }}>{inv.id}</td>
                            <td style={{ padding: "10px 14px", color: "#888780" }}>{inv.period}</td>
                            <td style={{ padding: "10px 14px" }}>{inv.amount}</td>
                            <td style={{ padding: "10px 14px" }}><Pill label={inv.status} /></td>
                            <td style={{ padding: "10px 14px" }}>
                              {inv.status === "Failed"
                                ? <button style={{ padding: "4px 10px", borderRadius: 6, fontSize: 12, cursor: "pointer", border: "none", background: "#185FA5", color: "#fff" }}>Retry</button>
                                : <button style={{ padding: "4px 10px", borderRadius: 6, fontSize: 12, cursor: "pointer", border: "1px solid #D3D1C7", background: "transparent" }}>↓ PDF</button>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* SEATS */}
            {activeSection === "seats" && (
              <div>
                <PermissionNote role={role} section="seats" />
                {cfg.perms.seats && (
                  <>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 20 }}>
                      <MetricCard label="Total seats" value="20" sub="Growth plan" />
                      <MetricCard label="Used" value="14" sub="Active members" />
                      <MetricCard label="Available" value="6" sub="Ready to invite" subColor="#3B6D11" />
                    </div>
                    <div style={{ border: "1px solid #D3D1C7", borderRadius: 12, overflow: "hidden" }}>
                      <div style={{ padding: "12px 14px", borderBottom: "1px solid #D3D1C7", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: 13.5, fontWeight: 500 }}>Team members</span>
                        {cfg.canInvite && <button style={{ padding: "6px 12px", borderRadius: 7, fontSize: 13, cursor: "pointer", border: "none", background: "#185FA5", color: "#fff" }}>+ Invite member</button>}
                      </div>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                        <thead>
                          <tr>
                            {["User", "Email", "Role", "Status", "Joined", ...(cfg.canEdit ? ["Actions"] : [])].map(h => (
                              <th key={h} style={{ textAlign: "left", padding: "9px 14px", fontSize: 11, color: "#888780", textTransform: "uppercase", letterSpacing: ".06em", borderBottom: "1px solid #D3D1C7" }}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {members.map((m) => (
                            <tr key={m.email} style={{ borderBottom: "1px solid #F1EFE8" }}>
                              <td style={{ padding: "10px 14px" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: m.bg, color: m.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 500 }}>{m.initials}</div>
                                  {m.name}
                                </div>
                              </td>
                              <td style={{ padding: "10px 14px", color: "#888780" }}>{m.email}</td>
                              <td style={{ padding: "10px 14px" }}><Pill label={m.role} /></td>
                              <td style={{ padding: "10px 14px" }}><Pill label={m.status} /></td>
                              <td style={{ padding: "10px 14px", color: "#888780" }}>{m.joined}</td>
                              {cfg.canEdit && (
                                <td style={{ padding: "10px 14px" }}>
                                  <button style={{ padding: "4px 10px", borderRadius: 6, fontSize: 12, cursor: "pointer", border: "1px solid #D3D1C7", background: "transparent" }}>
                                    {m.status === "Invited" ? "Resend" : "Edit"}
                                  </button>
                                </td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
