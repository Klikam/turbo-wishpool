import { describe, expect, it } from "vitest";

import { getGiftThumbnail } from "./thumbnail";

describe("getGiftThumbnail", () => {
  it("resizes an https image through the Next image optimizer", () => {
    const thumbnail = getGiftThumbnail("https://shop.com/photo.jpg?a=1&b=2");

    expect(thumbnail?.src).toBe(
      "/_next/image?url=https%3A%2F%2Fshop.com%2Fphoto.jpg%3Fa%3D1%26b%3D2&w=384&q=75",
    );
    expect(thumbnail?.srcSet).toContain("w=384&q=75 1x");
    expect(thumbnail?.srcSet).toContain("w=750&q=75 2x");
  });

  it("leaves other protocols to show the original image", () => {
    expect(getGiftThumbnail("http://shop.com/photo.jpg")).toBeUndefined();
  });
});
