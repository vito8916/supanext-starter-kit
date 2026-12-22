import { Section, SectionHeading } from "@/components/marketing/section";

const files = [
	{ name: "actions.ts", purpose: "Checks the session and the input" },
	{ name: "services.ts", purpose: "Applies your business rules" },
	{ name: "repository.ts", purpose: "Runs the queries" },
	{ name: "schemas.ts", purpose: "Describes the data" },
	{ name: "components/", purpose: "Screens for this feature" },
];

const setup = [
	{ command: "pnpm install", result: "Install packages" },
	{ command: "pnpm exec supabase start", result: "Start the database on your computer" },
	{ command: "cp .env.example .env.local", result: "Paste in the address and key it printed" },
	{ command: "pnpm dev", result: "Open the app and sign in" },
	{ command: "pnpm test:db", result: "Check that customers can't see each other's data" },
];

export function Code() {
	return (
		<Section id="code">
			<div className="border-b px-4 py-14 sm:px-10 sm:py-20">
				<SectionHeading
					title="Read one feature"
					continuation="and you know where everything goes."
				/>
			</div>
			<div className="grid md:grid-cols-2 md:divide-x max-md:divide-y">
				<div className="px-4 py-10 sm:px-10">
					<h3 className="font-mono text-sm">features/projects/</h3>
					<dl className="mt-5 ml-1.5 border-l">
						{files.map((file) => (
							<div key={file.name} className="grid gap-x-4 py-2 pl-5 sm:grid-cols-[9rem_1fr]">
								<dt className="font-mono text-sm">{file.name}</dt>
								<dd className="text-sm text-muted-foreground">{file.purpose}</dd>
							</div>
						))}
					</dl>
					<p className="mt-6 text-sm text-pretty text-muted-foreground">
						Copy the folder, rename it, and change what it stores. Sign-in and
						permissions are already wired up.
					</p>
				</div>
				<div className="px-4 py-10 sm:px-10">
					<h3 className="font-mono text-sm">Running it</h3>
					<ol className="mt-5 space-y-4">
						{setup.map((step) => (
							<li key={step.command}>
								<code className="font-mono text-sm">
									<span aria-hidden className="mr-2 text-brand-text select-none">$</span>
									{step.command}
								</code>
								<p className="mt-0.5 pl-5 text-sm text-muted-foreground">{step.result}</p>
							</li>
						))}
					</ol>
				</div>
			</div>
		</Section>
	);
}
