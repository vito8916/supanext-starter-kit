import type { SVGProps } from "react";

export default function SupaNextLogo(props: SVGProps<SVGSVGElement>) {
	return (
		<svg
			width="32"
			height="32"
			viewBox="0 0 32 32"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			aria-hidden="true"
			{...props}
		>
			<rect x="11" y="4" width="18" height="7" rx="1.5" className="fill-foreground" />
			<rect x="7" y="12.5" width="18" height="7" rx="1.5" className="fill-brand" />
			<rect x="3" y="21" width="18" height="7" rx="1.5" className="fill-foreground" />
		</svg>
	);
}
