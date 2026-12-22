"use client";

import { usePathname } from "next/navigation";

import { useOrg } from "@/contexts/org-context";

export function OrgHeader() {
	const pathname = usePathname();
	const org = useOrg();

	return (
		<span className="truncate text-sm font-medium">
			{pathname.includes("/settings") ? "Settings" : org.name}
		</span>
	);
}
