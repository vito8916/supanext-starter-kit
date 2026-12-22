import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Section({
	id,
	className,
	children,
}: {
	id?: string;
	className?: string;
	children: ReactNode;
}) {
	return (
		<section id={id} className="scroll-mt-4 border-b px-3 sm:px-8">
			<div className={cn("mx-auto max-w-6xl border-x", className)}>{children}</div>
		</section>
	);
}

export function SectionHeading({ title, continuation }: { title: string; continuation: string }) {
	return (
		<h2 className="max-w-3xl font-display text-2xl leading-tight font-medium tracking-[-0.06em] text-balance sm:text-4xl">
			{title} <span className="text-muted-foreground">{continuation}</span>
		</h2>
	);
}
