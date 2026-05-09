import { motion } from 'framer-motion'
import MediaCard from './MediaCard'

export default function MediaGrid({ media, onCardClick }) {
  if (media.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20"
      >
        <div className="text-8xl mb-6">👶</div>
        <h3 className="font-quicksand text-2xl text-white/80 mb-2">还没有记录哦~</h3>
        <p className="text-white/50 font-nunito">快来添加第一张照片吧！</p>
      </motion.div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {media.map((item, index) => (
        <MediaCard
          key={item.id}
          media={item}
          index={index}
          onClick={() => onCardClick(index)}
        />
      ))}
    </div>
  )
}
