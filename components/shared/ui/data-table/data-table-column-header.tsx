import type { Column } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ChevronsUpDown, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const sortIcons = { asc: ArrowUp, desc: ArrowDown, none: ChevronsUpDown };

export function DataTableColumnHeader<TData>({
	column,
	title,
}: {
	column: Column<TData>;
	title: string;
}) {
	if (!column.getCanSort()) return title;

	const SortIcon = sortIcons[column.getIsSorted() || "none"];

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button size="sm" variant="ghost" className="-ml-3 data-[state=open]:bg-accent">
					{title}
					<SortIcon />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="start">
				<DropdownMenuItem onSelect={() => column.toggleSorting(false)}>
					<ArrowUp /> Asc
				</DropdownMenuItem>
				<DropdownMenuItem onSelect={() => column.toggleSorting(true)}>
					<ArrowDown /> Desc
				</DropdownMenuItem>
				{column.getCanHide() && (
					<>
						<DropdownMenuSeparator />
						<DropdownMenuItem onSelect={() => column.toggleVisibility(false)}>
							<EyeOff /> Hide
						</DropdownMenuItem>
					</>
				)}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
