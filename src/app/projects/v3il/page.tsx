'use client'

import { motion } from 'framer-motion'
import DetailPageLayout from '@/components/DetailPageLayout'
import CodeBlock from '@/components/CodeBlock'
import Callout from '@/components/Callout'

export default function V3ILProjectPage() {
  const features = [
    {
      icon: '🔗',
      title: 'WireGuard Hub-and-Spoke Mesh',
      description: 'Four nodes connected via WireGuard with Cerberus as the always-on hub. No node directly reachable from WAN.'
    },
    {
      icon: '🛡️',
      title: 'Continuous Adversarial Validation',
      description: 'Sensor telemetry (Suricata, Cowrie) and emulation traffic are scored continuously — exposure is validated, not tested point-in-time.'
    },
    {
      icon: '⚔️',
      title: 'Mythic C2 Integration',
      description: 'NixOS host running Mythic C2 with Poseidon/Apollo agents for adversary emulation and red team operations.'
    },
    {
      icon: '🔄',
      title: 'Infrastructure as Code',
      description: 'Entire homelab declaratively defined — NixOS configs, WireGuard keys, firewall rules, and service deployments.'
    },
    {
      icon: '🚨',
      title: 'Real-time Threat Response',
      description: 'Blocked actors pushed to nftables blackhole in real time. Risk quantified in loss-event frequency terms (FAIR model).'
    },
    {
      icon: '🏝️',
      title: 'Disposable Redirector',
      description: 'Alpine Linux VM for C2 egress and traffic forwarding — disposable and replaceable for operational security.'
    }
  ]

  const nodes = [
    { name: 'Cerberus', role: 'Edge node, hub', os: 'Arch Linux (headless)', ip: '10.10.10.1', services: 'Cowrie honeypot, Suricata IDS, Pi-hole DNS, Caddy TLS, Gitea, Vaultwarden' },
    { name: 'NightForge', role: 'Operator workstation', os: 'Arch Linux + Niri WM', ip: '10.10.10.3', services: 'Tooling, compute, development, VM host' },
    { name: 'Tairn', role: 'Attack node', os: 'NixOS 24.11 (declarative)', ip: '10.10.10.4', services: 'Mythic C2, agent staging, lab targets' },
    { name: 'Hermes', role: 'Redirector VM', os: 'Alpine Linux 3.23.3', ip: '10.10.10.5', services: 'C2 egress, traffic forwarding, disposable' },
  ]

  const infrastructureCode = `# WireGuard mesh topology
Cerberus (hub) ←→ NightForge (operator)
Cerberus (hub) ←→ Tairn (attack node)
Cerberus (hub) ←→ Hermes (redirector)
NightForge ← libvirt NAT → Tairn, Hermes

# Key services per node
Cerberus:  Cowrie + Suricata + Pi-hole + Caddy + Gitea
NightForge: Operator workstation + VM host
Tairn:     Mythic C2 + Poseidon/Apollo agents
Hermes:    nginx redirector + nftables`

  const deploymentCode = `# Deploy WireGuard mesh
sudo wg-quick up wg0

# Start Mythic C2 on Tairn
sudo systemctl start mythic-server

# Deploy redirector on Hermes
sudo nginx -t && sudo systemctl start nginx

# Verify mesh connectivity
wg show
ping -c 1 10.10.10.1  # Cerberus
ping -c 1 10.10.10.4  # Tairn
ping -c 1 10.10.10.5  # Hermes`

  return (
    <DetailPageLayout 
      title="V3IL"
      subtitle="Continuous Adversarial Validation Infrastructure"
      breadcrumb={{ label: "Projects", href: "/projects" }}
    >
      <div className="max-w-4xl mx-auto px-6 py-12">

        {/* Hero Section */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-[#8B6FEF]/20 rounded-lg flex items-center justify-center border border-[#8B6FEF]/30 mr-6">
              <span className="text-4xl">👁️</span>
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2">
                V3IL
              </h1>
              <p className="text-xl text-gray-300">
                Red team infrastructure as code
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">Active Development</span>
            </div>
            <div className="text-gray-500">·</div>
            <span className="text-sm text-gray-400">WireGuard · Mythic C2 · Go</span>
            <div className="text-gray-500">·</div>
            <span className="text-sm text-gray-400">MIT License</span>
          </div>
        </motion.div>

        {/* Overview */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-white mb-6">Overview</h2>
          <div className="bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm p-8">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              V3IL is the operational infrastructure layer of the CR1MS0N Security portfolio: a production-grade offensive security homelab built entirely as code. Four nodes on a WireGuard hub-and-spoke mesh — continuously discover, attack, and score the exposure of operator-owned infrastructure under real adversary TTPs.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">Not a Simulation</h3>
                <p className="text-gray-300">
                  V3IL operationalizes the CTEM Validate phase: sensor telemetry (Suricata, Cowrie) and emulation traffic are scored continuously, risk is quantified in loss-event frequency terms (FAIR), and blocked actors are pushed to an nftables blackhole in real time.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">Continuous Validation</h3>
                <p className="text-gray-300">
                  The standing story of the CR1MS0N platform: exposure is continuously validated, not tested point-in-time. V3IL provides the infrastructure substrate that makes this possible.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Key Features */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm p-6 hover:border-[#8B6FEF]/30 transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="flex items-start space-x-4">
                  <span className="text-3xl">{feature.icon}</span>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Node Architecture */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Node Architecture</h2>
          <div className="bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm p-4 sm:p-8">
            <div className="space-y-4">
              {nodes.map((node, index) => (
                <motion.div
                  key={node.name}
                  className="p-4 rounded-lg bg-gray-900/50 border border-gray-700/30"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex flex-col items-start gap-2 mb-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3">
                      <div className="flex items-center gap-3">
                        <span className="text-[#8B6FEF] font-mono text-sm">{node.ip}</span>
                        <h3 className="text-white font-semibold">{node.name}</h3>
                      </div>
                      <span className="px-2 py-1 bg-gray-700/50 text-gray-300 text-xs rounded">{node.role}</span>
                    </div>
                    <span className="text-gray-400 text-sm">{node.os}</span>
                  </div>
                  <p className="text-gray-400 text-sm sm:ml-16">{node.services}</p>
                </motion.div>
              ))}
            </div>

            <Callout type="info" title="WireGuard Topology">
              Hub-and-spoke via Cerberus. All inter-node communication runs exclusively over WireGuard. No node is directly reachable from WAN.
            </Callout>
          </div>
        </motion.section>

        {/* Code Examples */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Infrastructure Overview</h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Network Topology</h3>
              <CodeBlock
                code={infrastructureCode}
                language="text"
                title="V3IL Mesh Architecture"
              />
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Deployment</h3>
              <CodeBlock
                code={deploymentCode}
                language="bash"
                title="Quick Deployment"
              />
            </div>
          </div>
        </motion.section>

        {/* Tech Stack */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Tech Stack</h2>
          <div className="bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm p-8">
            <div className="flex flex-wrap gap-3">
              {['WireGuard', 'NixOS', 'Alpine Linux', 'Arch Linux', 'Mythic C2', 'Suricata', 'Cowrie', 'nftables', 'nginx', 'Pi-hole', 'Caddy', 'Gitea', 'Go', 'Python'].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-gray-700/50 text-gray-300 text-sm rounded-full border border-gray-600/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Footer */}
        <motion.div
          className="text-center border-t border-gray-700/50 pt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <div className="flex justify-center space-x-8 mb-6">
            <a
              href="https://github.com/CR1MS0N-Operator/veil"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
            >
              <span className="text-xl">🐙</span>
              <span>GitHub Repository</span>
            </a>
            <a
              href="https://github.com/CR1MS0N-Operator/veil/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
            >
              <span className="text-xl">🐛</span>
              <span>Report Issues</span>
            </a>
          </div>
          
          <Callout type="success" title="Contributing">
            We welcome contributions! Please read our contributing guidelines and submit pull requests 
            for any improvements or bug fixes.
          </Callout>
        </motion.div>
      </div>
    </DetailPageLayout>
  )
}
