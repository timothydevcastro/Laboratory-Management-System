import test from "node:test";
import assert from "node:assert/strict";
import {
  initialState,
  availableFor,
  totals,
  borrow,
  returnEquipment,
  saveState,
  loadState,
} from "../src/store.js";

test("initial records match the prototype state", () => {
  const state = initialState();
  assert.deepEqual(totals(state), { total: 41, available: 40, borrowed: 1 });
  assert.equal(availableFor(state, "EQ003"), 4);
});

test("TC-01 and TC-03: borrowing two keyboards and returning them updates stock once", () => {
  const start = initialState();
  const result = borrow(
    start,
    {
      studentName: "Maria Santos",
      studentId: "2021-00123",
      equipmentId: "EQ001",
      quantity: "2",
    },
    "2026-11-28",
  );
  assert.equal(result.transaction.id, "TXN-003");
  assert.equal(availableFor(result.state, "EQ001"), 8);
  assert.equal(totals(result.state).available, 38);
  const returned = returnEquipment(result.state, "TXN-003", "2026-11-28");
  assert.equal(availableFor(returned.state, "EQ001"), 10);
  assert.equal(returned.state.transactions.at(-1).status, "Returned");
  assert.equal(returned.state.transactions.at(-1).returnDate, "2026-11-28");
  assert.equal(totals(returned.state).available, 40);
  assert.equal(
    returnEquipment(returned.state, "TXN-003").error,
    "This equipment has already been returned.",
  );
});

test("TC-02 and TC-04: invalid requests do not change records", () => {
  const state = initialState();
  const base = {
    studentName: "Maria Santos",
    studentId: "2021-00123",
    equipmentId: "EQ002",
    quantity: "20",
  };
  const stock = borrow(state, base);
  assert.equal(stock.errors.quantity, "Only 15 available.");
  assert.equal(stock.state, state);
  assert.equal(
    borrow(state, { ...base, studentName: "", quantity: "1" }).errors
      .studentName,
    "Student name is required.",
  );
  for (const quantity of ["", "0", "-1", "1.5", "abc"])
    assert.match(
      borrow(state, { ...base, quantity }).errors.quantity,
      /whole number/,
    );
  assert.equal(state.transactions.length, 2);
});

test("saved transactions survive a reload", () => {
  const memory = new Map();
  const storage = {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, value),
  };
  const state = borrow(initialState(), {
    studentName: "Maria Santos",
    studentId: "2021-00123",
    equipmentId: "EQ001",
    quantity: "2",
  }).state;
  saveState(state, storage);
  assert.deepEqual(loadState(storage), state);
});
