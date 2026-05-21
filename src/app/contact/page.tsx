'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

const contactMethods = [
  {
    platform: 'Email',
    value: 'Darrius.G@proton.me',
    icon: '📧',
    description: 'Best for security inquiries, consultation requests, and project discussions',
    link: 'mailto:Darrius.G@proton.me'
  },
  {
    platform: 'GitHub',
    value: 'github.com/AzraelSec',
    icon: '💻',
    description: 'Research repositories, tooling, and security writeups',
    link: 'https://github.com/AzraelSec'
  },
  {
    platform: 'LinkedIn',
    value: 'linkedin.com/in/darrius-grate',
    icon: '💼',
    description: 'Professional network and security community engagement',
    link: 'https://www.linkedin.com/in/darrius-grate/'
  },
  {
    platform: 'Research Site',
    value: 'azraelsec.github.io',
    icon: '🔬',
    description: 'Published research, whitepapers, and technical deep-dives',
    link: 'https://azraelsec.github.io'
  }
]

const trustPoints = [
  {
    title: 'Research-Driven Approach',
    description: 'Methodical vulnerability discovery, reproducible exploit chains, and documented findings.'
  },
  {
    title: 'Disciplined Methodology',
    description: 'Clear scope, structured recon-to-delivery pipeline, and documentation-first execution.'
  },
  {
    title: 'Client-Focused Execution',
    description: 'Direct communication, actionable remediation guidance, and post-engagement support.'
  }
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Use environment variable for Formspree endpoint
      const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || 'mjkalgaj';
      
      // Create FormData object (Formspree's expected format)
      const formDataObj = new FormData();
      formDataObj.append('name', formData.name);
      formDataObj.append('email', formData.email);
      formDataObj.append('company', formData.company);
      formDataObj.append('subject', formData.subject);
      formDataObj.append('message', formData.message);
      
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        body: formDataObj,
        headers: {
          'Accept': 'application/json'
        }
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', company: '', subject: '', message: '' })
      } else {
        // Enhanced error logging for debugging
        const errorData = await response.json().catch(() => ({}))
        console.error('Formspree error:', {
          status: response.status,
          statusText: response.statusText,
          error: errorData,
          formspreeId: formspreeId
        })
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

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
                Contact Azrael Security
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Security research, penetration testing, and vulnerability assessment. Let's discuss your engagement.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Form & Info Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Send a Message</h2>
                  
                  {submitStatus === 'success' && (
                    <div className="mb-6 p-4 bg-green-900/50 border border-green-500/50 rounded-lg">
                      <p className="text-green-400">Message sent successfully! I'll get back to you within 24 hours.</p>
                    </div>
                  )}
                  
                  {submitStatus === 'error' && (
                    <div className="mb-6 p-4 bg-[#8B6FEF]/20 border border-[#8B6FEF]/50 rounded-lg">
                      <p className="text-[#8B6FEF]">There was an error sending your message. Please try again or contact me directly via email.</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6" aria-label="Contact form">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                          Name <span className="text-[#8B6FEF]">*</span>
                          <span className="sr-only">(required)</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          aria-required="true"
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-[#8B6FEF] focus:ring-1 focus:ring-[#8B6FEF] transition-colors"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                          Email <span className="text-[#8B6FEF]">*</span>
                          <span className="sr-only">(required)</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          aria-required="true"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-[#8B6FEF] focus:ring-1 focus:ring-[#8B6FEF] transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
                        Organization
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        autoComplete="organization"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-[#8B6FEF] focus:ring-1 focus:ring-[#8B6FEF] transition-colors"
                        placeholder="Company or organization name"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                        Subject <span className="text-[#8B6FEF]">*</span>
                        <span className="sr-only">(required)</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        aria-required="true"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-[#8B6FEF] focus:ring-1 focus:ring-[#8B6FEF] transition-colors"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="pentest">Penetration Test Request</option>
                        <option value="vuln-research">Vulnerability Research</option>
                        <option value="consultation">Security Consultation</option>
                        <option value="collaboration">Research Collaboration</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                        Message <span className="text-[#8B6FEF]">*</span>
                        <span className="sr-only">(required)</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        aria-required="true"
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-[#8B6FEF] focus:ring-1 focus:ring-[#8B6FEF] transition-colors resize-none"
                        placeholder="Describe your engagement scope, research interest, or security needs..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-6 py-4 bg-gradient-to-r from-[#8B6FEF] to-purple-600 text-white font-semibold rounded-lg hover:from-[#7B5FE0] hover:to-purple-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                </div>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="space-y-8"
              >
                {/* Contact Methods */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Get in Touch</h2>
                  <div className="space-y-6">
                    {contactMethods.map((method, index) => (
                      <motion.div
                        key={method.platform}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                        className="flex items-start space-x-4"
                      >
                        <span className="text-2xl">{method.icon}</span>
                        <div>
                          <h3 className="text-lg font-semibold text-white">{method.platform}</h3>
                          <a 
                            href={method.link} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[#8B6FEF] font-medium hover:text-[#9B7FF5] transition-colors"
                          >
                            {method.value}
                          </a>
                          <p className="text-gray-300 text-sm">{method.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Response Time */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8">
                  <h3 className="text-xl font-bold text-white mb-4">Response Time</h3>
                  <p className="text-gray-300 mb-4">
                    I typically respond to inquiries within <strong className="text-[#8B6FEF]">24 hours</strong> during business days.
                  </p>
                  <div className="space-y-2 text-sm text-gray-300">
                    <p>• <strong>General inquiries:</strong> 24-48 hours</p>
                    <p>• <strong>Engagement discussions:</strong> 12-24 hours</p>
                    <p>• <strong>Urgent security issues:</strong> Same day</p>
                  </div>
                </div>

                {/* What to Expect */}
                <div className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8">
                  <h3 className="text-xl font-bold text-white mb-4">What to Expect</h3>
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Scope review and engagement planning
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Structured methodology with clear milestones
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Regular status updates throughout the engagement
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-green-400 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Comprehensive report with actionable remediation
                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trust Building Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white via-[#8B6FEF] to-[#C8D0DC] bg-clip-text text-transparent">
                Why Azrael Security
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Rigorous methodology meets practical security expertise
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {trustPoints.map((point, index) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 + index * 0.1 }}
                  className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8 text-center hover:border-[#8B6FEF]/50 transition-all duration-300 hover:shadow-lg hover:shadow-[#8B6FEF]/10"
                >
                  <h3 className="text-xl font-bold text-white mb-4">{point.title}</h3>
                  <p className="text-gray-300">{point.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
  )
}
