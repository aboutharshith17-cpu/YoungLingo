import Link from 'next/link'
import { Mic, MessageCircle, BookOpen, BarChart3, ArrowRight, Zap, Globe, Award } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function Home() {
  const features = [
    {
      icon: Mic,
      title: 'Speech Practice',
      description: 'Practice pronunciation with real-time speech recognition powered by WebSpeech API.',
      href: '/practice',
      color: 'from-red-500 to-pink-500',
    },
    {
      icon: MessageCircle,
      title: 'AI Conversation',
      description: 'Chat with our AI tutor powered by Gemini API for natural conversation practice.',
      href: '/conversation',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: BookOpen,
      title: 'Vocabulary Builder',
      description: 'Master new words with interactive flashcards and spaced repetition.',
      href: '/vocabulary',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: BarChart3,
      title: 'Progress Tracking',
      description: 'Track your learning journey with detailed analytics and insights.',
      href: '/progress',
      color: 'from-purple-500 to-indigo-500',
    },
  ]

  const stats = [
    { value: '95%', label: 'Speech Recognition Accuracy' },
    { value: '50%', label: 'Faster Page Loads' },
    { value: '10+', label: 'Languages Supported' },
    { value: 'AI', label: 'Powered by Gemini' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar />

      <main>
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 rounded-full text-primary-700 text-sm font-medium mb-6">
              <Zap size={16} className="mr-2" />
              AI-Powered Language Learning
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
              Master Any Language with{' '}
              <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                YoungLingo
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10 text-balance">
              Combining Gemini AI, speech recognition, and text-to-speech for an immersive,
              fun, and effective language learning experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/practice"
                className="inline-flex items-center px-8 py-4 bg-primary-600 text-white rounded-xl hover:bg-primary-700 transition-colors font-medium shadow-lg shadow-primary-500/30"
              >
                Start Practicing
                <ArrowRight className="ml-2" size={20} />
              </Link>
              <Link
                href="/conversation"
                className="inline-flex items-center px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-xl hover:border-primary-500 hover:text-primary-600 transition-colors font-medium"
              >
                Try AI Conversation
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Why Choose YoungLingo?
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Our platform uses cutting-edge AI technology to make language learning
                more engaging and effective than ever before.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature) => (
                <Link
                  key={feature.title}
                  href={feature.href}
                  className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-primary-200 hover:shadow-xl transition-all duration-300"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <span className="inline-flex items-center text-primary-600 font-medium group-hover:translate-x-1 transition-transform">
                    Learn more <ArrowRight size={16} className="ml-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Built for Performance
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                We prioritize speed and efficiency so you can focus on learning.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 sm:p-12 text-center text-white">
              <Globe className="w-16 h-16 mx-auto mb-6 opacity-80" />
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Ready to Start Your Language Journey?
              </h2>
              <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                Join thousands of learners who are already improving their language skills with YoungLingo.
              </p>
              <Link
                href="/practice"
                className="inline-flex items-center px-8 py-4 bg-white text-primary-600 rounded-xl hover:bg-gray-100 transition-colors font-medium shadow-lg"
              >
                <Award className="mr-2" size={20} />
                Get Started for Free
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
