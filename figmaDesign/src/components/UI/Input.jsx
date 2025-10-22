import React from 'react'


export default function Input({ className = '', ...props }) {
return (
<input
className={`w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:ring focus:ring-slate-200 ${className}`}
{...props}
/>
)
}