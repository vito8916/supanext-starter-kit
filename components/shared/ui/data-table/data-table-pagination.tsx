import type { Table } from "@tanstack/react-table";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const pageSizes = ["10", "20", "25", "30", "40", "50"];

export function DataTablePagination<TData>({ table }: { table: Table<TData> }) {
	const { pageIndex, pageSize } = table.getState().pagination;
	const atStart = !table.getCanPreviousPage();
	const atEnd = !table.getCanNextPage();

	const pageButtons = [
		{ label: "Go to first page", icon: ChevronsLeft, go: table.firstPage, disabled: atStart, wideOnly: true },
		{ label: "Go to previous page", icon: ChevronLeft, go: table.previousPage, disabled: atStart },
		{ label: "Go to next page", icon: ChevronRight, go: table.nextPage, disabled: atEnd },
		{ label: "Go to last page", icon: ChevronsRight, go: table.lastPage, disabled: atEnd, wideOnly: true },
	];

	return (
		<div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 px-2 text-sm">
			<p className="text-muted-foreground">
				{table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s)
				selected.
			</p>
			<div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-medium">
				<div className="flex items-center gap-2">
					<span id="rows-per-page">Rows per page</span>
					<Select value={String(pageSize)} onValueChange={(size) => table.setPageSize(Number(size))}>
						<SelectTrigger size="sm" aria-labelledby="rows-per-page">
							<SelectValue />
						</SelectTrigger>
						<SelectContent side="top">
							{pageSizes.map((size) => (
								<SelectItem key={size} value={size}>
									{size}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
				<span>
					Page {pageIndex + 1} of {table.getPageCount()}
				</span>
				<div className="flex gap-2">
					{pageButtons.map(({ label, icon: Icon, go, disabled, wideOnly }) => (
						<Button
							key={label}
							size="icon-sm"
							variant="outline"
							aria-label={label}
							disabled={disabled}
							onClick={() => go()}
							className={cn(wideOnly && "max-lg:hidden")}
						>
							<Icon />
						</Button>
					))}
				</div>
			</div>
		</div>
	);
}
