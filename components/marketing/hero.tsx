import Link from "next/link";

import { DashboardPreview } from "@/components/marketing/dashboard-preview";
import { Section } from "@/components/marketing/section";
import { Button } from "@/components/ui/button";

export function Hero() {
	return (
		<Section className="overflow-hidden">
			<div className="px-4 pt-16 text-center sm:px-8 sm:pt-24">
				<p className="flex items-center justify-center gap-3 text-xs uppercase sm:text-sm">
					<span aria-hidden className="size-2 rounded-full bg-brand" />
					For developers building B2B SaaS
				</p>
				<h1 className="mt-5 font-display text-[1.7rem] leading-[1.15] font-medium tracking-[-0.07em] text-balance sm:text-[2.1rem] md:text-[2.65rem] lg:text-[3.4rem]">
					Accounts, teams and roles <br className="hidden sm:block" />
					are already built.{" "}
					<span className="block text-muted-foreground">Start on your product.</span>
				</h1>
				<p className="mx-auto mt-6 max-w-xl text-pretty text-muted-foreground sm:text-lg">
					SupaNext is a free, open source Next.js and Supabase codebase. Run it on
					your laptop today and add the part only you can build.
				</p>
				<div className="mt-8 flex flex-wrap justify-center gap-3">
					<Button asChild size="lg" className="font-display tracking-tighter">
						<Link href="/sign-up">Try the app</Link>
					</Button>
					<Button asChild size="lg" variant="secondary" className="border font-display tracking-tighter">
						<Link href="#included">See what&apos;s included</Link>
					</Button>
				</div>
			</div>
			<DashboardPreview />
		</Section>
	);
}
