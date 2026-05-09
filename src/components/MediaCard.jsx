import { motion } from 'framer-motion'
import { Calendar, Play } from 'lucide-react'

export default function MediaCard({ media, onClick, index }) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="media-card relative group rounded-2xl overflow-hidden cursor-pointer"
      onClick={onClick}
      style={{ gridRowEnd: `span ${media.size || 25}` }}
    >
      <div className="relative w-full h-full">
        {media.type === 'video' ? (
          <>
            <img
              src={media.thumbnail || 'https://picsum.photos/400/300'}
              alt={media.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1, opacity: 1 }}
                className="p-4 rounded-full bg-white/20 backdrop-blur-sm"
              >
                <Play className="w-8 h-8 text-white fill-white" />
              </motion.div>
            </div>
            <div className="absolute top-3 right-3 px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm flex items-center gap-1">
              <Play className="w-3 h-3 text-white fill-white" />
              <span className="text-xs text-white font-nunito">视频</span>
            </div>
          </>
        ) : (
          <img
            src={media.src}
            alt={media.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-purple-500/10 to-cyan-500/20" />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
        <div className="flex items-center gap-2 text-white/90 mb-2">
          <Calendar className="w-4 h-4" />
          <span className="text-sm font-nunito">{formatDate(media.date)}</span>
        </div>
        {media.title && (
          <h3 className="font-quicksand font-semibold text-white text-lg truncate">
            {media.title}
          </h3>
        )}
      </div>

      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="absolute inset-0 rounded-2xl border-2 border-pink-500/30 shadow-glow-pink" />
      </div>
    </motion.div>
  )
}
