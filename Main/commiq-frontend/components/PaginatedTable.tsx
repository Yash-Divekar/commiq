"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface PaginatedTableColumn<T> {
  id: string;
  header: React.ReactNode;
  accessor?: keyof T;
  cell?: (row: T) => React.ReactNode;
  className?: string;
}

interface PaginatedTableProps<T> {
  columns: PaginatedTableColumn<T>[];
  data: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  isLoading?: boolean;
  emptyMessage?: string;
  pageSizeOptions?: number[];
  getRowKey?: (row: T, index: number) => React.Key;
  className?: string;
}

export function PaginatedTable<T extends { id?: React.Key }>(props: PaginatedTableProps<T>) {
  const {
    columns,
    data,
    page,
    pageSize,
    totalItems,
    totalPages,
    onPageChange,
    onPageSizeChange,
    isLoading = false,
    emptyMessage = "No records found",
    pageSizeOptions = [5, 10, 20, 50],
    getRowKey,
    className,
  } = props;

  const currentPage = Math.max(1, Math.min(page, totalPages || 1));
  const safeTotalItems = Math.max(0, totalItems);
  const pageStart = safeTotalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const pageEnd = safeTotalItems === 0 ? 0 : Math.min(safeTotalItems, currentPage * pageSize);
  const showEmptyState = !isLoading && data.length === 0;

  return (
    <div className={cn("overflow-hidden border border-gray-100 dark:border-[#1f2a3a] rounded-xl", className)}>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100 dark:divide-[#1f2a3a]">
          <thead className="bg-gray-50 dark:bg-[#0a0e12]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  className={cn(
                    "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400",
                    column.className
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-[#1f2a3a] bg-white dark:bg-[#0f1520]">
            {isLoading ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-gray-500">
                  <div className="flex items-center justify-center gap-2 text-gray-500">
                    <Loader2 className="h-5 w-5 animate-spin text-emerald-500" />
                    <span>Loading data...</span>
                  </div>
                </td>
              </tr>
            ) : showEmptyState ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-gray-500">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr key={(getRowKey?.(row, index) ?? row.id ?? index) as React.Key} className="hover:bg-gray-50 dark:hover:bg-[#0a0e12]">
                  {columns.map((column) => (
                    <td key={column.id} className={cn("px-4 py-4 text-sm text-gray-700 dark:text-gray-300", column.className)}>
                      {column.cell
                        ? column.cell(row)
                        : column.accessor
                        ? ((row as Record<string, unknown>)[column.accessor as string] as React.ReactNode)
                        : null}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-gray-100 dark:border-[#1f2a3a] bg-white dark:bg-[#0f1520] px-4 py-4 text-sm">
        <div className="text-gray-500 dark:text-gray-400">
          {safeTotalItems === 0 ? "No entries" : `Showing ${pageStart}-${pageEnd} of ${safeTotalItems}`}
        </div>
        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
          <span>Rows per page</span>
          <Select value={String(pageSize)} onValueChange={(value) => onPageSizeChange(Number(value))}>
            <SelectTrigger className="w-[90px] bg-white dark:bg-[#0f1520] border-gray-200 dark:border-[#1f2a3a]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-[#0f1520]">
              {pageSizeOptions.map((size) => (
                <SelectItem key={size} value={String(size)}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="ml-auto flex items-center gap-3 text-gray-500 dark:text-gray-400">
          <span>
            Page {currentPage} of {Math.max(1, totalPages)}
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="border-gray-200 dark:border-[#1f2a3a]"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPageChange(Math.min(totalPages || 1, currentPage + 1))}
              disabled={currentPage >= totalPages}
              className="border-gray-200 dark:border-[#1f2a3a]"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
