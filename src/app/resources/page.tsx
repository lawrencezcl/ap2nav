'use client'

import { useState } from 'react'
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline'
import Button from '@/components/ui/Button'

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('')
  // const [resources, setResources] = useState([])

  const resourceTypes = [
    { value: 'document', label: '协议文档' },
    { value: 'tool', label: '开发工具' },
    { value: 'case', label: '行业案例' },
    { value: 'compliance', label: '合规资源' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">AP2生态资源</h1>
          <p className="text-lg text-gray-600">探索AP2协议相关的技术资源、开发工具和行业案例</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索资源..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">所有类型</option>
                {resourceTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
              <Button variant="outline">
                <FunnelIcon className="w-4 h-4 mr-2" />
                筛选
              </Button>
            </div>
          </div>
        </div>

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                协议文档
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AP2协议官方文档</h3>
            <p className="text-gray-600 text-sm mb-4">完整的AP2协议技术文档，包括API规范和集成指南</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">更新时间：2024-01-15</span>
              <Button size="sm" variant="outline">查看详情</Button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                开发工具
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AP2 SDK for JavaScript</h3>
            <p className="text-gray-600 text-sm mb-4">官方JavaScript SDK，支持Node.js和浏览器环境</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">更新时间：2024-01-10</span>
              <Button size="sm" variant="outline">查看详情</Button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
                行业案例
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">电商平台集成案例</h3>
            <p className="text-gray-600 text-sm mb-4">某大型电商平台如何集成AP2协议提升支付体验</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">更新时间：2024-01-08</span>
              <Button size="sm" variant="outline">查看详情</Button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {/* {resources.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">暂无相关资源</p>
            <Button>返回所有资源</Button>
          </div>
        )} */}
      </div>
    </div>
  )
}