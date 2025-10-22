// src/pages/admin/ManageProspectus.jsx
import React, { useEffect, useState } from 'react'
import Card from '../../components/UI/Card'
import Table from '../../components/UI/Table'
import Button from '../../components/UI/Button'
import Input from '../../components/UI/Input'
import { adminService } from '../../services/adminService'

export default function ManageProspectus() {
  const [rows, setRows] = useState([])
  const [title, setTitle] = useState('')
  const [year, setYear] = useState('2025')
  const [fileObj, setFileObj] = useState(null)

  const load = async () => {
    const list = await adminService.listProspectus()
    setRows(list)
  }

  useEffect(() => {
    load()
  }, [])

  const upload = async (e) => {
    e.preventDefault()
    if (!fileObj) {
      alert('Choose a PDF')
      return
    }
    const meta = {
      title: title || fileObj.name,
      year,
      filename: fileObj.name,
      sizeKB: Math.round(fileObj.size / 1024),
    }
    await adminService.addProspectus(meta)
    setTitle('')
    setYear('2025')
    setFileObj(null)
    await load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this record?')) return
    await adminService.removeProspectus(id)
    await load()
  }

  const columns = [
    { key: 'id', title: 'ID' },
    { key: 'title', title: 'Title' },
    { key: 'year', title: 'Year' },
    { key: 'filename', title: 'File' },
    { key: 'sizeKB', title: 'Size (KB)' },
    { key: 'uploadedAt', title: 'Uploaded At' },
  ]

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Prospectus</h1>

      <Card title="Upload New Prospectus">
        <form onSubmit={upload} className="grid sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="text-sm text-slate-600">Title</label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. UIMS Prospectus"
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">Year</label>
            <Input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="2025"
            />
          </div>
          <div>
            <label className="text-sm text-slate-600">PDF File</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFileObj(e.target.files?.[0] || null)}
              className="block"
            />
          </div>
          <div className="sm:col-span-3">
            <Button type="submit">Upload</Button>
          </div>
        </form>
      </Card>

      <Card title="Uploaded Prospectus">
        <Table
          columns={columns}
          data={rows}
          actions={(row) => (
            <>
              <Button
                className="!bg-white !text-slate-900 !border"
                onClick={() => alert('Preview disabled in demo')}
              >
                Preview
              </Button>
              <Button className="!bg-red-600" onClick={() => remove(row.id)}>
                Delete
              </Button>
            </>
          )}
        />
      </Card>
    </div>
  )
}
