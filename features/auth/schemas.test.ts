import { describe, expect, it } from "vitest";

import { verifyEmailSchema } from "./schemas";

const email = "person@example.com";

describe("verifyEmailSchema", () => {
	it("accepts a pasted code with spaces around or inside it", () => {
		expect(verifyEmailSchema.parse({ email, code: " 012 345 " }).code).toBe("012345");
	});

	it.each(["", "12345", "1234567", "12a456"])("rejects %j", (code) => {
		expect(verifyEmailSchema.safeParse({ email, code }).success).toBe(false);
	});
});
