import {
  loadState,
  saveState,
  availableFor,
  totals,
  borrow,
  returnEquipment,
} from "./store.js";

let state = loadState();
let view = "dashboard";
let filter = "All";
let errors = {};
let form = {
  studentName: "",
  studentId: "",
  equipmentId: "EQ001",
  quantity: "1",
};
let pendingReturn = null;
let toast = "";
let latestTransactionId = "";
const app = document.querySelector("#app");
const equipmentName = (id) =>
  state.equipment.find((e) => e.id === id)?.name || id;
const dateText = (date) =>
  date
    ? new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

function navigate(target) {
  view = target;
  errors = {};
  toast = "";
  pendingReturn = null;
  render();
  window.scrollTo(0, 0);
}
function notify(message) {
  toast = message;
  render();
}

function shell(content) {
  return `<div class="shell"><header class="header"><div class="brand"><span class="brand-mark">LE</span><span><strong>LAB EQUIPMENT</strong><small>Borrowing system</small></span></div><nav aria-label="Main navigation" class="navigation">${[
    ["dashboard", "Dashboard"],
    ["borrow", "Borrow Equipment"],
    ["transactions", "Transactions"],
  ]
    .map(
      ([key, label]) =>
        `<button class="nav-item ${view === key ? "active" : ""}" data-view="${key}" ${view === key ? 'aria-current="page"' : ""}>${label}</button>`,
    )
    .join(
      "",
    )}</nav><div class="custodian" title="Laboratory custodian">TR</div></header>${content}</div>`;
}

function pageHeading(kicker, title, description) {
  return `<div class="page-heading"><div><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${description}</p></div></div>`;
}

function dashboard() {
  const counts = totals(state);
  const stats = [
    ["Total units", counts.total, `${state.equipment.length} equipment types`],
    ["Available", counts.available, "Ready for borrowing"],
    ["Currently borrowed", counts.borrowed, "Units currently on loan"],
  ];
  return shell(
    `${pageHeading("Inventory overview", "Dashboard", "Check equipment quantities before issuing an item.")}<section class="stats" aria-label="Inventory summary">${stats.map(([label, value, help]) => `<article class="stat-card"><div class="stat-top"><span>${label}</span></div><strong>${value}</strong><small>${help}</small></article>`).join("")}</section><section class="panel inventory"><div class="section-heading"><div><h2>Equipment availability</h2><p>Quantities update after each borrowing or return.</p></div><span class="section-count">${state.equipment.length} equipment types</span></div><div class="table-scroll"><table><thead><tr><th>ID</th><th>Equipment</th><th>Available / Total</th><th>Stock level</th><th>Status</th></tr></thead><tbody>${state.equipment
      .map((item) => {
        const available = availableFor(state, item.id);
        return `<tr><td class="id-cell">${item.id}</td><td><strong>${escape(item.name)}</strong></td><td>${available} / ${item.total}</td><td><div class="bar" role="meter" aria-label="${escape(item.name)} stock level" aria-valuemin="0" aria-valuemax="${item.total}" aria-valuenow="${available}"><span style="width:${(available / item.total) * 100}%"></span></div></td><td><span class="stock-chip ${available ? "" : "empty"}">${available ? "In stock" : "Out of stock"}</span></td></tr>`;
      })
      .join(
        "",
      )}</tbody></table></div></section><div class="actions dashboard-actions"><button class="button primary" data-view="borrow">Borrow Equipment</button><button class="button secondary" data-view="transactions">View Transactions</button></div>`,
  );
}

function field(name, label, content, hint = "") {
  return `<div class="field"><label for="${name}">${label}</label>${content}${errors[name] ? `<p class="field-error" id="${name}-error">${escape(errors[name])}</p>` : hint ? `<p class="field-hint">${hint}</p>` : ""}</div>`;
}

function borrowScreen() {
  const item = state.equipment.find((e) => e.id === form.equipmentId);
  return shell(
    `${pageHeading("Borrow equipment", "Borrow Equipment", "Enter the student and equipment details.")}<div class="borrow-layout"><aside class="guide-panel"><div class="guide-orbit"></div><span class="guide-small">LAB / EQUIPMENT</span><div class="guide-copy"><span>Borrowing requests</span><h2>Issue equipment</h2><p>Available stock is checked when you confirm the request.</p></div><div class="guide-bottom">LABORATORY CUSTODIAN</div></aside><section class="panel form-panel"><div class="form-header"><span class="eyebrow">Borrower details</span><h2>New request</h2><p>Enter the details provided by the student.</p></div>${errors.stock ? `<div class="error-banner" role="alert">Request rejected: insufficient stock.</div>` : ""}<form id="borrow-form" novalidate>${field("studentName", "Student name", `<input id="studentName" name="studentName" autocomplete="name" value="${escape(form.studentName)}" ${errors.studentName ? 'aria-invalid="true" aria-describedby="studentName-error"' : ""} placeholder="Enter student name" />`)}${field("studentId", "Student ID", `<input id="studentId" name="studentId" value="${escape(form.studentId)}" ${errors.studentId ? 'aria-invalid="true" aria-describedby="studentId-error"' : ""} placeholder="e.g. 2021-00123" />`)}${field("equipmentId", "Equipment", `<select id="equipmentId" name="equipmentId">${state.equipment.map((e) => `<option value="${e.id}" ${e.id === form.equipmentId ? "selected" : ""}>${escape(e.name)}</option>`).join("")}</select>`, `Available: ${availableFor(state, item.id)}`)}${field("quantity", "Quantity", `<input id="quantity" name="quantity" type="number" min="1" step="1" inputmode="numeric" value="${escape(form.quantity)}" ${errors.quantity ? 'aria-invalid="true" aria-describedby="quantity-error"' : ""} />`)}<div class="actions form-actions"><button class="button primary" type="submit">Confirm Borrow</button><button class="button secondary" type="button" data-view="dashboard">Cancel</button></div></form></section></div>`,
  );
}

