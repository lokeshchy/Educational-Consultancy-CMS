'use client';

import React from 'react';
import type { ComparisonTableSection as ComparisonTableSectionType } from '@/lib/api';

interface Props {
  section: ComparisonTableSectionType & { __component: string };
}

export default function ComparisonTableSection({ section }: Props) {
  const headers = (section.table_heading_row as string[]) ?? [];
  const rows = (section.table_rows as Record<string, unknown>[]) ?? [];

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200">
        {headers.length > 0 && (
          <thead className="bg-gray-50">
            <tr>
              {headers.map((h, i) => (
                <th key={i} className="px-4 py-3 text-left text-sm font-semibold text-gray-900">{String(h)}</th>
              ))}
            </tr>
          </thead>
        )}
        <tbody className="divide-y divide-gray-200 bg-white">
          {rows.map((row, i) => (
            <tr key={i}>
              {headers.map((key, j) => (
                <td key={j} className="whitespace-nowrap px-4 py-3 text-sm text-gray-600">{String(row[key] ?? '')}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
