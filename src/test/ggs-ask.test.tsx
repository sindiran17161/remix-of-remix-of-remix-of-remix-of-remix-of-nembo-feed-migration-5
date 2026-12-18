import { describe, expect, it } from "vitest";
import { ggsAsk, ggsMemes } from "@/routes/index";

describe("GGS ask slide", () => {
  it("asks which treatment and points to the website", () => {
    expect(ggsAsk.title.join(" ")).toBe("Kalian mau treatment apa?");
    expect(ggsAsk.site).toBe("www.nempogarut.com");
  });

  it("only offers treatments that are in the promo price list", () => {
    const priced = ggsMemes.flatMap((slide) => slide.offers.map((offer) => offer.name.toLowerCase()));
    expect(ggsAsk.options.map((option) => option.toLowerCase()).sort()).toEqual([...priced].sort());
  });
});
