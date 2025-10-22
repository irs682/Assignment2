import React, { useEffect, useState } from 'react'
import Card from '../../components/UI/Card'
import Table from '../../components/UI/Table'
import { adminService } from '../../services/adminService'


export default function Logs() {
const [rows, setRows] = useState([])


useEffect(() => {
(async () => setRows(await adminService.listLogs()))()
}, [])


const columns = [
{ key: 'id', title: 'ID' },
{ key: 'time', title: 'Time' },
{ key: 'type', title: 'Type' },
{ key: 'question', title: 'Question' },
{ key: 'answer', title: 'Answer' },
]


return (
<div className="space-y-4">
<h1 className="text-2xl font-semibold">Chat Logs</h1>
<Card>
<Table columns={columns} data={rows} />
</Card>
</div>
)
}