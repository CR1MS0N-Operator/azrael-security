import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tools | Azrael Security',
  description: 'ACLGuard — Active Directory ACL analysis and privilege escalation detection tool.',
}

export default function ToolsPage() {
  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto py-12">
        <h1 className="text-4xl lg:text-5xl font-bold text-white mb-8">
          Security Tools
        </h1>
        <p className="text-xl text-gray-400 mb-12">
          Standalone security tools I&apos;ve built. Other tools and infrastructure
          projects are documented on the <a href="/projects" className="text-[#8B6FEF] hover:underline">Projects page</a>.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-6 hover:border-[#8B6FEF]/50 transition-all duration-300">
            <div className="w-12 h-12 bg-[#8B6FEF] rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              ACLGuard
            </h3>
            <p className="text-gray-400 mb-4">
              Advanced Active Directory ACL analysis and privilege escalation detection tool.
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-[#8B6FEF]/20 text-[#8B6FEF] text-xs rounded">
                C
              </span>
              <span className="px-2 py-1 bg-[#8B6FEF]/20 text-[#8B6FEF] text-xs rounded">
                Active Directory
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
