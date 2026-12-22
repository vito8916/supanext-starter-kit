import { Section, SectionHeading } from "@/components/marketing/section";

const questions = [
	{
		question: "My product has nothing to do with projects. Is that a problem?",
		answer:
			"No. Projects is a worked example: a table, its access rules, and the screens on top. Copy it for whatever your product manages, then delete it.",
	},
	{
		question: "Do my customers get separate databases?",
		answer:
			"No, they share one, and Postgres filters every row by who is asking. You have one database to migrate and back up.",
	},
	{
		question: "What do I need to run it?",
		answer:
			"Node.js, pnpm and Docker. You don't need a cloud account while you build. Add a Resend key when you want invitation emails delivered.",
	},
	{
		question: "Can I change how it looks?",
		answer:
			"Yes. Colors for light and dark mode live in one stylesheet, and the product name lives in one config file. The components are shadcn/ui, copied into your code.",
	},
];

export function Faq() {
	return (
		<Section id="faq" className="grid lg:grid-cols-[1fr_2fr] lg:divide-x max-lg:divide-y">
			<div className="px-4 py-14 sm:px-10 sm:py-20">
				<SectionHeading title="Questions" continuation="worth asking first." />
			</div>
			<div className="divide-y">
				{questions.map(({ question, answer }) => (
					<details key={question} className="group">
						<summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-6 font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:px-8 [&::-webkit-details-marker]:hidden">
							{question}
							<span aria-hidden className="font-display text-xl leading-none text-muted-foreground group-open:rotate-45">
								+
							</span>
						</summary>
						<p className="max-w-prose px-4 pb-6 text-pretty text-muted-foreground sm:px-8">{answer}</p>
					</details>
				))}
			</div>
		</Section>
	);
}
