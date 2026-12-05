import { describe, expect, it } from "vitest";
import { validateClipDuration } from "./videoAnalytics";
describe("Short-video limit", () => {
  it("accepts a clip at the 15-second limit", () => expect(validateClipDuration(15)).toBe(true));
  it("rejects clips longer than 15 seconds", () => expect(validateClipDuration(15.01)).toBe(false));
  it("rejects invalid or empty video durations", () => {
    expect(validateClipDuration(0)).toBe(false);
    expect(validateClipDuration(NaN)).toBe(false);
  });
});
