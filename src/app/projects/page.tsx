'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { MitreMatrix } from '@/components/MitreMatrix/MitreMatrix'

const projects = [
  {
    id: 'veil',
    title: 'Veil',
    status: 'Active Development',
    statusColor: 'bg-[#8B6FEF]',
    tech: ['C2', 'Infrastructure', 'Go'],
    description: 'Red team command and control infrastructure designed for resilient operations in contested environments.',
    link: '/projects/veil',
    icon: '👁️'
  },
  {
    id: 'euphrates',
    title: 'Euphrates',
    status: 'Active Development',
    statusColor: 'bg-[#8B6FEF]',
    tech: ['CVE Pipeline', 'Automation', 'Python'],
    description: 'Automated CVE pipeline — ingests, correlates, and prioritizes vulnerability intelligence for operational relevance.',
    link: '/projects/euphrates',
    icon: '🌊'
  },
  {
    id: 'nightforge',
    title: 'NightForge',
    status: 'Nightly Build',
    statusColor: 'bg-indigo-500',
    tech: ['Kali Linux', 'Tooling', 'Automation'],
    description: 'Operator workstation image — hardened, pre-configured, and rebuilt nightly for consistent field deployments.',
    link: '/projects/nightforge',
    icon: '⚒️'
  },
  {
    id: 'aclguard',
    title: 'ACLGuard v2.0',
    status: 'Active Development',
    statusColor: 'bg-[#8B6FEF]',
    tech: ['C', 'LDAP', 'Active Directory'],
    description: 'Active Directory ACL auditing and risky permission detection to surface escalation paths and misconfigurations.',
    link: '/projects/aclguard',
    icon: '🛡️'
  },
  {
    id: 'azrael-ops-dashboard',
    title: 'Azrael Ops Dashboard',
    status: 'In Progress',
    statusColor: 'bg-amber-500',
    tech: ['Metrics', 'Monitoring', 'React'],
    description: 'Infrastructure monitoring dashboard providing real-time visibility into active operations infrastructure.',
    link: '/projects/azrael-ops-dashboard',
    icon: '📊'
  },
  {
    id: 'security-research',
    title: 'Security Research',
    status: 'Ongoing',
    statusColor: 'bg-[#8B6FEF]',
    tech: ['Container Boundaries', 'Kernel', 'Exploration'],
    description: 'Investigating container boundary weaknesses and escape vectors across runtimes and kernel configurations.',
    link: '/projects/security-research',
    icon: '🔬'
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <motion.div
        className="pt-20 px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto py-12">
          <motion.h1
            className="text-4xl lg:text-5xl font-bold text-center bg-gradient-to-r from-white via-[#8B6FEF] to-[#C8D0DC] bg-clip-text text-transparent mb-12"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Azrael Security Projects
          </motion.h1>

          <motion.p
            className="text-lg text-gray-300 text-center max-w-3xl mx-auto mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            Research, tooling, and infrastructure developed by Azrael Security — 
            spanning red team operations, vulnerability intelligence, and defensive tooling.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8 h-full flex flex-col hover:border-[#8B6FEF]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#8B6FEF]/10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-4">{project.icon}</span>
                  <h2 className="text-2xl font-semibold text-white">{project.title}</h2>
                </div>
                <div className="flex items-center mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium text-white ${project.statusColor}`}>
                    {project.status}
                  </span>
                </div>
                <p className="text-gray-300 mb-6 flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="px-3 py-1 bg-gray-700 rounded-full text-sm text-gray-200">
                      {tech}
                    </span>
                  ))}
                </div>
                <Link href={project.link} passHref>
                  <motion.button
                    className="mt-auto w-full bg-gradient-to-r from-[#8B6FEF] to-[#6B5FCF] text-white font-semibold py-3 px-6 rounded-lg hover:from-[#7B5FDF] hover:to-[#5B4FBF] transition-all duration-300 transform hover:scale-105"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    View Details
                  </motion.button>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* MITRE ATT&CK Coverage Section */}
      <MitreMatrix />
    </div>
  )
}
