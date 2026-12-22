const MAX_SLUG_LENGTH = 50;

function randomSuffix() {
    return crypto.randomUUID().slice(0, 8);
}

/** Names without Latin letters or digits have nothing to build a slug from, so they get a random one. */
export function createProjectSlug(name: string): string {
    const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .slice(0, MAX_SLUG_LENGTH)
        .replace(/^-|-$/g, "");

    return slug.length >= 2 ? slug : randomSuffix();
}

export function createAlternativeSlug(slug: string): string {
    const suffix = `-${randomSuffix()}`;
    return slug.slice(0, MAX_SLUG_LENGTH - suffix.length).replace(/-$/, "") + suffix;
}

export function isProjectSlugTaken(error: { code?: string; message?: string }): boolean {
    return error.code === "23505" && Boolean(error.message?.includes("projects_org_slug_key"));
}
