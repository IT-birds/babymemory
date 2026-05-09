import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Image, Calendar, Sparkles } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import MediaGrid from '../components/MediaGrid'
import Lightbox from '../components/Lightbox'
import { useMedia } from '../store/MediaContext'

export default function Home() {
  const { media, loading } = useMedia()
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const latestMedia = media.slice(0, 8)

  const handleCardClick = (index) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
  }

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Latest Photos Section */}
      <section className="relative py-20 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20 mb-4"
            >
              <Sparkles className="w-4 h-4 text-pink-400" />
              <span className="text-sm text-pink-400 font-nunito">精彩时刻</span>
            </motion.div>
            <h2 className="font-quicksand text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text-pink">最新照片</span>
            </h2>
            <p className="text-white/60 font-nunito max-w-xl mx-auto">
              每一个笑容都是时光的礼物，每一次记录都是爱的见证
            </p>
          </motion.div>

          {/* Photo Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="aspect-square rounded-2xl skeleton" />
              ))}
            </div>
          ) : (
            <MediaGrid media={latestMedia} onCardClick={handleCardClick} />
          )}

          {/* View More Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link to="/gallery">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-white font-nunito font-semibold shadow-lg hover:shadow-pink-500/30 transition-shadow"
              >
                <Image className="w-5 h-5" />
                查看全部相册
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent" />
        
        <div className="max-w-5xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-quicksand text-4xl md:text-5xl font-bold mb-4 text-white">
              为什么选择我们
            </h2>
            <p className="text-white/60 font-nunito">为宝宝记录每一个珍贵时刻</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '📸',
                title: '海量存储',
                desc: '无限空间，存储宝宝成长的每一刻',
                color: 'from-pink-500/20 to-pink-600/10',
                border: 'border-pink-500/30'
              },
              {
                icon: '🎬',
                title: '视频记录',
                desc: '珍贵视频随时回放，永久保存',
                color: 'from-gold/20 to-yellow-600/10',
                border: 'border-yellow-500/30'
              },
              {
                icon: '✨',
                title: '炫酷特效',
                desc: '精美动画和特效，让回忆更加生动',
                color: 'from-purple-500/20 to-purple-600/10',
                border: 'border-purple-500/30'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className={`glass rounded-3xl p-8 border ${feature.border} text-center`}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="font-quicksand text-xl font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-white/60 font-nunito">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-quicksand font-bold text-xl gradient-text-pink">
              BabyMemory
            </span>
          </div>
          <p className="text-white/50 font-nunito text-sm">
            用心记录，珍藏每一个成长瞬间
          </p>
          <p className="text-white/30 font-nunito text-xs mt-2">
            Made with 💕 for our little one
          </p>
        </div>
      </footer>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            media={latestMedia}
            currentIndex={currentIndex}
            onClose={() => setLightboxOpen(false)}
            onNavigate={setCurrentIndex}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
