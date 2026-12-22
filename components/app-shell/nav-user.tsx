"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Bell, ChevronsUpDown, LogOut, UserRoundCog } from "lucide-react";

import ProfilePicture from "@/components/app-shell/profile-picture";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar";
import { signOutAction } from "@/features/auth/actions";
import type { Profile } from "@/features/profiles/schemas";
import { settingsPath } from "@/features/settings/config/settings-nav";
import { capitalizeText } from "@/lib/utils";

export function NavUser({ profile }: { profile: Profile }) {
	const { orgSlug } = useParams<{ orgSlug: string }>();
	const { isMobile } = useSidebar();

	return (
		<SidebarMenu>
			<SidebarMenuItem>
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent">
							<AccountSummary profile={profile} />
							<ChevronsUpDown />
						</SidebarMenuButton>
					</DropdownMenuTrigger>
					<DropdownMenuContent side={isMobile ? "top" : "right"} align="end" className="w-60">
						<div className="flex items-center gap-2 p-1.5 text-sm">
							<AccountSummary profile={profile} />
						</div>
						<DropdownMenuSeparator />
						<DropdownMenuItem asChild>
							<Link href={settingsPath(orgSlug, "account")}>
								<UserRoundCog />
								Settings
							</Link>
						</DropdownMenuItem>
						<DropdownMenuItem asChild>
							<Link href={settingsPath(orgSlug, "notifications")}>
								<Bell />
								Notifications
							</Link>
						</DropdownMenuItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem onSelect={() => signOutAction()}>
							<LogOut />
							Log out
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</SidebarMenuItem>
		</SidebarMenu>
	);
}

function AccountSummary({ profile }: { profile: Profile }) {
	return (
		<>
			<ProfilePicture
				fullName={profile.fullName ?? ""}
				avatarUrl={profile.avatarUrl ?? ""}
				className="size-8 rounded-lg"
			/>
			<div className="min-w-0 flex-1 leading-tight">
				<p className="truncate font-medium">{capitalizeText(profile.fullName)}</p>
				<p className="truncate text-xs">{profile.email}</p>
			</div>
		</>
	);
}
