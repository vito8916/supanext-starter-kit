import { Section, SectionHeading } from "@/components/marketing/section";
import { cn } from "@/lib/utils";

const roles = ["Owner", "Admin", "Member", "Viewer"];

const permissions = [
	{ action: "See projects", access: ["All", "All", "Own or assigned", "Assigned"] },
	{ action: "Create projects", access: ["Yes", "Yes", "Yes", "No"] },
	{ action: "Edit projects", access: ["All", "All", "Own or assigned", "No"] },
	{ action: "Invite and remove people", access: ["Yes", "Yes", "No", "No"] },
	{ action: "Read the audit log", access: ["Yes", "Yes", "No", "No"] },
	{ action: "Change roles", access: ["Yes", "No", "No", "No"] },
];

export function Roles() {
	return (
		<Section id="roles">
			<div className="border-b px-4 py-14 sm:px-10 sm:py-20">
				<SectionHeading
					title="The database checks every request,"
					continuation="not just the screens."
				/>
				<p className="mt-5 max-w-2xl text-pretty text-muted-foreground">
					Each row belongs to one organization. Postgres compares it with the
					person asking and their role before returning or changing anything.
				</p>
			</div>
			<div className="overflow-x-auto">
				<table className="w-full min-w-2xl text-left text-sm">
					<thead>
						<tr className="divide-x border-b">
							<td />
							{roles.map((role) => (
								<th key={role} scope="col" className="px-5 py-4 font-display font-medium tracking-tight">
									{role}
								</th>
							))}
						</tr>
					</thead>
					<tbody className="divide-y">
						{permissions.map(({ action, access }) => (
							<tr key={action} className="divide-x">
								<th scope="row" className="px-4 py-4 font-medium sm:px-10">
									{action}
								</th>
								{access.map((level, index) => (
									<td key={roles[index]} className={cn("px-5 py-4", level === "No" && "text-muted-foreground")}>
										{level}
									</td>
								))}
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</Section>
	);
}
