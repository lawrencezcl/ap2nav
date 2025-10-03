'use client'

import { useState } from 'react'
import { ArrowLeftIcon, PlusIcon, TrashIcon, LinkIcon } from '@heroicons/react/24/outline'
import Link from 'next/link'
import Button from '@/components/ui/Button'

export default function CreateNavPage() {
  const [navTitle, setNavTitle] = useState('')
  const [navDescription, setNavDescription] = useState('')
  const [links, setLinks] = useState([
    { id: 1, title: '', url: '', category: '' }
  ])

  const categories = [
    '协议文档',
    '开发工具',
    '行业案例',
    '合规资源',
    '学习资源',
    '社区链接',
    '其他'
  ]

  const addLink = () => {
    setLinks([...links, { id: Date.now(), title: '', url: '', category: '' }])
  }

  const removeLink = (id: number) => {
    setLinks(links.filter(link => link.id !== id))
  }

  const updateLink = (id: number, field: string, value: string) => {
    setLinks(links.map(link =>
      link.id === id ? { ...link, [field]: value } : link
    ))
  }

  const saveNavigation = () => {
    // Basic validation
    if (!navTitle.trim()) {
      alert('请输入导航标题')
      return
    }

    const validLinks = links.filter(link =>
      link.title.trim() && link.url.trim() && link.category
    )

    if (validLinks.length === 0) {
      alert('请至少添加一个有效链接')
      return
    }

    // Here you would typically save to your backend
    console.log('Saving navigation:', {
      title: navTitle,
      description: navDescription,
      links: validLinks
    })

    alert('导航保存成功！')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeftIcon className="w-4 h-4 mr-2" />
            返回首页
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">创建个性导航</h1>
          <p className="text-lg text-gray-600">创建属于你自己的AP2生态资源导航页面</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Navigation Info */}
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">导航信息</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  导航标题 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={navTitle}
                  onChange={(e) => setNavTitle(e.target.value)}
                  placeholder="例如：我的AP2开发工具集"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  导航描述
                </label>
                <textarea
                  value={navDescription}
                  onChange={(e) => setNavDescription(e.target.value)}
                  placeholder="简单描述你的导航页面用途..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Links Section */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">导航链接</h2>
              <Button onClick={addLink} size="sm">
                <PlusIcon className="w-4 h-4 mr-2" />
                添加链接
              </Button>
            </div>

            <div className="space-y-4">
              {links.map((link) => (
                <div key={link.id} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center">
                      <LinkIcon className="w-5 h-5 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-700">链接 {links.indexOf(link) + 1}</span>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeLink(link.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        链接标题
                      </label>
                      <input
                        type="text"
                        value={link.title}
                        onChange={(e) => updateLink(link.id, 'title', e.target.value)}
                        placeholder="例如：AP2官方文档"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        分类
                      </label>
                      <select
                        value={link.category}
                        onChange={(e) => updateLink(link.id, 'category', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="">选择分类</option>
                        {categories.map(category => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      链接地址
                    </label>
                    <input
                      type="url"
                      value={link.url}
                      onChange={(e) => updateLink(link.id, 'url', e.target.value)}
                      placeholder="https://example.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
              ))}
            </div>

            {links.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">还没有添加任何链接</p>
                <Button onClick={addLink}>
                  <PlusIcon className="w-4 h-4 mr-2" />
                  添加第一个链接
                </Button>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-lg">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-500">
                已添加 {links.length} 个链接
              </div>
              <div className="flex gap-3">
                <Button variant="outline">
                  预览
                </Button>
                <Button onClick={saveNavigation}>
                  保存导航
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">使用提示</h3>
          <ul className="space-y-2 text-sm text-blue-800">
            <li>• 添加你常用的AP2生态资源链接，方便快速访问</li>
            <li>• 合理分类可以让你的导航页面更加整洁</li>
            <li>• 保存后会生成专属链接，可以分享给团队成员</li>
            <li>• 支持随时编辑和更新你的导航页面</li>
          </ul>
        </div>
      </div>
    </div>
  )
}