import { beforeEach, describe, expect, it, vi } from "vitest";
import { EMAIL } from "@/data/profile";

const sendMail = vi.fn();
const createTransport = vi.fn(() => ({ sendMail, close: () => {} }));
vi.mock("nodemailer", () => ({ default: { createTransport } }));

const good = { subject: "Our receipts", name: "Ana", email: "ana@example.com", message: "Receipts take hours.", when: "March" };
const load = async (env = true) => {
  vi.resetModules();
  vi.unstubAllEnvs();
  vi.stubEnv("SMTP_USER", env ? "user@example.com" : "");
  vi.stubEnv("SMTP_PASSWORD", env ? "ab cd" : "");
  return (await import("../../api/contact")).default.fetch;
};
const post = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("https://site.test/api/contact", { method: "POST", headers: { host: "site.test", origin: "https://site.test", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });

beforeEach(() => {
  sendMail.mockReset().mockResolvedValue({});
  createTransport.mockClear();
});

describe("contact form", () => {
  it("emails Kien, with replies going to the visitor", async () => {
    const res = await (await load())(post(good));
    expect(res.status).toBe(200);
    const mail = sendMail.mock.calls[0][0];
    expect(mail).toMatchObject({ to: EMAIL, replyTo: { name: "Ana", address: "ana@example.com" }, subject: "Our receipts" });
    expect(mail.text).toBe("Receipts take hours.\n\nWhen: March\nFrom: Ana, ana@example.com");
    expect(createTransport.mock.calls[0]).toMatchObject([{ auth: { pass: "abcd" }, requireTLS: true }]);
  });

  it("keeps line breaks out of the subject and the reply address", async () => {
    const send = await load();
    await send(post({ ...good, subject: "Hi\r\nBcc: x@example.com" }));
    expect(sendMail.mock.calls[0][0].subject).not.toMatch(/[\r\n]/);
    expect((await send(post({ ...good, email: "a@example.com\nBcc: x@example.com" }))).status).toBe(422);
    expect((await send(post({ ...good, email: "a@example.com, b@example.com" }))).status).toBe(422);
  });

  it("names the field that is missing", async () => {
    const res = await (await load())(post({ ...good, message: "  " }));
    expect([res.status, (await res.json()).field]).toEqual([422, "message"]);
  });

  it("drops bots without telling them, and refuses other sites and broken requests", async () => {
    const send = await load();
    expect((await send(post({ ...good, leave_blank: "x" }))).status).toBe(200);
    expect((await send(post(good, { origin: "https://evil.test" }))).status).toBe(403);
    expect((await send(post("{"))).status).toBe(400);
    expect((await send(post("null"))).status).toBe(422);
    expect((await send(post({ ...good, message: "x".repeat(30_000) }))).status).toBe(413);
    expect((await send(new Request("https://site.test/api/contact"))).status).toBe(405);
    expect(sendMail).not.toHaveBeenCalled();
  });

  it("stops after five messages from one visitor", async () => {
    const send = await load();
    const codes: number[] = [];
    for (let i = 0; i < 6; i++) codes.push((await send(post(good, { "x-real-ip": "1.1.1.1" }))).status);
    expect(codes).toEqual([200, 200, 200, 200, 200, 429]);
    expect((await send(post(good, { "x-real-ip": "2.2.2.2" }))).status).toBe(200);
  });

  it("says so when it can’t send", async () => {
    expect((await (await load(false))(post(good))).status).toBe(503);
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    sendMail.mockRejectedValue(Object.assign(new Error("ana@example.com refused"), { code: "EAUTH" }));
    expect((await (await load())(post(good))).status).toBe(502);
    expect(log.mock.calls.flat().join(" ")).not.toContain("ana@");
  });
});
