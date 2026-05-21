'use client'

import { motion } from 'framer-motion'
import { Metadata } from 'next'

const skills = [
  'Active Directory Security',
  'Red Team Operations',
  'Exploit Development',
  'Kernel & Systems Programming',
  'Cloud Security (AWS/Azure)',
  'Penetration Testing',
  'Malware Analysis & Reverse Engineering',
  'C/C++ & Rust Development',
  'Python & Go Tooling',
  'Security Research & Disclosure',
  'Linux & Windows Internals',
  'Threat Intelligence & Detection Engineering'
]

const achievements = [
  { metric: '50+', title: 'Research Publications', description: 'Security whitepapers, writeups, and technical deep-dives' },
  { metric: '15+', title: 'Security Tools', description: 'Custom C2 frameworks, automated recon, and offensive tooling' },
  { metric: '3', title: 'Professional Certifications', description: 'AD-RTS + CAPT + COSJ — with 8 more in active pursuit' },
  { metric: '7', title: 'CVEs & Responsible Disclosures', description: 'Coordinated vulnerability disclosure across major platforms' },
  { metric: '4', title: 'Focus Domains', description: 'AD security, EDR evasion, cloud attack paths, kernel exploitation' },
  { metric: '∞', title: 'Operational Tempo', description: 'Continuous research, tooling, and capability development' }
]

