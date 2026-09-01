'use client'

import { motion } from 'framer-motion'
import DetailPageLayout from '@/components/DetailPageLayout'
import CodeBlock from '@/components/CodeBlock'
import Callout from '@/components/Callout'

export default function NightForgeProjectPage() {
  const features = [
    {
      icon: '🏗️',
      title: 'Reproducible Desktop',
      description: 'Version-controlled Niri / Quickshell / Matugen dotfiles and manifests. A fresh install reproduces the exact same environment every time.'
    },
    {
      icon: '🎨',
      title: 'Material-You Theming',
      description: 'One wallpaper feeds Matugen HCT palette generation across Ghostty, GTK/Qt, Neovim, btop, Mako, Rofi, Starship, and Quickshell.'
    },
    {
      icon: '📦',
      title: 'Rootless Podman Toolchains',
      description: 'Isolated container profiles (ad, re, web) with explicit mounts only. Export/import for air-gapped engagements.'
    },
    {
      icon: '🖥️',
      title: 'Operator Terminal Framework',
      description: 'VPN/engagement/network/git/system context with MITRE ATT&CK technique logging via `mitre log`.'
    },
    {
      icon: '📊',
      title: 'harnessd Dashboard',
      description: 'Single-binary Go daemon on localhost — health, 10-layer state, sessions, routing, and cost visualization.'
    },
    {
      icon: '🔄',
      title: '10-Layer Validation Harness',
      description: 'Failure mining, proposals, gates, versioning, and routing orchestrated by the harness pipeline — turning findings into measurable outcomes.'
    },
    {
      icon: '📡',
      title: 'Observability Stack',
      description: 'OpenTelemetry, Prometheus, Grafana, and Langfuse for traces, metrics, and future L9 benefit measurement.'
    },
    {
      icon: '⚙️',
      title: 'CUE-Validated Config',
      description: 'Niri configuration authored in CUE, validated and exported by Go tooling — type-safe, tested, and reproducible.'
    }
  ]

  const validationLayers = [
    { layer: 'L1', name: 'Config Validation', desc: 'CUE schema checks on all config files' },
    { layer: 'L2', name: 'Manifest Audit', desc: 'Package manifest drift detection' },
    { layer: 'L3', name: 'Container Health', desc: 'Podman profile integrity and mount verification' },
    { layer: 'L4', name: 'Failure Mining', desc: 'Historical failure analysis for regression patterns' },
    { layer: 'L5', name: 'Proposals', desc: 'Automated remediation proposals from mined failures' },
    { layer: 'L6', name: 'Validation Gates', desc: 'Pass/fail gates blocking deployment on regressions' },
    { layer: 'L7', name: 'Version Control', desc: 'Config and dotfile versioning with diff tracking' },
    { layer: 'L8', name: 'Routing', desc: 'Traffic and workload routing across validation layers' },
    { layer: 'L9', name: 'Benefit Measurement', desc: 'Risk reduction quantification (FAIR model)' },
    { layer: 'L10', name: 'Full Stack Integration', desc: 'End-to-end platform validation across all components' },
  ]

  const quickStartCode = `# Clone the repository
git clone https://github.com/CR1MS0N-Operator/nightforge.git
cd nightforge

# Review what will be installed
less manifests/host-packages.txt
less docs/INSTALL.md

# Deploy core dotfiles (GNU stow layout)
./scripts/apply-dotfiles.sh

# Install system packages (dry run first)
./install.sh --profile solo-operator --dry-run

# Run the full validation harness
harnessd validate --all`

  const harnessdCode = `# Start the harnessd dashboard
harnessd serve --listen 127.0.0.1:9191

# Validate all 10 layers
harnessd validate --all

# Check specific layer
harnessd validate --layer 6  # Validation gates

# View harness history
harnessd sessions --last 10

# MITRE ATT&CK technique logging
mitre log --technique T1078 --status active`

  return (
    <DetailPageLayout 
      title="NightForge"
      subtitle="The Kali Linux of the Agentic AI Age"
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
            <div className="w-20 h-20 bg-indigo-500/20 rounded-lg flex items-center justify-center border border-indigo-500/30 mr-6">
              <span className="text-4xl">⚒️</span>
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-2">
                NightForge
              </h1>
              <p className="text-xl text-gray-300">
                Reproducible Omarchy-based operator workstation
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-4 mb-8">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
              <span className="text-indigo-400 text-sm font-medium">Flagship</span>
            </div>
            <div className="text-gray-500">·</div>
            <span className="text-sm text-gray-400">Omarchy · Go · Podman</span>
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
              Where Kali Linux defined the penetration testing era, NightForge defines the agentic era — a purpose-built environment where red team operators work alongside AI agents, with automated harness validation, rootless Podman container profiles for workflow isolation, and a 10-layer observability stack.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">The Vision</h3>
                <p className="text-gray-300">
                  Built on Omarchy (opinionated Arch Linux + Hyprland), NightForge is the measurement and mobilization layer of the CR1MS0N continuous adversarial validation platform. It turns findings into proposals, gates, and measured benefit.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-3">The Platform</h3>
                <p className="text-gray-300">
                  NightForge is where validation evidence becomes decisions: the 10-layer harness turns findings from the rest of the platform into proposals, gates, and measured benefit — closing the loop instead of stopping at a report.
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
                className="bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm p-6 hover:border-indigo-500/30 transition-colors"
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

        {/* 10-Layer Validation Harness */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">10-Layer Validation Harness</h2>
          <div className="bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm p-8">
            <p className="text-gray-300 mb-6">
              The harness pipeline orchestrates continuous adversarial validation — from config checks to full-stack integration testing.
            </p>
            <div className="space-y-3">
              {validationLayers.map((layer, index) => (
                <motion.div
                  key={layer.layer}
                  className="flex items-center space-x-4 p-3 rounded-lg bg-gray-900/50 hover:bg-gray-900/80 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
                >
                  <span className="text-sm font-mono text-indigo-400 w-8">{layer.layer}</span>
                  <span className="text-white font-medium w-48">{layer.name}</span>
                  <span className="text-gray-400 text-sm">{layer.desc}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Architecture */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Architecture</h2>
          <div className="bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm p-8">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-lg flex items-center justify-center border border-blue-500/30 mx-auto mb-4">
                  <span className="text-2xl">🖥️</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Operator Workstation</h3>
                <p className="text-gray-300 text-sm">
                  Omarchy + Hyprland + Niri with Material-You theming and rootless Podman toolchains
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-lg flex items-center justify-center border border-purple-500/30 mx-auto mb-4">
                  <span className="text-2xl">🔄</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Validation Pipeline</h3>
                <p className="text-gray-300 text-sm">
                  10-layer harness orchestrated by harnessd — failure mining through full-stack integration
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-lg flex items-center justify-center border border-green-500/30 mx-auto mb-4">
                  <span className="text-2xl">📡</span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">Observability</h3>
                <p className="text-gray-300 text-sm">
                  OTel traces, Prometheus metrics, Grafana dashboards, Langfuse for AI agent evaluation
                </p>
              </div>
            </div>

            <Callout type="info" title="Platform Integration">
              NightForge is the mobilization layer of the CR1MS0N continuous adversarial validation platform, working alongside V3IL (infrastructure), c4 (C2 validation), and Lant3rn (identity exposure).
            </Callout>
          </div>
        </motion.section>

        {/* Code Examples */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Quick Start</h2>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Installation</h3>
              <CodeBlock
                code={quickStartCode}
                language="bash"
                title="NightForge Setup"
              />
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Using harnessd</h3>
              <CodeBlock
                code={harnessdCode}
                language="bash"
                title="Validation Harness Commands"
              />
            </div>
          </div>
        </motion.section>

        {/* Tech Stack */}
        <motion.section
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <h2 className="text-3xl font-bold text-white mb-8">Tech Stack</h2>
          <div className="bg-gray-800/30 rounded-lg border border-gray-700/50 backdrop-blur-sm p-8">
            <div className="flex flex-wrap gap-3">
              {['Omarchy', 'Arch Linux', 'Hyprland', 'Niri', 'Go', 'Bash', 'Podman', 'CUE', 'OpenTelemetry', 'Prometheus', 'Grafana', 'Langfuse', 'Quickshell', 'Matugen'].map((tech) => (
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
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="flex justify-center space-x-8 mb-6">
            <a
              href="https://github.com/CR1MS0N-Operator/nightforge"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
            >
              <span className="text-xl">🐙</span>
              <span>GitHub Repository</span>
            </a>
            <a
              href="https://github.com/CR1MS0N-Operator/nightforge/issues"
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
