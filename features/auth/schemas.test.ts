import { describe, expect, it } from "vitest";

import { emailCodeSchema } from "./schemas";

const request = { email: "person@example.com", type: "email" };

describe("emailCodeSchema", () => {
	it("accepts a pasted code with spaces around or inside it", () => {
		expect(emailCodeSchema.parse({ ...request, code: " 012 345 " }).code).toBe("012345");
	});

	it.each(["", "12345", "1234567", "12a456"])("rejects %j", (code) => {
		expect(emailCodeSchema.safeParse({ ...request, code }).success).toBe(false);
	});
});
