import { CopyrightYear } from "@/components/shared/copyright-year";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import SupaNextLogo from "@/components/supanext-logo";
import { siteConfig } from "@/lib/site-config";

export default function Footer() {
	return (
		<footer className="px-3 sm:px-8">
			<div className="mx-auto flex max-w-6xl items-center justify-between gap-6 border-x px-4 py-10 sm:px-10">
				<p className="flex items-center gap-2.5 text-sm text-muted-foreground">
					<SupaNextLogo className="h-5 w-auto" />
					<span>
						© <CopyrightYear /> {siteConfig.name}
					</span>
				</p>
				<ThemeSwitcher />
			</div>
		</footer>
	);
}
