import React, { useEffect, useState } from 'react'
import Card from '../../components/UI/Card'
import Badge from '../../components/UI/Badge'
import { adminService } from '../../services/adminService'

export default function Dashboard() {
  const [stats, setStats] = useState({ prospectus: 0, logs: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        setLoading(true)
        const [p, l] = await Promise.all([
          adminService.listProspectus(), 
          adminService.listLogs()
        ])
        setStats({ 
          prospectus: p.length, 
          logs: l.length 
        })
      } catch (error) {
        console.error('Failed to load dashboard stats:', error)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Overview of your system statistics and performance</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Prospectus Card */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 text-white">
            <div className="absolute top-4 right-4">
              <div className="bg-white/20 rounded-full p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
            <div className="pt-4">
              <div className="text-blue-100 text-sm font-medium">Prospectus Uploaded</div>
              <div className="text-4xl font-bold mt-2">
                {loading ? (
                  <div className="h-10 bg-blue-400/30 rounded animate-pulse"></div>
                ) : (
                  stats.prospectus
                )}
              </div>
              <div className="flex items-center mt-4 text-blue-100 text-sm">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Total documents
              </div>
            </div>
          </Card>

          {/* Chat Logs Card */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-green-500 to-green-600 text-white">
            <div className="absolute top-4 right-4">
              <div className="bg-white/20 rounded-full p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
            </div>
            <div className="pt-4">
              <div className="text-green-100 text-sm font-medium">Chat Logs</div>
              <div className="text-4xl font-bold mt-2">
                {loading ? (
                  <div className="h-10 bg-green-400/30 rounded animate-pulse"></div>
                ) : (
                  stats.logs
                )}
              </div>
              <div className="flex items-center mt-4 text-green-100 text-sm">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Total conversations
              </div>
            </div>
          </Card>

          {/* Status Card */}
          <Card className="relative overflow-hidden bg-gradient-to-br from-purple-500 to-purple-600 text-white">
            <div className="absolute top-4 right-4">
              <div className="bg-white/20 rounded-full p-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
            <div className="pt-4">
              <div className="text-purple-100 text-sm font-medium">System Status</div>
              <div className="mt-3">
                <Badge variant="success" className="bg-white/20 text-white border-white/30">
                  Demo Mode
                </Badge>
              </div>
              <div className="flex items-center mt-6 text-purple-100 text-sm">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Last updated: Just now
              </div>
            </div>
          </Card>
        </div>

        {/* Additional Info Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <Card className="bg-white border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <div>
                  <div className="font-medium text-gray-900">Upload Prospectus</div>
                  <div className="text-sm text-gray-600">Add new program documents</div>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
              <button className="w-full flex items-center justify-between p-3 text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <div>
                  <div className="font-medium text-gray-900">View Chat Logs</div>
                  <div className="text-sm text-gray-600">Monitor user conversations</div>
                </div>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </button>
            </div>
          </Card>

          {/* System Info */}
          <Card className="bg-white border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">System Information</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Version</span>
                <span className="font-medium text-gray-900">v2.1.0</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-100">
                <span className="text-gray-600">Last Backup</span>
                <span className="font-medium text-gray-900">2 hours ago</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600">Uptime</span>
                <span className="font-medium text-green-600">99.8%</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}