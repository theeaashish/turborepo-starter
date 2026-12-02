import { describe, it, expect, vi, beforeEach } from "vitest";

describe("getWebEnv", () => {
  beforeEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("rejects an empty NODE_ENV", async () => {
    vi.stubEnv("NODE_ENV", "");
    const { getWebEnv } = await import("./web");
    expect(() => getWebEnv()).toThrow();
  });

  it("defaults NODE_ENV to development when undefined", async () => {
    vi.stubEnv("NODE_ENV", undefined);
    const { getWebEnv } = await import("./web");
    const env = getWebEnv();
    expect(env.NODE_ENV).toBe("development");
  });

  it("accepts valid NEXT_PUBLIC_API_URL", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_API_URL", "https://api.example.com");
    const { getWebEnv } = await import("./web");
    const env = getWebEnv();
    expect(env.NEXT_PUBLIC_API_URL).toBe("https://api.example.com");
  });

  it("throws on invalid NEXT_PUBLIC_API_URL", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_API_URL", "not-a-url");
    const { getWebEnv } = await import("./web");
    expect(() => getWebEnv()).toThrow();
  });
});
