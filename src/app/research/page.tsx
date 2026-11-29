'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

const researchTopics = [
  {
    title: 'Container Boundary Research',
    description: 'Analysis of the CVE-2024-0132 → CVE-2025-23359 → CVE-2025-23266 chain — OCI hook isolation failures in the NVIDIA Container Toolkit. Original research into container boundary weaknesses.',
    tags: ['CVE-2025-23266', 'Container Security', 'NVIDIA'],
    href: 'https://github.com/CR1MS0N-Operator/security-research',
    featured: true,
  },
  {
    title: 'Active Directory Security Research',
    description: 'Detailed analysis of Active Directory attack vectors, defensive techniques, and tool development insights.',
    tags: ['AD Security', 'Attack Paths', 'Defense'],
    href: '/research/ad-attack-paths',
  },
  {
    title: 'Evasive C2 Implants',
    description: 'Research into command and control architecture, implant development, and evasion techniques for red team operations.',
    tags: ['C2', 'Implant Dev', 'Evasion'],
    href: '/research/evasive-c2-implants',
  },
  {
    title: 'Kernel Exploitation',
    description: 'Low-level kernel vulnerability research, exploitation primitives, and mitigation bypass techniques.',
    tags: ['Kernel', 'Exploitation', 'Low-Level'],
    href: '/research/kernel-exploitation',
  },
]

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-[#8B6FEF] to-[#C8D0DC] bg-clip-text text-transparent">
              Research & Analysis
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Deep-dive technical research, security findings, and analysis from offensive security operations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Research Content */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {researchTopics.map((topic, index) => (
              <motion.div
                key={topic.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8 hover:border-[#8B6FEF]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#8B6FEF]/10"
              >
                <h2 className="text-2xl font-bold text-white mb-4">
                  {topic.title}
                </h2>
                <p className="text-gray-300 mb-6">
                  {topic.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {topic.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-gray-700 rounded-full text-sm text-gray-200">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={topic.href}
                  className="block w-full px-6 py-3 bg-gradient-to-r from-[#8B6FEF] to-[#6B4FCF] text-white font-semibold rounded-lg hover:from-[#7A5FE0] hover:to-[#5B3FBF] transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Read Research
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
