import Fastify from "fastify";
import { afterEach, describe, expect, it } from "vitest";
import { buildApiApp } from "./index";
import { buildDemoApp } from "./demo";

const apps: Array<ReturnType<typeof Fastify>> = [];

afterEach(async () => {
  await Promise.all(apps.splice(0).map((app) => app.close()));
});

describe("API health", () => {
  it("returns the production API health status and service name", async () => {
    const app = await buildApiApp({ env: { NODE_ENV: "test" }, logger: false });
    apps.push(app);

    const response = await app.inject({ method: "GET", url: "/health" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      status: "ok",
      service: "open-bpo-api"
    });
  });

  it("returns the demo API health status and service name", async () => {
    const app = await buildDemoApp({ env: { NODE_ENV: "test" } });
    apps.push(app);

    const response = await app.inject({ method: "GET", url: "/health" });

    expect(response.statusCode).toBe(200);
    expect(response.json()).toEqual({
      status: "ok",
      service: "open-bpo-demo-api"
    });
  });
});