function transactionsScreen() {
  const rows = [...state.transactions]
    .reverse()
    .filter((t) => filter === "All" || t.status === filter);
  return shell(
    `${pageHeading("Transaction history", "Transaction Records", "Review borrowing and return activity.")}<div class="records-controls"><div class="filters" role="group" aria-label="Filter transactions">${["All", "Borrowed", "Returned"].map((value) => `<button data-filter="${value}" class="filter ${filter === value ? "active" : ""}" aria-pressed="${filter === value}">${value}</button>`).join("")}</div><span class="records-count">${rows.length} ${rows.length === 1 ? "record" : "records"}</span></div>${toast ? `<div class="toast" role="status"><span class="toast-check">✓</span>${escape(toast)}</div>` : ""}<section class="panel records-panel"><div class="table-scroll"><table class="transactions-table"><thead><tr><th>Transaction</th><th>Student</th><th>Student ID</th><th>Equipment</th><th>Qty</th><th>Borrow date</th><th>Return date</th><th>Status</th><th>Action</th></tr></thead><tbody>${rows.map((t) => `<tr class="${t.id === latestTransactionId ? "new-row" : ""}"><td class="id-cell">${escape(t.id)}</td><td><strong>${escape(t.studentName)}</strong></td><td>${escape(t.studentId)}</td><td>${escape(equipmentName(t.equipmentId))}</td><td>${t.quantity}</td><td>${dateText(t.borrowDate)}</td><td>${dateText(t.returnDate)}</td><td><span class="status-chip ${t.status.toLowerCase()}">${t.status}</span></td><td>${t.status === "Borrowed" ? `<button class="return-button" data-return="${t.id}">Return</button>` : '<button class="return-button" disabled>Returned</button>'}</td></tr>`).join("")}</tbody></table>${!rows.length ? '<div class="empty-state">No transactions match this filter.</div>' : ""}</div></section><div class="below-records"><button class="text-link" data-view="borrow">Borrow equipment</button></div>${pendingReturn ? modal() : ""}`,
  );
}

function modal() {
  const t = state.transactions.find((row) => row.id === pendingReturn);
  return `<div class="modal-backdrop" data-close-modal><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-symbol">↩</div><h2 id="modal-title">Confirm Return</h2><p>Return <strong>${t.quantity} ${escape(equipmentName(t.equipmentId))}</strong> borrowed by <strong>${escape(t.studentName)}</strong> (${t.id})?</p><div class="actions modal-actions"><button class="button primary" data-confirm-return="${t.id}">Confirm Return</button><button class="button secondary" data-cancel-return>Cancel</button></div></div></div>`;
}

function render() {
  app.innerHTML =
    view === "dashboard"
      ? dashboard()
      : view === "borrow"
        ? borrowScreen()
        : transactionsScreen();
}

app.addEventListener("click", (event) => {
  const target = event.target.closest("button");
  if (target?.dataset.view) return navigate(target.dataset.view);
  if (target?.dataset.filter) {
    filter = target.dataset.filter;
    return render();
  }
  if (target?.dataset.return) {
    pendingReturn = target.dataset.return;
    render();
    document.querySelector(".modal-actions .primary")?.focus();
    return;
  }
  if (
    target?.dataset.cancelReturn !== undefined ||
    event.target.hasAttribute("data-close-modal")
  ) {
    pendingReturn = null;
    return render();
  }
  if (target?.dataset.confirmReturn) {
    const result = returnEquipment(state, target.dataset.confirmReturn);
    if (result.error) return notify(result.error);
    state = result.state;
    saveState(state);
    pendingReturn = null;
    const item = equipmentName(result.transaction.equipmentId);
    return notify(
      `${result.transaction.id} returned. ${item} available: ${availableFor(state, result.transaction.equipmentId)}.`,
    );
  }
});

app.addEventListener("input", (event) => {
  if (event.target.form?.id === "borrow-form")
    form[event.target.name] = event.target.value;
});
app.addEventListener("change", (event) => {
  if (event.target.name === "equipmentId") {
    form.equipmentId = event.target.value;
    render();
  }
});
app.addEventListener("submit", (event) => {
  if (event.target.id !== "borrow-form") return;
  event.preventDefault();
  const result = borrow(state, form);
  errors = result.errors;
  if (Object.keys(errors).length) {
    if (errors.quantity?.startsWith("Only")) errors.stock = true;
    render();
    document.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }
  state = result.state;
  saveState(state);
  filter = "All";
  view = "transactions";
  latestTransactionId = result.transaction.id;
  const name = equipmentName(result.transaction.equipmentId);
  form = {
    studentName: "",
    studentId: "",
    equipmentId: "EQ001",
    quantity: "1",
  };
  notify(
    `${result.transaction.id} recorded. ${name} available: ${availableFor(state, result.transaction.equipmentId)}.`,
  );
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && pendingReturn) {
    pendingReturn = null;
    render();
  }
});
render();
