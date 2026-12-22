import { Section } from "@/components/marketing/section";

const tools = ["Next.js", "Supabase", "Tailwind CSS", "shadcn/ui", "Resend"];

export function Stack() {
	return (
		<>
			<Section className="px-4 py-12 text-center">
				<h2 className="font-display text-xl text-balance tracking-[-0.06em] sm:text-3xl">
					Built on tools you already know
				</h2>
			</Section>
			<Section>
				<ul className="flex flex-wrap justify-center max-sm:divide-y sm:justify-evenly">
					{tools.map((tool) => (
						<li
							key={tool}
							className="grid h-14 place-items-center px-5 text-lg font-semibold tracking-tight max-sm:w-full sm:h-24 sm:border-x lg:px-8"
						>
							{tool}
						</li>
					))}
				</ul>
			</Section>
		</>
	);
}
