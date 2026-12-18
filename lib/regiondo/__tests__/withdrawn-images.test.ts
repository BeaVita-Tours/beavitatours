import { describe, expect, it } from "vitest";

import { isWithdrawnImage } from "../withdrawn-images";

const base = "https://cdn.regiondo.net/media/catalog/product/b/i/";

describe("isWithdrawnImage", () => {
  it("matches every crop of a withdrawn photo", () => {
    for (const name of [
      "big-ticket-image-6a035b0dbb9e9776032147-cropped600-400.jpeg",
      "big-ticket-image-6a035b0dbb9e9776032147-cropped600-400-dpl-6a5b919ad9121_18.jpeg",
      "big-ticket-image-6a035b0dbb9e9776032147-thumbnail-360x240.jpeg",
    ]) {
      expect(isWithdrawnImage(base + name)).toBe(true);
    }
  });

  it("leaves other photos alone", () => {
    expect(isWithdrawnImage(base + "big-ticket-image-6a035af010af9501278284-cropped600-400.jpg")).toBe(false);
    expect(isWithdrawnImage(null)).toBe(false);
    expect(isWithdrawnImage("")).toBe(false);
  });
});
