import Link from "next/link";
import { Suspense } from "react";

import { AuthButton } from "@/components/marketing/auth-button";
import { EnvVarWarning } from "@/components/marketing/env-var-warning";
import SupaNextLogo from "@/components/supanext-logo";
import { siteConfig } from "@/lib/site-config";
import { hasEnvVars } from "@/lib/utils";

const sections = [
	{ href: "/#included", label: "What's included" },
	{ href: "/#roles", label: "Roles" },
	{ href: "/#code", label: "Code" },
	{ href: "/#open-source", label: "Open source" },
	{ href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
	return (
		<header className="mt-3 border-y px-3 sm:mt-8 sm:px-8">
			<nav className="mx-auto flex h-16 max-w-6xl items-center gap-10 border-x px-3 sm:px-4">
				<Link href="/" className="flex items-center gap-2 font-display text-lg font-medium tracking-[-0.06em]">
					<SupaNextLogo className="h-6 w-auto" />
					{siteConfig.shortName}
				</Link>

				<div className="hidden items-center gap-7 lg:flex">
					{sections.map((section) => (
						<Link
							key={section.href}
							href={section.href}
							className="transition-colors hover:text-muted-foreground"
						>
							{section.label}
						</Link>
					))}
				</div>

				<div className="ml-auto">
					{hasEnvVars ? (
						<Suspense fallback={<div className="h-8 w-32 animate-pulse rounded-md bg-muted" />}>
							<AuthButton />
						</Suspense>
					) : (
						<EnvVarWarning />
					)}
				</div>
			</nav>
		</header>
	);
}
