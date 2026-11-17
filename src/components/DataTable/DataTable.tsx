import React, { useState, useMemo } from 'react';
import { ArrowUpDown, ChevronLeft, ChevronRight, Search } from 'lucide-react';

export interface ColumnDef<T = any> {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  render?: (val: any, row: T) => React.ReactNode;
}

export interface DataTableProps<T = any> {
  columns: ColumnDef<T>[];
  data: T[];
  pageSize?: number;
  searchable?: boolean;
  searchPlaceholder?: string;
  telemetryTag?: string;
  onRowClick?: (row: T) => void;
  className?: string;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  pageSize = 10,
  searchable = true,
  searchPlaceholder = '테이블 데이터 실시간 필터링...',
  telemetryTag = 'DATA_STREAM',
  onRowClick,
  className = ''
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);

  // Filter
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return data;
    const q = searchQuery.toLowerCase();
    return data.filter((row) =>
      Object.values(row).some((val) =>
        String(val ?? '').toLowerCase().includes(q)
      )
    );
  }, [data, searchQuery]);

  // Sort
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal === bVal) return 0;
      if (aVal == null) return 1;
      if (bVal == null) return -1;
      const res = aVal > bVal ? 1 : -1;
      return sortDirection === 'asc' ? res : -res;
    });
  }, [filteredData, sortKey, sortDirection]);

  // Paginate
  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, page, pageSize]);

  const handleSort = (key: string) => {
    if (sortKey === key) {
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else {
        setSortKey(null);
        setSortDirection('asc');
      }
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  return (
    <div
      className={`flex flex-col bg-[#0F1113] border border-[#27272A] rounded-xl overflow-hidden font-sans ${className}`}
    >
      {/* Top Header & Search Bar */}
      <div className="flex flex-wrap items-center justify-between p-3 border-b border-[#27272A] bg-[#18181B]/80 gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#6B7F42]/20 text-[#8A9A5B] border border-[#6B7F42]/40">
            [{telemetryTag}]
          </span>
          <span className="font-mono text-xs text-[#A1A1AA]">
            TOTAL ROWS: <strong className="text-[#F4F4F5]">{filteredData.length}</strong>
          </span>
        </div>

        {searchable && (
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-[#71717A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              className="w-full pl-8 pr-3 py-1.5 bg-[#0F1113] border border-[#27272A] rounded-lg text-xs text-[#F4F4F5] placeholder-[#71717A] focus:outline-none focus:border-[#6B7F42] transition-colors"
            />
          </div>
        )}
      </div>

      {/* Table Data Matrix */}
      <div className="overflow-x-auto min-h-0">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-[#27272A] bg-[#141518] text-[#A1A1AA] font-mono">
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{ width: col.width }}
                  onClick={() => col.sortable && handleSort(col.key)}
                  className={`py-2.5 px-3 uppercase tracking-wider ${
                    col.sortable
                      ? 'cursor-pointer hover:text-[#F4F4F5] hover:bg-[#1E2024] select-none'
                      : ''
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col.label}</span>
                    {col.sortable && (
                      <ArrowUpDown
                        className={`w-3 h-3 transition-colors ${
                          sortKey === col.key ? 'text-[#8A9A5B]' : 'text-[#52525B]'
                        }`}
                      />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1E2024] font-mono">
            {paginatedData.length > 0 ? (
              paginatedData.map((row, idx) => (
                <tr
                  key={idx}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={`transition-colors group hover:bg-[#18181B] relative ${
                    onRowClick ? 'cursor-pointer' : ''
                  }`}
                >
                  {columns.map((col) => (
                    <td key={col.key} className="py-2.5 px-3 text-[#E4E4E7]">
                      {col.render
                        ? col.render(row[col.key], row)
                        : String(row[col.key] ?? '-')}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="py-10 text-center text-[#71717A] font-mono"
                >
                  [NO_DATA_MATCHING_TELEMETRY]
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex items-center justify-between p-2.5 border-t border-[#27272A] bg-[#141518] text-xs font-mono text-[#A1A1AA]">
        <span>
          PAGE {page} OF {totalPages}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="p-1 rounded bg-[#18181B] border border-[#27272A] text-[#A1A1AA] hover:text-[#F4F4F5] disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="p-1 rounded bg-[#18181B] border border-[#27272A] text-[#A1A1AA] hover:text-[#F4F4F5] disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
