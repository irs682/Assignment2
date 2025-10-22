import React from 'react'


export default function Card({ title, right, children }) {
return (
<div className="bg-white rounded-2xl shadow-sm border border-slate-200">
{(title || right) && (
<div className="flex items-center justify-between px-5 py-3 border-b">
<h3 className="font-semibold">{title}</h3>
<div>{right}</div>
</div>
)}
<div className="p-5">{children}</div>
</div>
)
}