import type { Column } from "@tanstack/react-table";
import { CirclePlus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
	CommandSeparator,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type FilterOption = { label: string; value: string };

export function DataTableFacetedFilter<TData>({
	column,
	title,
	options,
}: {
	column?: Column<TData>;
	title: string;
	options: FilterOption[];
}) {
	const selected = (column?.getFilterValue() as string[] | undefined) ?? [];
	const rowCounts = column?.getFacetedUniqueValues();

	function toggle(value: string) {
		const next = selected.includes(value)
			? selected.filter((current) => current !== value)
			: [...selected, value];
		column?.setFilterValue(next.length > 0 ? next : undefined);
	}

	return (
		<Popover>
			<PopoverTrigger asChild>
				<Button size="sm" variant="outline" className="border-dashed">
					<CirclePlus />
					{title}
					<SelectedOptions options={options.filter((option) => selected.includes(option.value))} />
				</Button>
			</PopoverTrigger>
			<PopoverContent align="start" className="w-52 p-0">
				<Command>
					<CommandInput placeholder={title} />
					<CommandList>
						<CommandEmpty>No results found.</CommandEmpty>
						<CommandGroup>
							{options.map(({ label, value }) => (
								<CommandItem key={value} onSelect={() => toggle(value)}>
									<Checkbox
										checked={selected.includes(value)}
										tabIndex={-1}
										aria-hidden
										className="pointer-events-none [&_svg]:text-current"
									/>
									{label}
									<span className="ml-auto font-mono text-xs text-muted-foreground">
										{rowCounts?.get(value)}
									</span>
								</CommandItem>
							))}
						</CommandGroup>
						{selected.length > 0 && (
							<>
								<CommandSeparator />
								<CommandGroup>
									<CommandItem className="justify-center" onSelect={() => column?.setFilterValue(undefined)}>
										Clear filters
									</CommandItem>
								</CommandGroup>
							</>
						)}
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	);
}

function SelectedOptions({ options }: { options: FilterOption[] }) {
	if (options.length === 0) return null;

	const labels =
		options.length > 2 ? [`${options.length} selected`] : options.map((option) => option.label);

	return (
		<span className="flex gap-1 border-l pl-2">
			<Badge variant="secondary" className="lg:hidden">
				{options.length}
			</Badge>
			{labels.map((label) => (
				<Badge key={label} variant="secondary" className="max-lg:hidden">
					{label}
				</Badge>
			))}
		</span>
	);
}
