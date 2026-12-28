import assert from "node:assert/strict";
import { test } from "node:test";
import { guardSocketTypeOfService } from "./socket-guard.ts";

test("a throwing setTypeOfService no longer escapes", () => {
  const proto = { setTypeOfService() { throw Object.assign(new Error("setTypeOfService EINVAL"), { code: "EINVAL" }); } };
  guardSocketTypeOfService(proto as never);
  const socket = Object.create(proto);
  assert.equal(socket.setTypeOfService(0), socket);
  guardSocketTypeOfService(proto as never);
  assert.equal(socket.setTypeOfService(0), socket);
});

test("a working setTypeOfService keeps its result", () => {
  const proto = { setTypeOfService(value: number) { return `tos:${value}`; } };
  guardSocketTypeOfService(proto as never);
  assert.equal(proto.setTypeOfService(8), "tos:8");
});
