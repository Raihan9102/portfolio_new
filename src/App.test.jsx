import { render, screen, fireEvent, waitFor, cleanup } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import App from "./App";

describe("Portfolio Antislop & Accessibility Suite", () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = "";
    document.documentElement.lang = "en";
  });

  afterEach(() => {
    cleanup();
  });

  it("renders semantic landmarks, single h1, and skip link without errors", () => {
    render(<App />);
    expect(screen.getByRole("banner")).toBeTruthy();
    expect(screen.getByRole("navigation", { name: /primary/i })).toBeTruthy();
    expect(screen.getByRole("main")).toBeTruthy();
    expect(screen.getByRole("contentinfo")).toBeTruthy();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(/skip to main content/i)).toBeTruthy();
  });

  it("toggles language EN <-> ID and updates html lang attribute", () => {
    render(<App />);
    const idButtons = screen.getAllByRole("button", { name: "ID" });
    fireEvent.click(idButtons[0]);
    expect(document.documentElement.lang).toBe("id");
    expect(screen.getByText(/Latar Belakang & Pendekatan Rekayasa/i)).toBeTruthy();

    const enButtons = screen.getAllByRole("button", { name: "EN" });
    fireEvent.click(enButtons[0]);
    expect(document.documentElement.lang).toBe("en");
  });

  it("toggles light and dark theme cleanly", () => {
    render(<App />);
    const themeBtns = screen.getAllByRole("button", {
      name: /switch to dark mode/i,
    });
    fireEvent.click(themeBtns[0]);
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    const lightBtns = screen.getAllByRole("button", {
      name: /switch to light mode/i,
    });
    fireEvent.click(lightBtns[0]);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("switches experience tabs, filters projects, and closes modal via Escape", () => {
    render(<App />);
    const orgTab = screen.getByRole("tab", {
      name: /Laboratory & Organizations/i,
    });
    fireEvent.click(orgTab);
    expect(screen.getByText("MBC Laboratory")).toBeTruthy();

    const iotFilter = screen.getByRole("button", { name: /Embedded IoT/i });
    fireEvent.click(iotFilter);
    expect(
      screen.getByText(/ESP32 Smart Navigation Aid for the Visually Impaired/i),
    ).toBeTruthy();

    const inspectButtons = screen.getAllByRole("button", {
      name: /Inspect Case Study/i,
    });
    fireEvent.click(inspectButtons[0]);
    expect(screen.getByRole("dialog")).toBeTruthy();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("inspects skill capabilities on button click and validates contact form", async () => {
    render(<App />);
    const k8sSkill = screen.getByRole("button", { name: "Kubernetes (K3s)" });
    fireEvent.click(k8sSkill);
    expect(
      screen.getByText(/Multi-namespace isolation, RollingUpdate deployments/i),
    ).toBeTruthy();

    const submitBtn = screen.getByRole("button", { name: /Send Message/i });
    fireEvent.click(submitBtn);
    expect(screen.getByRole("alert")).toBeTruthy();

    globalThis.fetch = vi.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve({}) }),
    );

    fireEvent.change(screen.getByLabelText(/Your Full Name/i), {
      target: { value: "Raka Pratama" },
    });
    fireEvent.change(screen.getByLabelText(/Your Email Address/i), {
      target: { value: "raka@telkom.co.id" },
    });
    fireEvent.change(screen.getByLabelText(/Subject \/ Role/i), {
      target: { value: "DevOps Engineer Role" },
    });
    fireEvent.change(screen.getByLabelText(/Message \*/i), {
      target: { value: "Let us schedule a technical interview." },
    });

    fireEvent.click(submitBtn);
    await waitFor(() => {
      expect(screen.getByRole("status")).toBeTruthy();
    });
  });
});
