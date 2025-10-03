import Link from 'next/link'
import { MagnifyingGlassIcon, BookOpenIcon, WrenchScrewdriverIcon, BuildingOfficeIcon, DocumentTextIcon } from '@heroicons/react/24/outline'
import Button from '@/components/ui/Button'

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              AP2生态导航平台
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              整合技术资源导航、行业动态、企业服务与自动化内容加工，
              成为连接AP2协议使用者与生态参与者的核心枢纽
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/resources">
                <Button size="lg" className="w-full sm:w-auto">
                  <MagnifyingGlassIcon className="w-5 h-5 mr-2" />
                  探索资源
                </Button>
              </Link>
              <Link href="/eco">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  了解生态
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-3xl font-bold text-primary-600 mb-2">1000+</div>
              <div className="text-gray-600">技术资源</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-600">活跃用户</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-primary-600 mb-2">200+</div>
              <div className="text-gray-600">企业案例</div>
            </div>
            <div className="p-6">
              <div className="text-3xl font-bold text-primary-600 mb-2">50+</div>
              <div className="text-gray-600">生态伙伴</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">快速访问</h2>
            <p className="text-lg text-gray-600">快速访问AP2生态核心资源</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Link href="/resources?type=document">
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200">
                <BookOpenIcon className="w-8 h-8 text-blue-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">协议文档</h3>
                <p className="text-gray-600 text-sm">官方文档、技术解析、API参考</p>
              </div>
            </Link>

            <Link href="/resources?type=tool">
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200">
                <WrenchScrewdriverIcon className="w-8 h-8 text-green-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">开发工具</h3>
                <p className="text-gray-600 text-sm">SDK、钱包、支付轨道、测试工具</p>
              </div>
            </Link>

            <Link href="/resources?type=case">
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200">
                <BuildingOfficeIcon className="w-8 h-8 text-purple-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">行业案例</h3>
                <p className="text-gray-600 text-sm">电商、金融、医疗等各行业落地案例</p>
              </div>
            </Link>

            <Link href="/resources?type=compliance">
              <div className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200">
                <DocumentTextIcon className="w-8 h-8 text-orange-600 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">合规资源</h3>
                <p className="text-gray-600 text-sm">政策解读、合规方案、自查清单</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Hot Resources Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">热门资源</h2>
            <p className="text-lg text-gray-600">7日内最受欢迎的AP2生态资源</p>
          </div>

          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">热门资源数据加载中...</p>
            <Link href="/resources">
              <Button>查看所有资源</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            加入AP2生态，开启数字支付新篇章
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            无论您是开发者、企业用户还是生态参与者，都能在这里找到所需的资源和服务
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/resources">
              <Button variant="secondary" size="lg">
                开始探索
              </Button>
            </Link>
            <Link href="/nav/create">
              <Button variant="outline" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                创建个性导航
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
