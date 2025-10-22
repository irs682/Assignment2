import React from 'react'


export default function Table({ columns = [], data = [], rowKey = 'id', actions }) {
return (
<div className="overflow-x-auto">
<table className="min-w-full border border-slate-200 rounded-xl overflow-hidden">
<thead className="bg-slate-100 text-left text-sm">
<tr>
{columns.map((c) => (
<th key={c.key} className="px-4 py-2 border-b border-slate-200">{c.title}</th>
))}
{actions && <th className="px-4 py-2 border-b border-slate-200">Actions</th>}
</tr>
</thead>
<tbody className="text-sm">
{data.map((row) => (
<tr key={row[rowKey]} className="odd:bg-white even:bg-slate-50">
{columns.map((c) => (
<td key={c.key} className="px-4 py-2 border-b border-slate-100">{c.render ? c.render(row[c.key], row) : row[c.key]}</td>
))}
{actions && (
<td className="px-4 py-2 border-b border-slate-100">
<div className="flex gap-2">{actions(row)}</div>
</td>
)}
</tr>
))}
{data.length === 0 && (
<tr>
<td className="px-4 py-6 text-center text-slate-500" colSpan={(columns.length + (actions ? 1 : 0))}>
No data
</td>
</tr>
)}
</tbody>
</table>
</div>
)
}