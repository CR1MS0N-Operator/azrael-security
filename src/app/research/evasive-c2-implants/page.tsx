'use client'

import { motion } from 'framer-motion'
import DetailPageLayout from '@/components/DetailPageLayout'
import Callout from '@/components/Callout'

export default function WriteupsSpotlightPost() {
  return (
    <DetailPageLayout
      title="StackSmash re-2"
      subtitle="Executive report / Tracing a stripped 64-bit ELF validator"
      breadcrumb={{ label: 'Research', href: '/research' }}
    >
      <div className="max-w-4xl mx-auto px-6 py-12">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Callout
            type="info"
            title="Focus"
          >
            A constraints-first investigation of a stripped 64-bit Linux binary: trace format checks, hex decoding, and a custom XOR/OR comparison, then validate the result. The published source retains the evidence and redacted challenge material.
          </Callout>
        </motion.div>

        <section className="bg-gray-800/30 border border-gray-700/50 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-white mb-4">What the analysis establishes</h2>
          <ul className="text-gray-300 space-y-3">
            <li>• Static reconnaissance identifies early format constraints.</li>
            <li>• Dynamic tracing connects decoding, buffer construction, and comparison.</li>
            <li>• The final input is validated; the challenge flag remains redacted.</li>
            <li>• Stripping increases effort but does not protect deterministic client-side validation.</li>
          </ul>
        </section>

        <section className="bg-gray-800/30 border border-gray-700/50 rounded-xl p-8">
          <h2 className="text-2xl font-semibold text-white mb-4">Where to read</h2>
          <p className="text-gray-300 leading-relaxed">
            The complete writeup, screenshots, and defensive notes live in the security-research repository. This overview does not replace the original technical record.
          </p>
          <div className="mt-4">
            <a
              href="https://github.com/CR1MS0N-Operator/security-research/blob/main/techniques/linux/re/re-2/README.md"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-400 hover:text-red-300 underline"
            >
               Read the full writeup ↗
            </a>
          </div>
        </section>
      </div>
    </DetailPageLayout>
  )
}
