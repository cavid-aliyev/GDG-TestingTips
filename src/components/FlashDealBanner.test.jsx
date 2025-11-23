import React from "react";
import {afterEach, describe, expect, it, vi} from "vitest";
import {cleanup, fireEvent, render, within,} from "@testing-library/react";
import {computeUrgency, FlashDealBanner} from "./FlashDealBanner.jsx";

describe("computeUrgency", () => {
  const fixedNow = new Date("2025-01-01T10:00:00Z");

  it("returns low urgency for deals over 12h away", () => {
    const in24h = new Date(fixedNow.getTime() + 24 * 60 * 60 * 1000);
    const result = computeUrgency(in24h.toISOString(), fixedNow);

    expect(result.level).toBe("low");
    expect(result.label).toBe("Just launched");
  });

  it("returns medium urgency for deals within 12h", () => {
    const in6h = new Date(fixedNow.getTime() + 6 * 60 * 60 * 1000);
    const result = computeUrgency(in6h.toISOString(), fixedNow);

    expect(result.level).toBe("medium");
    expect(result.label).toBe("Expiring soon");
  });

  it("returns high urgency for deals within 2h", () => {
    const in1h = new Date(fixedNow.getTime() + 1 * 60 * 60 * 1000);
    const result = computeUrgency(in1h.toISOString(), fixedNow);

    expect(result.level).toBe("high");
    expect(result.label).toBe("Last chance");
  });

  it("returns high urgency for deals within 2h", () => {
    const in1h = new Date(fixedNow.getTime() - 1 * 60 * 60 * 1000);
    const result = computeUrgency(in1h.toISOString(), fixedNow);

    expect(result.level).toBe("expired");
    expect(result.label).toBe("Offer ended");
  });


});

describe("<FlashDealBanner />", () => {
  afterEach(() => {
    cleanup();
  });

  const baseProps = {
    title: "Legendary Welcome Bonus",
    description:
      "Boost your first deposits with a stacked bonus and free spins.",
    expiresAt: new Date(Date.now() + 3 * 60 * 60 * 1000).toISOString(),
    bonusPercent: 200,
  };

  it("renders title, description and bonus percent", () => {
    const { container } = render(<FlashDealBanner {...baseProps} />);
    const banner = within(container);

    expect(banner.getByText("Legendary Welcome Bonus")).toBeInTheDocument();

    expect(banner.getByText(/Boost your first deposits/i)).toBeInTheDocument();

    expect(banner.getByTestId("bonus-pill")).toHaveTextContent("200%");
  });

  it("disables CTA when deal is expired", () => {
    const past = new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString();

    const { container } = render(
      <FlashDealBanner {...baseProps} expiresAt={past} />
    );

    const banner = within(container);
    const cta = banner.getByTestId("cta-button");
    expect(cta).toBeDisabled();
    expect(cta).toHaveTextContent("Offer ended");
  });

  it("calls onCtaClick when CTA is pressed and not expired", () => {
    const handleClick = vi.fn();

    const { container } = render(
      <FlashDealBanner {...baseProps} onCtaClick={handleClick} />
    );

    const banner = within(container);
    const cta = banner.getByTestId("cta-button");
    fireEvent.click(cta);

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("shows correct urgency label based on time", () => {
    const in1h = new Date(Date.now() + 1 * 60 * 60 * 1000).toISOString();

    const { container } = render(
      <FlashDealBanner {...baseProps} expiresAt={in1h} />
    );

    const banner = within(container);
    const pill = banner.getByTestId("urgency-pill");
    expect(pill).toHaveTextContent("Last chance");
  });
});