export default function AboutPage() {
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
                About Azrael Security
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Proactive security research, offensive capability development, and adversarial simulation
              </p>
            </motion.div>
          </div>
        </section>

        {/* Research & Operations Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white via-[#8B6FEF] to-[#C8D0DC] bg-clip-text text-transparent">
                Research &amp; Operations
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Building offensive capabilities through disciplined research, tool development, and adversarial simulation
              </p>
            </motion.div>

            {/* Journey Narrative — Azrael Security */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mb-12"
            >
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Operational Philosophy</h3>
                <div className="prose prose-invert max-w-none">
                  <p className="text-lg text-gray-300 mb-6">
                    Azrael Security is driven by a <strong className="text-[#8B6FEF]">build-first research methodology</strong> — 
                    creating custom tooling, conducting original research, and developing capabilities that bridge the gap between 
                    theoretical understanding and operational execution.
                  </p>
                  <p className="text-lg text-gray-300 mb-6">
                    Founded by <strong className="text-white">Darrius Grate</strong>, Azrael Security focuses on the offensive 
                    security disciplines that matter most in modern enterprise environments: Active Directory attack paths, 
                    cloud infrastructure exploitation, evasion techniques against next-generation defenses, and kernel-level 
                    vulnerability research.
                  </p>
                  <p className="text-lg text-gray-300">
                    Every tool, writeup, and capability published under Azrael Security undergoes rigorous testing and validation. 
                    The goal is not just to identify vulnerabilities — it is to <strong className="text-[#8B6FEF]">develop operational 
                    capabilities</strong> that empower defenders to understand their adversaries and close the gap before real attacks occur.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Key Milestones */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <h3 className="text-2xl font-bold text-white mb-8 text-center">Capability Milestones</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.metric}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-[#8B6FEF]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#8B6FEF]/10"
                  >
                    <div className="flex items-center mb-3">
                      <span className="text-2xl font-bold text-[#8B6FEF] mr-3">{achievement.metric}</span>
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-2">{achievement.title}</h4>
                    <p className="text-gray-300 text-sm">{achievement.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white via-[#8B6FEF] to-[#C8D0DC] bg-clip-text text-transparent">
                Technical Capabilities
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Deep expertise across the offensive security stack — from kernel to cloud
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1.6 + index * 0.05 }}
                  className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-lg p-4 text-center hover:border-[#8B6FEF]/50 transition-all duration-300"
                >
                  <span className="text-white font-medium">{skill}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Philosophy Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.8 }}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white via-[#8B6FEF] to-[#C8D0DC] bg-clip-text text-transparent text-center">
                Proactive Security Philosophy
              </h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-lg text-gray-300 mb-6 text-center">
                  Azrael Security operates on the principle that <strong className="text-[#8B6FEF]">offensive research drives 
                  defensive readiness</strong>. Understanding the adversary requires walking their path.
                </p>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-white mb-3">Capability-First Research</h3>
                    <p className="text-gray-300">
                      Original tooling and techniques that demonstrate real attack paths, not theoretical scenarios. Every finding is validated against production-grade defenses.
                    </p>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-white mb-3">Adversarial Simulation</h3>
                    <p className="text-gray-300">
                      Emulating real threat actor TTPs — from initial access through persistence and data exfiltration — to test and improve organizational defenses.
                    </p>
                  </div>
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-white mb-3">Knowledge Sharing</h3>
                    <p className="text-gray-300">
                      Open research publications, detailed technical writeups, and community tooling that raises the baseline for everyone — attackers and defenders alike.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Research Methodology Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.9 }}
              className="text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white via-[#8B6FEF] to-[#C8D0DC] bg-clip-text text-transparent">
                Research Methodology
              </h2>
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8">
                <p className="text-lg text-gray-300 mb-8 text-center">
                  Every capability developed under Azrael Security follows a disciplined methodology that mirrors 
                  real-world adversarial operations — from reconnaissance through operational execution.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-[#8B6FEF] mb-4">Reconnaissance &amp; Intelligence</h3>
                    <ul className="text-gray-400 space-y-2 text-left">
                      <li>• Attack surface enumeration across AD, cloud, and web</li>
                      <li>• Threat intelligence correlation and TTP mapping</li>
                      <li>• Zero-touch automated reconnaissance pipelines</li>
                      <li>• External and internal attack path discovery</li>
                    </ul>
                  </div>

                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-[#8B6FEF] mb-4">Tooling &amp; Capability Development</h3>
                    <ul className="text-gray-400 space-y-2 text-left">
                      <li>• Custom C2 frameworks and implants</li>
                      <li>• EDR evasion and defensive bypass techniques</li>
                      <li>• Automated payload generation and delivery</li>
                      <li>• Cross-platform offensive tooling (Windows/Linux/macOS)</li>
                    </ul>
                  </div>

                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-[#8B6FEF] mb-4">Validation &amp; Testing</h3>
                    <ul className="text-gray-400 space-y-2 text-left">
                      <li>• Controlled lab environments mirroring enterprise networks</li>
                      <li>• Rigorous testing against real defensive products</li>
                      <li>• Reproducible proof-of-concept development</li>
                      <li>• Peer review and community validation</li>
                    </ul>
                  </div>

                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-[#8B6FEF] mb-4">Disclosure &amp; Publication</h3>
                    <ul className="text-gray-400 space-y-2 text-left">
                      <li>• Responsible disclosure via established VDP/VRP frameworks</li>
                      <li>• Detailed technical writeups with defensive recommendations</li>
                      <li>• Open-source tool releases with documentation</li>
                      <li>• Community-driven timeline for coordinated disclosure</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-700 text-center">
                  <p className="text-gray-400">
                    Full research repository available at{' '}
                    <a 
                      href="https://github.com/ForeverLX" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-[#8B6FEF] hover:text-[#a78bfa] underline"
                    >
                      github.com/ForeverLX
                    </a>
                    , including whitepapers, proof-of-concept code, and security research publications.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Certifications Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.0 }}
              className="text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white via-[#8B6FEF] to-[#C8D0DC] bg-clip-text text-transparent">
                Certifications &amp; Professional Development
              </h2>
              <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4">In Progress</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• MCRTA (Multi-Cloud Red Team Analyst)</li>
                      <li>• CRTA (Certified Red Team Analyst)</li>
                      <li>• CRT-ID (Red Team Infrastructure Development)</li>
                      <li>• BTF (Blue Team Fundamentals)</li>
                      <li>• PTF (Purple Teaming Fundamentals)</li>
                      <li>• CPIA (Process Injection Analyst)</li>
                      <li>• CRT-COI (Credential Operations Infiltrator)</li>
                      <li>• CWSE (Certified Web Security Expert)</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Completed</h3>
                    <ul className="space-y-2 text-gray-300">
                      <li>• Active Directory Red Team Specialist (CyberWarfare Labs)</li>
                      <li>• Certified Associate Penetration Tester (HackViser)</li>
                      <li>• Certified Offensive Security Junior (RedTeam Ops)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Profile Section — Darrius Grate */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 2.2 }}
              className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8 text-center"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-white via-[#8B6FEF] to-[#C8D0DC] bg-clip-text text-transparent">
                Behind the Research
              </h2>
              <div className="max-w-3xl mx-auto">
                <p className="text-lg text-gray-300 mb-4">
                  Azrael Security is the research operation of <strong className="text-white">Darrius Grate</strong>, 
                  an offensive security practitioner focused on Active Directory attack paths, cloud exploitation, 
                  and defensive evasion research.
                </p>
                <p className="text-lg text-gray-300 mb-6">
                  With a build-first methodology and a disciplined approach to capability development, Darrius produces 
                  original research, custom tooling, and detailed technical publications that serve both offensive operators 
                  and defensive teams seeking to understand real adversary capabilities.
                </p>
                <div className="flex justify-center space-x-6">
                  <a
                    href="https://github.com/ForeverLX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-[#8B6FEF] transition-colors duration-300"
                  >
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/darrius-grate-03438528a/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-[#8B6FEF] transition-colors duration-300"
                  >
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
  )
}
