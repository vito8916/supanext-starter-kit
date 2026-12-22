import { Section, SectionHeading } from "@/components/marketing/section";
import { cn } from "@/lib/utils";

const included = [
	{ name: "Sign-in", detail: "Email and password, reset, GitHub and Google" },
	{ name: "Onboarding", detail: "Profile photo, theme, first organization" },
	{ name: "Organizations", detail: "Switching, logo, ownership transfer, deletion" },
	{ name: "Invitations", detail: "Email delivery, resend, revoke, expiry" },
	{ name: "Roles", detail: "Owner, admin, member and viewer" },
	{ name: "Audit log", detail: "Who did what, with filters" },
	{ name: "Projects", detail: "A finished example feature to copy or delete" },
];

const notIncluded = [
	{ name: "Payments", detail: "Bring Stripe, Paddle or your own" },
	{ name: "In-app notifications", detail: "The settings page is a placeholder" },
	{ name: "Two-factor login", detail: "Supabase supports it, the screens aren't connected" },
	{ name: "API keys and webhooks", detail: "The settings page is a placeholder" },
];

export function Included() {
	return (
		<Section id="included">
			<div className="border-b px-4 py-14 sm:px-10 sm:py-20">
				<SectionHeading
					title="What's in the box,"
					continuation="and what you'd still have to add."
				/>
			</div>
			<div className="grid md:grid-cols-[3fr_2fr] md:divide-x max-md:divide-y">
				<Inventory title="Included" items={included} done />
				<Inventory title="Not included yet" items={notIncluded} />
			</div>
		</Section>
	);
}

function Inventory({
	title,
	items,
	done = false,
}: {
	title: string;
	items: { name: string; detail: string }[];
	done?: boolean;
}) {
	return (
		<div>
			<h3 className="border-b px-4 py-4 font-display text-sm tracking-tight text-muted-foreground sm:px-10">
				{title}
			</h3>
			<ul className="divide-y">
				{items.map((item) => (
					<li key={item.name} className="flex gap-4 px-4 py-4 sm:px-10">
						<span
							aria-hidden
							className={cn("mt-2 size-2 shrink-0 rounded-full", done ? "bg-brand" : "border border-muted-foreground")}
						/>
						<div>
							<p className="font-medium">{item.name}</p>
							<p className="text-sm text-pretty text-muted-foreground">{item.detail}</p>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}
