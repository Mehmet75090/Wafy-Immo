import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import MentionsLegales from "@/pages/MentionsLegales";

vi.mock("@/components/FooterSection", () => ({ default: () => <div /> }));

describe("mentions légales", () => {
  it("affiche les coordonnées MYCELIACORE sans téléphone", () => {
    const { container } = render(
      <MemoryRouter>
        <MentionsLegales />
      </MemoryRouter>,
    );

    expect(screen.getByText("MYCELIACORE")).toBeInTheDocument();
    expect(screen.getByText("100 000 MAD")).toBeInTheDocument();
    expect(screen.getByText("659623 — Tribunal de Commerce de Casablanca")).toBeInTheDocument();
    expect(screen.getByText("003629582000095")).toBeInTheDocument();
    expect(screen.getByText("M. Mohammed Ait Addi, gérant")).toBeInTheDocument();
    expect(container.textContent).toContain("Technopark Casablanca");
    expect(container.textContent).toContain("B312 Route de Nouaceur");
    expect(screen.queryByText("Téléphone")).not.toBeInTheDocument();
    expect(screen.queryByText(/0802 08 08 08|\+212 708 231 845/)).not.toBeInTheDocument();
    expect(container.querySelector('a[href^="tel:"]')).toBeNull();
    expect(container.textContent).not.toContain("BIRDEV");
  });
});
