// @vitest-environment happy-dom
/**
 * DOM pins for the acceptable-use gate's "reviewed" flag (DBT-317).
 *
 * Accept is enabled by scrolling to the bottom, or by the body having nothing
 * to scroll. The defect: "nothing to scroll" was measured once on mount, and
 * inside the Cribl app iframe the viewport settles AFTER mount - the body was
 * scrollable when measured, fit a moment later, and with no scrollbar no
 * scroll event ever came, so Accept stayed disabled for good.
 *
 * happy-dom does no layout, so the body's scrollHeight/clientHeight are
 * stubbed on the prototype (read only for .aua-body) from mutable values the
 * test changes to simulate the iframe growing. ResizeObserver is replaced by a
 * fake whose callback the test fires.
 */

import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { AuaGate } from "./aua-gate";

const layout = { scrollHeight: 0, clientHeight: 0 };
const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
let observers: FakeResizeObserver[] = [];
const realResizeObserver = globalThis.ResizeObserver;

class FakeResizeObserver {
  constructor(private readonly callback: () => void) {
    observers.push(this);
  }
  observe() {}
  unobserve() {}
  disconnect() {
    observers = observers.filter((o) => o !== this);
  }
  fire() {
    this.callback();
  }
}

beforeEach(() => {
  observers = [];
  for (const key of ["scrollHeight", "clientHeight"] as const) {
    Object.defineProperty(proto, key, {
      configurable: true,
      get(this: HTMLElement) {
        return this.classList.contains("aua-body") ? layout[key] : 0;
      },
    });
  }
  (globalThis as { ResizeObserver: unknown }).ResizeObserver =
    FakeResizeObserver;
});

afterEach(() => {
  cleanup();
  delete proto.scrollHeight;
  delete proto.clientHeight;
  (globalThis as { ResizeObserver: unknown }).ResizeObserver =
    realResizeObserver;
});

const accept = () => screen.getByRole("button", { name: "I Accept" });

describe("AuaGate reviewed flag", () => {
  it("keeps Accept disabled while the body still has text below the fold", () => {
    layout.scrollHeight = 900;
    layout.clientHeight = 300;
    render(<AuaGate onAccept={() => {}} />);
    expect(accept()).toHaveProperty("disabled", true);
    expect(screen.getByText("Scroll to the bottom to continue.")).toBeTruthy();
  });

  it("enables Accept on mount when the body already fits", () => {
    layout.scrollHeight = 600;
    layout.clientHeight = 600;
    render(<AuaGate onAccept={() => {}} />);
    expect(accept()).toHaveProperty("disabled", false);
  });

  it("enables Accept when the body stops scrolling after mount (iframe grows)", () => {
    layout.scrollHeight = 900;
    layout.clientHeight = 300;
    render(<AuaGate onAccept={() => {}} />);
    expect(accept()).toHaveProperty("disabled", true);

    layout.clientHeight = 900;
    act(() => {
      for (const o of observers) o.fire();
    });
    expect(accept()).toHaveProperty("disabled", false);
    expect(screen.getByText("You have reviewed the agreement.")).toBeTruthy();
  });

  it("enables Accept on a window resize when no ResizeObserver exists", () => {
    (globalThis as { ResizeObserver: unknown }).ResizeObserver = undefined;
    layout.scrollHeight = 900;
    layout.clientHeight = 300;
    render(<AuaGate onAccept={() => {}} />);
    expect(accept()).toHaveProperty("disabled", true);

    layout.clientHeight = 900;
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });
    expect(accept()).toHaveProperty("disabled", false);
  });
});
