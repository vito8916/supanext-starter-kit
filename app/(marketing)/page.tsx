import { Code } from "@/components/marketing/code";
import { Faq } from "@/components/marketing/faq";
import { Hero } from "@/components/marketing/hero";
import { Included } from "@/components/marketing/included";
import { OpenSource } from "@/components/marketing/open-source";
import { Roles } from "@/components/marketing/roles";
import { Stack } from "@/components/marketing/stack";

export default function Home() {
	return (
		<>
			<Hero />
			<Stack />
			<Included />
			<Roles />
			<Code />
			<OpenSource />
			<Faq />
		</>
	);
}
