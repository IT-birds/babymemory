import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Grid, Clock, SlidersHorizontal, Sparkles } from 'lucide-react'
import MediaGrid from '../components/MediaGrid'
import Timeline from '../components/Timeline'
import Lightbox from '../components/Lightbox'
import { useMedia } from '../store/MediaContext'

export default function Gallery() {
  const { media, groupedByMonth, loading, viewMode, setViewMode } = useMedia()
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const handleCardClick = (index) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
  }

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-sm text-purple-400 font-nunito">时光相册</span>
          </div>
          <h1 className="font-quicksand text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text-pink">成长记忆</span>
          </h1>
          <p className="text-white/60 font-nunito max-w-xl mx-auto">
            按时间顺序整理的每一个珍贵时刻
          </p>
        </motion.div>

        {/* View Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center gap-4 mb-10"
        >
          <div className="glass rounded-2xl p-1.5 flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all ${
                viewMode === 'grid'
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span className="font-nunito text-sm">网格视图</span>
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all ${
                viewMode === 'timeline'
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span className="font-nunito text-sm">时间轴</span>
            </button>
          </div>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
            >
              {[...Array(12)].map((_, i) => (
                <div key={i} className="aspect-square rounded-2xl skeleton" />
              ))}
            </motion.div>
          ) : viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <MediaGrid media={media} onCardClick={handleCardClick} />
            </motion.div>
          ) : (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Timeline groupedMedia={groupedByMonth} onCardClick={handleCardClick} />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stats Bar */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 flex items-center justify-center gap-6 text-white/50 font-nunito text-sm"
          >
            <span>共 {media.length} 个记忆</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span>{Object.keys(groupedByMonth).length} 个月份</span>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            media={media}
            currentIndex={currentIndex}
            onClose={() => setLightboxOpen(false)}
            onNavigate={setCurrentIndex}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
