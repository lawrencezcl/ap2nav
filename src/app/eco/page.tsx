import Link from 'next/link'
import {
  UsersIcon,
  BuildingOfficeIcon,
  CogIcon,
  LightBulbIcon,
  AcademicCapIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline'
import Button from '@/components/ui/Button'

export default function EcoPage() {
  const ecosystemSections = [
    {
      title: '核心参与者',
      description: 'AP2协议的核心开发和维护团队',
      icon: UsersIcon,
      color: 'blue',
      items: [
        { name: '协议基金会', role: '协议治理与推广', status: 'active' },
        { name: '技术委员会', role: '技术标准制定', status: 'active' },
        { name: '社区运营团队', role: '社区建设与管理', status: 'active' }
      ]
    },
    {
      title: '企业伙伴',
      description: '采用AP2协议的企业和服务商',
      icon: BuildingOfficeIcon,
      color: 'purple',
      items: [
        { name: '支付服务商', role: '支付解决方案', status: 'growing' },
        { name: '电商平台', role: '在线零售集成', status: 'active' },
        { name: '金融机构', role: '金融服务创新', status: 'growing' },
        { name: '技术服务商', role: '技术集成服务', status: 'active' }
      ]
    },
    {
      title: '开发工具',
      description: '支持AP2协议的开发工具和基础设施',
      icon: CogIcon,
      color: 'green',
      items: [
        { name: '官方SDK', role: '多语言开发套件', status: 'active' },
        { name: '测试网', role: '开发测试环境', status: 'active' },
        { name: '区块浏览器', role: '交易查询工具', status: 'active' },
        { name: '钱包集成', role: '多钱包支持', status: 'growing' }
      ]
    },
    {
      title: '创新应用',
      description: '基于AP2协议的创新应用案例',
      icon: LightBulbIcon,
      color: 'yellow',
      items: [
        { name: 'DeFi应用', role: '去中心化金融', status: 'emerging' },
        { name: '供应链金融', role: '贸易融资解决方案', status: 'active' },
        { name: '跨境支付', role: '国际结算服务', status: 'growing' },
        { name: '数字身份', role: '身份验证系统', status: 'emerging' }
      ]
    },
    {
      title: '教育研究',
      description: 'AP2相关的教育和研究机构',
      icon: AcademicCapIcon,
      color: 'indigo',
      items: [
        { name: '技术培训', role: '开发者教育', status: 'active' },
        { name: '学术合作', role: '高校研究项目', status: 'growing' },
        { name: '认证体系', role: '专业认证计划', status: 'emerging' },
        { name: '知识库', role: '技术文档中心', status: 'active' }
      ]
    },
    {
      title: '全球社区',
      description: 'AP2全球社区网络',
      icon: GlobeAltIcon,
      color: 'red',
      items: [
        { name: '开发者社区', role: '技术交流平台', status: 'active' },
        { name: '用户社区', role: '用户互助网络', status: 'active' },
        { name: '本地化社区', role: '区域社区组织', status: 'growing' },
        { name: '在线论坛', role: '技术讨论社区', status: 'active' }
      ]
    }
  ]

  const statusColors: Record<string, string> = {
    active: 'bg-green-100 text-green-800',
    growing: 'bg-blue-100 text-blue-800',
    emerging: 'bg-yellow-100 text-yellow-800'
  }

  const statusLabels: Record<string, string> = {
    active: '活跃',
    growing: '发展中',
    emerging: '新兴'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">AP2生态系统</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            了解AP2协议的完整生态系统，包括核心参与者、企业伙伴、开发工具和创新应用
          </p>
        </div>

        {/* Ecosystem Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {ecosystemSections.map((section, index) => {
            const IconComponent = section.icon
            return (
              <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center mb-4">
                  <div className={`p-3 bg-${section.color}-100 rounded-lg mr-4`}>
                    <IconComponent className={`w-6 h-6 text-${section.color}-600`} />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-gray-900">{section.title}</h2>
                    <p className="text-gray-600 text-sm">{section.description}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                        <p className="text-sm text-gray-600">{item.role}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[item.status]}`}>
                        {statusLabels[item.status]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {/* Join CTA Section */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            加入AP2生态系统
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            无论您是开发者、企业用户还是研究者，都能在AP2生态中找到自己的位置
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/resources">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                开始探索
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20 w-full sm:w-auto">
              联系我们
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
            <div className="text-gray-600">核心参与者</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">200+</div>
            <div className="text-gray-600">企业伙伴</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">1000+</div>
            <div className="text-gray-600">活跃开发者</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">10+</div>
            <div className="text-gray-600">覆盖国家</div>
          </div>
        </div>
      </div>
    </div>
  )
}