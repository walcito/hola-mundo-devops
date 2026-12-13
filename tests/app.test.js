const request = require("supertest");
const app = require("../src/app");

describe("Aplicación Hola Mundo", () => {
  test("GET / responde 200 con el mensaje Hola Mundo", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain("Hola Mundo");
  });

  test("GET /health responde 200 con status ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ status: "ok" });
  });

  test("GET /no-existe responde 404", async () => {
    const res = await request(app).get("/no-existe");
    expect(res.statusCode).toBe(404);
  });
});
