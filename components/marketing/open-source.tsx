import { Section, SectionHeading } from "@/components/marketing/section";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const terms = [
	{ name: "Use it anywhere", detail: "Personal, client and commercial products" },
	{ name: "Change anything", detail: "Your version can stay private" },
	{ name: "Keep the notice", detail: "Leave the license text in your copy of the code" },
];

export function OpenSource() {
	return (
		<Section id="open-source" className="grid lg:grid-cols-2 lg:divide-x max-lg:divide-y">
			<div className="px-4 py-14 sm:px-10 sm:py-20">
				<SectionHeading title="Free and open source," continuation="under the MIT license." />
				<Button asChild size="lg" className="mt-8 font-display tracking-tighter">
					<a href={siteConfig.repositoryUrl}>View on GitHub</a>
				</Button>
			</div>
			<dl className="divide-y">
				{terms.map((term) => (
					<div key={term.name} className="px-4 py-6 sm:px-10">
						<dt className="font-medium">{term.name}</dt>
						<dd className="text-sm text-pretty text-muted-foreground">{term.detail}</dd>
					</div>
				))}
			</dl>
		</Section>
	);
}
