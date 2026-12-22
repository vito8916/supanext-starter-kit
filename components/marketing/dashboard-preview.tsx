import { Activity, Bot, ChevronsUpDown, FolderKanban, House, Mail, Settings2, Users } from "lucide-react";

import { cn } from "@/lib/utils";

const navigation = [
	{ label: "Dashboard", icon: House },
	{ label: "Projects", icon: Bot },
	{ label: "Members", icon: Users },
	{ label: "Settings", icon: Settings2 },
];

const totals = [
	{ label: "Projects", value: 12, hint: "Active in this organization", icon: FolderKanban },
	{ label: "Members", value: 8, hint: "People with access", icon: Users },
	{ label: "Pending invitations", value: 2, hint: "Waiting to be accepted", icon: Mail },
];

const activity = [
	{ event: "Invitation accepted", detail: "dana@northwind.example", time: "4 minutes ago" },
	{ event: "Project created", detail: "Warehouse intake", time: "26 minutes ago" },
	{ event: "Member role changed", detail: "member → admin", time: "about 1 hour ago" },
	{ event: "Invitations sent", detail: "sam@northwind.example", time: "about 3 hours ago" },
	{ event: "Project created", detail: "Driver app", time: "1 day ago" },
	{ event: "Organization created", detail: "Northwind Freight", time: "2 days ago" },
];

export function DashboardPreview() {
	return (
		<div
			role="img"
			aria-label="The organization dashboard, showing projects, members, pending invitations and recent activity"
			className="h-[25rem] overflow-hidden mask-b-from-45% mask-b-to-95% pt-36 sm:h-[44rem] sm:pt-72"
		>
			<div
				aria-hidden
				className="ml-6 w-[44rem] origin-top-left [transform:matrix(0.966,-0.259,0.105,0.994,0,0)] rounded-xl bg-foreground/[0.06] p-2 text-left sm:ml-[6%] sm:w-[62rem] sm:p-4"
			>
				<div className="mb-2 flex gap-1.5 sm:mb-3">
					{[0, 1, 2].map((dot) => (
						<span key={dot} className="size-2.5 rounded-full bg-background" />
					))}
				</div>
				<div className="grid min-h-[36rem] grid-cols-[11rem_1fr] rounded-lg border bg-background sm:grid-cols-[14rem_1fr]">
					<PreviewSidebar />
					<div className="space-y-5 p-5 sm:p-7">
						<p className="text-xl font-semibold tracking-tight">Dashboard</p>
						<div className="grid grid-cols-3 gap-4">
							{totals.map((total) => (
								<div key={total.label} className="rounded-lg border bg-card p-4">
									<p className="flex items-center justify-between text-xs font-medium sm:text-sm">
										{total.label}
										<total.icon className="size-4 text-muted-foreground" />
									</p>
									<p className="mt-4 text-2xl font-semibold tabular-nums sm:text-3xl">{total.value}</p>
									<p className="mt-1 truncate text-xs text-muted-foreground">{total.hint}</p>
								</div>
							))}
						</div>
						<div className="rounded-lg border bg-card p-5">
							<p className="flex items-center gap-2 font-semibold">
								<Activity className="size-4" />
								Recent activity
							</p>
							<ul className="mt-3 divide-y">
								{activity.map((item) => (
									<li key={item.event + item.detail} className="flex justify-between py-3 text-sm">
										<span>
											{item.event}
											<span className="ml-2 text-muted-foreground">{item.detail}</span>
										</span>
										<span className="text-xs text-muted-foreground">{item.time}</span>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function PreviewSidebar() {
	return (
		<div className="border-r p-4">
			<p className="flex items-center gap-2 text-sm font-semibold">
				<span className="grid size-7 place-items-center rounded-md bg-primary text-xs text-primary-foreground">
					NF
				</span>
				<span className="truncate">Northwind Freight</span>
				<ChevronsUpDown className="ml-auto size-3.5 shrink-0 text-muted-foreground" />
			</p>
			<ul className="mt-6 space-y-1 text-sm">
				{navigation.map((item, index) => (
					<li
						key={item.label}
						className={cn(
							"flex items-center gap-2.5 rounded-md px-2.5 py-2",
							index === 0 && "bg-brand/15 font-medium text-brand-text"
						)}
					>
						<item.icon className="size-4" />
						{item.label}
					</li>
				))}
			</ul>
		</div>
	);
}
