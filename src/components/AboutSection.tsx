'use client'

import { motion } from 'framer-motion'

export default function AboutSection() {
  const skills = [
    { name: 'Active Directory Security', icon: '🔐', level: 'Expert' },
    { name: 'C Programming', icon: '⚡', level: 'Advanced' },
    { name: 'Red Team Operations', icon: '🎯', level: 'Intermediate' },
    { name: 'Adversary Simulation', icon: '🛡️', level: 'Intermediate' },
    { name: 'Tool Development', icon: '🔧', level: 'Advanced' },
    { name: 'Security Research', icon: '🔬', level: 'Intermediate' }
  ]

  return (
    <section className="relative min-h-screen py-20">
      <div id="about" className="absolute top-0 left-0 w-full h-1"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          className="text-4xl lg:text-5xl font-light text-white mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          About Azrael Security
        </motion.h2>

        {/* Operational Philosophy — Full Width */}
        <div className="max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm p-8 md:p-10">
              <h3 className="text-2xl font-bold text-white mb-6">Operational Philosophy</h3>
              <div className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  <span className="text-[#8B6FEF] font-semibold">Below the abstraction.</span> This is not a tagline — it is the 
                  operating principle. Security controls that look sound on a whiteboard often collapse when probed at the 
                  protocol, memory, or kernel layer. Azrael Security operates at the layer where attacks actually happen: 
                  below abstractions, below assumptions, below the surface where defenders rarely look.
                </p>
                <p>
                  Proactive offensive security means operating <em>before</em> adversaries execute. The industry cycles through 
                  defensive reaction — patch rates, alert triage, post-breach forensics. Azrael Security inverts this: 
                  identify the attack surface, emulate the adversary TTPs, and validate the boundary before anyone 
                  weaponizes it against you. We do not wait for detonation.
                </p>
                <p>
                  Counter-reconnaissance is a core capability, not an afterthought. Most breaches begin with 
                  unopposed reconnaissance — adversaries enumerate DNS, scan perimeter services, fingerprint 
                  stacks, and map internal trust relationships without resistance. Azrael Security deploys 
                  active countermeasures that detect, degrade, and deny reconnaissance long before an 
                  operational objective is set. Behavioral baselining of network, endpoint, and identity 
                  telemetry enables detection of reconnaissance activity that signature-based tooling misses.
                </p>
                <p>
                  Adversary emulation is conducted through structured, intelligence-driven engagement: 
                  every operation maps to real-world TTPs drawn from MITRE ATT&CK, threat intelligence 
                  reporting, and first-hand adversary infrastructure analysis. Emulations are grounded in 
                  behavioral fidelity — not checkbox compliance. Continuous attack surface validation 
                  ensures the aperture never widens without detection: every new endpoint, exposed service, 
                  certificate issuance, DNS record, and cloud API change is assessed against operational risk.
                </p>
                <p>
                  Infrastructure is OPSEC-conscious by design. C2 operations route through WireGuard-only 
                  access channels — no plaintext management interfaces, no persistent SSH jump boxes. 
                  Redirector infrastructure is disposable and cycled on operational tempo, not calendar 
                  schedule. Every piece of infrastructure is built with a half-life and a destruct sequence.
                </p>
                <p>
                  Container boundary research — including CVE-2025-23266 — informs our understanding of 
                  where virtualisation boundaries leak. Namespace isolation is not security isolation; 
                  Azrael Security tests the gap between the two and publishes findings to raise the 
                  baseline for the entire ecosystem.
                </p>
                <p>
                  Specialization follows the <span className="text-[#C8D0DC] font-medium">E-shaped model</span>: 
                  deep expertise in red team infrastructure (primary), threat intelligence and adversary 
                  tradecraft (secondary), and vulnerability research (sustaining). Each depth area feeds 
                  the others — infrastructure informs what C2 profiles look like under analysis, threat 
                  intel shapes which TTPs to prioritise in emulation, vuln research reveals which 
                  boundaries are worth testing.
                </p>
                <p>
                  Horizon tracks extend beyond the immediate operational domain. Quantum offensive security 
                  research examines how post-quantum cryptography migration creates new attack surfaces in 
                  hybrid classical-quantum protocols. Bio-engineering offensive security explores the 
                  intersection of synthetic biology, digital control systems, and supply-chain integrity 
                  — a long-term track recognising that the next critical infrastructure frontier is 
                  biological. These are not marketing pillars; they are active research agendas.
                </p>
                <p>
                  Methodology is build-first. Production infrastructure precedes theory; live validation 
                  precedes claims. Every capability demonstrated on this site is backed by operational 
                  infrastructure, not slides. Configuration is code; deployment is automated; results 
                  are reproducible. Azrael Security does not publish what it has not built, tested, 
                  and burned down.
                </p>
                <p>
                  <span className="text-[#8B6FEF] font-semibold">Below the abstraction.</span> 
                  Because that is where the attack happens. That is where Azrael Security lives.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Current Status Card */}
        <motion.div
          className="bg-gradient-to-r from-[#8B6FEF]/10 to-[#C8D0DC]/10 rounded-lg border border-[#8B6FEF]/30 backdrop-blur-sm p-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-white">Active Research & Infrastructure</h3>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">In Progress</span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-[#8B6FEF] mb-2">6</div>
              <div className="text-gray-300 text-sm">Portfolio Projects</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#C8D0DC] mb-2">4</div>
              <div className="text-gray-300 text-sm">Writeups & Notes</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-[#8B6FEF] mb-2">3</div>
              <div className="text-gray-300 text-sm">Certifications</div>
            </div>
          </div>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Technical Skills</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm p-6 hover:border-[#8B6FEF]/50 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <h4 className="text-lg font-medium text-white">{skill.name}</h4>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Proficiency</span>
                  <span className="text-sm font-medium text-[#8B6FEF]">{skill.level}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
