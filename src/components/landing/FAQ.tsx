import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: 'How does it actually work?',
    answer: 'Our AI understands your requirements in natural language, then generates the complete codebase for your application. It handles frontend, backend, database schema, and even deployment configuration. Think of it as pair programming with a super-intelligent partner who never sleeps.',
    category: 'General',
  },
  {
    question: 'What technologies do you support?',
    answer: 'We support modern web technologies including React, Next.js, Node.js, Express, PostgreSQL, MongoDB, and more. We can also integrate with popular services like Stripe, Firebase, AWS, and GitHub. The AI stays up-to-date with the latest frameworks and best practices.',
    category: 'Technical',
  },
  {
    question: 'Can I customize the generated code?',
    answer: 'Absolutely! The code is yours to modify. You can edit it directly, ask the AI to make changes, or use it as a starting point. We generate clean, well-documented code that follows industry best practices, making it easy to understand and extend.',
    category: 'Code',
  },
  {
    question: 'How do I deploy my app?',
    answer: 'Deployment is built-in. With a single command or click, your app can be deployed to platforms like Vercel, Netlify, or AWS. We handle the configuration, environment variables, and even CI/CD setup. Your app is live on the internet as soon as you finish building it.',
    category: 'Deployment',
  },
  {
    question: 'Is my data secure?',
    answer: 'Security is our top priority. All your code and data are encrypted at rest and in transit. We never store your application code or user data. You maintain full control over your intellectual property and can export your project at any time.',
    category: 'Security',
  },
  {
    question: 'What does it cost?',
    answer: 'We offer a free tier for personal projects and small applications. For teams and commercial use, we have flexible pricing plans based on your needs. There are no hidden fees - you only pay for what you use. Contact us for custom enterprise pricing.',
    category: 'Pricing',
  },
]

const categories = ['All', 'General', 'Technical', 'Code', 'Deployment', 'Security', 'Pricing']

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredFaqs = selectedCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="relative min-h-screen py-20 px-4">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal-light to-charcoal" />
      
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(132, 204, 22, 0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(132, 204, 22, 0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-6">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Frequently Asked
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Everything you need to know
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-lg shadow-primary/30'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => (
            <motion.div
              key={index}
              className="rounded-2xl glass border border-white/10 overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-white/5 transition-colors duration-300"
              >
                <div className="flex items-center gap-4">
                  <motion.span 
                    className="text-2xl"
                    animate={{ rotate: openIndex === index ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    →
                  </motion.span>
                  <span className="text-xl font-semibold text-white">
                    {faq.question}
                  </span>
                </div>
                <span className="text-sm text-gray-400 bg-white/10 px-3 py-1 rounded-full">
                  {faq.category}
                </span>
              </button>

              {/* Answer */}
              <AnimatePresence mode="wait">
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6"
                  >
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <p className="text-gray-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* No results */}
        {filteredFaqs.length === 0 && (
          <motion.div 
            className="text-center py-16"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-2xl text-gray-400 mb-4">No FAQs found for this category</p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="text-primary hover:text-primary-light transition-colors"
            >
              Show all FAQs
            </button>
          </motion.div>
        )}
      </div>

      {/* Floating elements */}
      <motion.div 
        className="absolute top-1/4 right-10 w-16 h-16 bg-primary/10 rounded-2xl"
        animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div 
        className="absolute bottom-1/4 left-10 w-24 h-24 bg-secondary/10 rounded-2xl"
        animate={{ y: [0, 20, 0], rotate: [0, -10, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 1 }}
      />
    </section>
  )
}
