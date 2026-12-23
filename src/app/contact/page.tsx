"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import PageIntro from "@/components/design/PageIntro";

const contactMethods = [
  {
    platform: "Email",
    value: "Darrius.G@proton.me",
    icon: "@",
    description:
      "Best for security inquiries, consultation requests, and project discussions",
    link: "mailto:Darrius.G@proton.me",
  },
  {
    platform: "GitHub",
    value: "github.com/CR1MS0N-Operator",
    icon: "</>",
    description: "Research repositories, tooling, and security writeups",
    link: "https://github.com/CR1MS0N-Operator",
  },
  {
    platform: "LinkedIn",
    value: "linkedin.com/in/darrius-grate",
    icon: "in",
    description: "Professional network and security community outreach",
    link: "https://www.linkedin.com/in/darrius-grate/",
  },
];

const trustPoints = [
  {
    title: "Research-Driven Approach",
    description:
      "Methodical vulnerability discovery, reproducible exploit chains, and documented findings.",
  },
  {
    title: "Disciplined Methodology",
    description:
      "Clear scope, structured recon-to-delivery pipeline, and documentation-first execution.",
  },
  {
    title: "Operator-Validated Execution",
    description:
      "Original security research, reproducible findings, and community-driven disclosure. Every capability is validated through live operational testing.",
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Use environment variable for Formspree endpoint
      const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID || "mjkalgaj";

      // Create FormData object (Formspree's expected format)
      const formDataObj = new FormData();
      formDataObj.append("name", formData.name);
      formDataObj.append("email", formData.email);
      formDataObj.append("company", formData.company);
      formDataObj.append("subject", formData.subject);
      formDataObj.append("message", formData.message);

      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        body: formDataObj,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          company: "",
          subject: "",
          message: "",
        });
      } else {
        // Enhanced error logging for debugging
        const errorData = await response.json().catch(() => ({}));
        console.error("Formspree error:", {
          status: response.status,
          statusText: response.statusText,
          error: errorData,
          formspreeId: formspreeId,
        });
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact-page">
      <PageIntro
        number="04"
        label="OPEN A CHANNEL"
        title={
          <>
            LET’S COMPARE
            <br />
            NOTES
          </>
        }
      >
        Offensive security research, adversarial simulation, and capability
        development. Open to collaboration and research discussions.
      </PageIntro>
      <div className="legacy-content text-[var(--paper)]">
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
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Send a Message
                  </h2>

                  {submitStatus === "success" && (
                    <div
                      role="status"
                      className="mb-6 p-4 bg-brand-forest-900/50 border border-brand-forest-500/50 rounded-lg"
                    >
                      <p className="text-brand-forest-400">
                        Message sent successfully. Thank you for getting in
                        touch.
                      </p>
                    </div>
                  )}

                  {submitStatus === "error" && (
                    <div
                      role="alert"
                      className="mb-6 p-4 bg-brand-crimson-500/20 border border-brand-crimson-500/50 rounded-lg"
                    >
                      <p className="text-brand-crimson-500">
                        There was an error sending your message. Please try
                        again or contact me directly via email.
                      </p>
                    </div>
                  )}

                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    aria-label="Contact form"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-sm font-medium text-gray-300 mb-2"
                        >
                          Name <span className="text-brand-crimson-500">*</span>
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
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-brand-crimson-500 focus:ring-1 focus:ring-brand-crimson-500 transition-colors"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-gray-300 mb-2"
                        >
                          Email <span className="text-brand-crimson-500">*</span>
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
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-brand-crimson-500 focus:ring-1 focus:ring-brand-crimson-500 transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Organization
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        autoComplete="organization"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-brand-crimson-500 focus:ring-1 focus:ring-brand-crimson-500 transition-colors"
                        placeholder="Company or organization name"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Subject <span className="text-brand-crimson-500">*</span>
                        <span className="sr-only">(required)</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        aria-required="true"
                        value={formData.subject}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-brand-crimson-500 focus:ring-1 focus:ring-brand-crimson-500 transition-colors"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="offensive-security">
                          Offensive Security Research
                        </option>
                        <option value="vuln-research">
                          Vulnerability Research
                        </option>
                        <option value="consultation">
                          Security Consultation
                        </option>
                        <option value="collaboration">
                          Research Collaboration
                        </option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Message <span className="text-brand-crimson-500">*</span>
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
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:border-brand-crimson-500 focus:ring-1 focus:ring-brand-crimson-500 transition-colors resize-none"
                        placeholder="Describe your research interest, collaboration idea, or security topic..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-6 py-4 bg-gradient-to-r from-brand-crimson-500 to-brand-crimson-600 text-white font-semibold rounded-lg hover:from-brand-purple-600 hover:to-brand-purple-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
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
                  <h2 className="text-2xl font-bold text-white mb-6">
                    Get in Touch
                  </h2>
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
                          <h3 className="text-lg font-semibold text-white">
                            {method.platform}
                          </h3>
                          <a
                            href={method.link}
                            {...(!method.link.startsWith("mailto") && {
                              target: "_blank",
                              rel: "noopener noreferrer",
                            })}
                            className="text-brand-crimson-500 font-medium hover:text-brand-purple-400 transition-colors"
                          >
                            {method.value}
                          </a>
                          <p className="text-gray-300 text-sm">
                            {method.description}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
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
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white via-brand-crimson-500 to-brand-platinum-300 bg-clip-text text-transparent">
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
                  className="bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-xl p-8 text-center hover:border-brand-crimson-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-brand-crimson-500/10"
                >
                  <h3 className="text-xl font-bold text-white mb-4">
                    {point.title}
                  </h3>
                  <p className="text-gray-300">{point.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
