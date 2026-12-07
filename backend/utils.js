import crypto from "node:crypto";
import { clientIp } from "./clientIp.js";
import { KEY_LENGTH } from "./config";

// ---- Client IP resolution -------------------------------------------------
// The ez standard rule in clientIp.js: TRUSTED_PROXIES (default private) names
// the peers whose X-Forwarded-For is read, walked from the right.
export const getClientIp = (request, server) => clientIp(request, server) ?? "unknown";

// ---- Key generation ---------------------------------------------------------

export const generateKey = () => crypto.randomBytes(KEY_LENGTH).toString("hex");

// bun:sqlite surfaces constraint errors with code SQLITE_CONSTRAINT_*; also
// match the message form in case the code is missing in some versions.
export const isUniqueViolation = (error) =>
	error?.code === "SQLITE_CONSTRAINT_UNIQUE" ||
	/UNIQUE constraint failed/i.test(error?.message ?? "");

// ---- Password hashing -------------------------------------------------------
// Argon2id via Bun.password. The stored value is a self-contained PHC string
// (salt + params + hash), and Bun's verify() re-derives parameters from it, so
// future cost bumps never orphan existing hashes. Constant-time by design.

export const hashPassword = (password) =>
	Bun.password.hash(password, { algorithm: "argon2id" });

export const verifyPassword = (password, stored) =>
	Bun.password.verify(password, stored);
