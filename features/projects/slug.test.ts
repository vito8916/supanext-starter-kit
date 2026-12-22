import { describe, expect, it } from "vitest";
import { createAlternativeSlug, createProjectSlug, isProjectSlugTaken } from "./slug";
import { createProjectInputSchema } from "./schemas";

const slugField = createProjectInputSchema.shape.slug;

describe("createProjectSlug", () => {
    it("builds a readable slug from the name", () => {
        expect(createProjectSlug("  Website Relaunch! 2027 ")).toBe("website-relaunch-2027");
    });

    it.each(["a".repeat(120), `${"a".repeat(49)} b`, `!${"a".repeat(60)}`, "日本語", "é1", "--"])(
        "always gives a valid slug for %s",
        (name) => {
            expect(slugField.safeParse(createProjectSlug(name)).success).toBe(true);
        }
    );
});

describe("createAlternativeSlug", () => {
    it.each(["website", "a".repeat(50), `${"a".repeat(40)}-bcdef`])("keeps %s valid and makes it different", (slug) => {
        const alternative = createAlternativeSlug(slug);
        expect(slugField.safeParse(alternative).success).toBe(true);
        expect(alternative).not.toBe(slug);
        expect(createAlternativeSlug(slug)).not.toBe(alternative);
    });
});

describe("isProjectSlugTaken", () => {
    it("ignores other unique constraints", () => {
        const message = (constraint: string) => `duplicate key value violates unique constraint "${constraint}"`;
        expect(isProjectSlugTaken({ code: "23505", message: message("projects_org_slug_key") })).toBe(true);
        expect(isProjectSlugTaken({ code: "23505", message: message("projects_pkey") })).toBe(false);
    });
});
