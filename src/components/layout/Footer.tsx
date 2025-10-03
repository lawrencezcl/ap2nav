import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Platform Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AP2</span>
              </div>
              <span className="ml-3 text-xl font-semibold text-gray-900">
                AP2生态导航平台
              </span>
            </div>
            <p className="text-gray-600 max-w-md">
              整合技术资源导航、行业动态、企业服务与自动化内容加工，
              成为连接AP2协议使用者与生态参与者的核心枢纽。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              快速链接
            </h3>
            <ul className="space-y-3">
              <li>
                <Link href="/resources" className="text-gray-600 hover:text-primary-600">
                  资源导航
                </Link>
              </li>
              <li>
                <Link href="/eco" className="text-gray-600 hover:text-primary-600">
                  生态服务
                </Link>
              </li>
              <li>
                <Link href="/nav" className="text-gray-600 hover:text-primary-600">
                  个性导航
                </Link>
              </li>
              <li>
                <Link href="/help" className="text-gray-600 hover:text-primary-600">
                  帮助中心
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              联系我们
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:support@ap2platform.com" className="text-gray-600 hover:text-primary-600">
                  邮箱: support@ap2platform.com
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-primary-600">
                  企业微信
                </a>
              </li>
              <li>
                <Link href="/feedback" className="text-gray-600 hover:text-primary-600">
                  意见反馈
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © 2024 AP2生态导航平台. 保留所有权利.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="text-gray-600 hover:text-primary-600 text-sm">
                隐私政策
              </Link>
              <Link href="/terms" className="text-gray-600 hover:text-primary-600 text-sm">
                服务条款
              </Link>
              <Link href="/compliance" className="text-gray-600 hover:text-primary-600 text-sm">
                合规声明
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer