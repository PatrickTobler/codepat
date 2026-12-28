// Node 24.21+ and 26 let undici call `socket.setTypeOfService()` on every
// request; on macOS the call throws EINVAL once the peer has reset the
// socket, and the throw escapes undici's write path as an uncaught exception
// that kills the process (nodejs/node#65529 is the sibling setKeepAlive bug).
// A failed TOS hint is harmless, so swallow it and let the request fail or
// retry on its own.
import { Socket } from "node:net";

type SetTypeOfService = (this: Socket, ...args: unknown[]) => Socket;

export function guardSocketTypeOfService(proto: { setTypeOfService?: SetTypeOfService } = Socket.prototype as never): void {
  const original = proto.setTypeOfService;
  if (!original || (original as { guarded?: boolean }).guarded) return;
  const guarded: SetTypeOfService = function (this: Socket, ...args) {
    try {
      return original.apply(this, args);
    } catch {
      return this;
    }
  };
  (guarded as { guarded?: boolean }).guarded = true;
  proto.setTypeOfService = guarded;
}

guardSocketTypeOfService();
