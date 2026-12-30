import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("AUREL standalone", () => {
  it("renders homepage at root", () => {
    window.history.pushState({}, "", "/");
    render(<App />);
    expect(screen.getAllByText(/Timeless Smiles/i).length).toBeGreaterThan(0);
  });
  it("renders design system at /design-system", () => {
    window.history.pushState({}, "", "/design-system");
    render(<App />);
    expect(document.body.textContent).toMatch(/Design System|Brand Identity/i);
  });
});

describe("AUREL complete website routes", () => {
  const cases: [string, RegExp][] = [
    ["/about", /calmer kind/i], ["/services", /Treatments/i],
    ["/services/dental-implants", /Dental Implants/i],
    ["/doctors", /hands behind/i], ["/doctors/specialist-cosmetic", /Cosmetic Dentistry/i],
    ["/gallery", /Smile Gallery/i], ["/technology", /Precision you/i],
    ["/reviews", /Words we will/i], ["/journal", /considered care/i],
    ["/journal/implants-what-to-expect", /honestly expect/i],
    ["/contact", /conversation/i], ["/book-appointment", /Select treatment/i],
    ["/admin", /Dashboard/i], ["/admin/appointments", /Appointments/i],
    ["/privacy", /Privacy/i], ["/no-such-page", /elsewhere/i],
  ];
  cases.forEach(([route, text]) => {
    it(`renders ${route}`, () => {
      window.history.pushState({}, "", route);
      render(<App />);
      expect(document.body.textContent).toMatch(text);
    });
  });
});
