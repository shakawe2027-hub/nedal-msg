import { expect, it } from "vitest";
import { correspondenceSummary } from "./msg";
it("shows the last issued outgoing number rather than row count or array position", () => {
  expect(correspondenceSummary([], [{ serial: 9 }, { serial: 3 }]).lastOutgoing).toBe(9);
});
it("shows the number of incoming records", () => {
  expect(correspondenceSummary([{ serial: 1 }, { serial: 4 }, { serial: 7 }], []).incomingCount).toBe(3);
});
it("shows no issued number when outgoing is empty", () => {
  expect(correspondenceSummary([], []).lastOutgoing).toBe("—");
});