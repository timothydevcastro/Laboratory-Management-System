export const INITIAL_EQUIPMENT = [
  { id: "EQ001", name: "Keyboard", total: 10 },
  { id: "EQ002", name: "Mouse", total: 15 },
  { id: "EQ003", name: "HDMI Cable", total: 5 },
  { id: "EQ004", name: "Projector", total: 3 },
  { id: "EQ005", name: "Headset", total: 8 },
];

export const INITIAL_TRANSACTIONS = [
  {
    id: "TXN-001",
    studentName: "Juan Reyes",
    studentId: "2021-00456",
    equipmentId: "EQ002",
    quantity: 1,
    borrowDate: "2026-11-27",
    returnDate: "2026-11-27",
    status: "Returned",
  },
  {
    id: "TXN-002",
    studentName: "Ana Cruz",
    studentId: "2022-00789",
    equipmentId: "EQ003",
    quantity: 1,
    borrowDate: "2026-11-28",
    returnDate: null,
    status: "Borrowed",
  },
];

const KEY = "lab-equipment-borrowing-v1";
const clone = (value) => JSON.parse(JSON.stringify(value));
export const initialState = () => ({
  equipment: clone(INITIAL_EQUIPMENT),
  transactions: clone(INITIAL_TRANSACTIONS),
});

export function loadState(storage = localStorage) {
  try {
    const saved = JSON.parse(storage.getItem(KEY));
    if (
      saved &&
      Array.isArray(saved.equipment) &&
      Array.isArray(saved.transactions)
    )
      return saved;
  } catch {
    /* A damaged save falls back to the initial records. */
  }
  return initialState();
}

export function saveState(state, storage = localStorage) {
  storage.setItem(KEY, JSON.stringify(state));
}

export function availableFor(state, equipmentId) {
  const item = state.equipment.find((e) => e.id === equipmentId);
  if (!item) return 0;
  const borrowed = state.transactions
    .filter((t) => t.equipmentId === equipmentId && t.status === "Borrowed")
    .reduce((sum, t) => sum + t.quantity, 0);
  return item.total - borrowed;
}

export function totals(state) {
  const total = state.equipment.reduce((sum, e) => sum + e.total, 0);
  const available = state.equipment.reduce(
    (sum, e) => sum + availableFor(state, e.id),
    0,
  );
  return { total, available, borrowed: total - available };
}

export function borrow(state, values, date = today()) {
  const studentName = String(values.studentName || "").trim();
  const studentId = String(values.studentId || "").trim();
  const equipmentId = String(values.equipmentId || "");
  const rawQuantity = String(values.quantity ?? "").trim();
  const quantity = Number(rawQuantity);
  const errors = {};
  if (!studentName) errors.studentName = "Student name is required.";
  if (!studentId) errors.studentId = "Student ID is required.";
  if (!state.equipment.some((e) => e.id === equipmentId))
    errors.equipmentId = "Select equipment.";
  if (!rawQuantity || !Number.isSafeInteger(quantity) || quantity <= 0)
    errors.quantity = "Enter a whole number greater than zero.";
  else if (!errors.equipmentId && quantity > availableFor(state, equipmentId))
    errors.quantity = `Only ${availableFor(state, equipmentId)} available.`;
  if (Object.keys(errors).length) return { state, errors };
  const nextNumber =
    Math.max(
      0,
      ...state.transactions.map((t) =>
        Number(t.id.match(/^TXN-(\d+)$/)?.[1] || 0),
      ),
    ) + 1;
  const transaction = {
    id: `TXN-${String(nextNumber).padStart(3, "0")}`,
    studentName,
    studentId,
    equipmentId,
    quantity,
    borrowDate: date,
    returnDate: null,
    status: "Borrowed",
  };
  return {
    state: { ...state, transactions: [...state.transactions, transaction] },
    transaction,
    errors: {},
  };
}

export function returnEquipment(state, transactionId, date = today()) {
  const transaction = state.transactions.find((t) => t.id === transactionId);
  if (!transaction) return { state, error: "Transaction not found." };
  if (transaction.status === "Returned")
    return { state, error: "This equipment has already been returned." };
  const item = state.equipment.find((e) => e.id === transaction.equipmentId);
  if (!item || availableFor(state, item.id) + transaction.quantity > item.total)
    return { state, error: "Stock could not be restored." };
  return {
    state: {
      ...state,
      transactions: state.transactions.map((t) =>
        t.id === transactionId
          ? { ...t, status: "Returned", returnDate: date }
          : t,
      ),
    },
    transaction,
  };
}

export function today() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}
