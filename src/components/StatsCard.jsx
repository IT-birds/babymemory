import { motion } from 'framer-motion'
import { Camera, Film, Calendar } from 'lucide-react'

export default function StatsCard({ icon: Icon, value, label, delay = 0, color = 'pink' }) {
  const colors = {
    pink: 'from-pink-500/20 to-pink-600/10 border-pink-500/30',
    gold: 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30',
    purple: 'from-purple-500/20 to-purple-600/10 border-purple-500/30',
    cyan: 'from-cyan-500/20 to-cyan-600/10 border-cyan-500/30',
  }

  const iconColors = {
    pink: 'text-pink-400',
    gold: 'text-yellow-400',
    purple: 'text-purple-400',
    cyan: 'text-cyan-400',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{ scale: 1.05, y: -5 }}
      className={`relative glass rounded-3xl p-6 overflow-hidden group cursor-pointer`}
    >
      {/* Animated Border Glow */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colors[color]} opacity-50 group-hover:opacity-80 transition-opacity`} />
      
      {/* Corner Decorations */}
      <div className="absolute top-0 left-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-br-full" />
      <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-white/10 to-transparent rounded-tl-full" />

      <div className="relative z-10 flex items-center gap-4">
        <motion.div
          animate={{ 
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity, 
            repeatDelay: 3 
          }}
          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${colors[color]} flex items-center justify-center`}
        >
          <Icon className={`w-7 h-7 ${iconColors[color]}`} />
        </motion.div>
        
        <div>
          <motion.div
            initial={{ value: 0 }}
            animate={{ value }}
            transition={{ duration: 1.5, delay: delay + 0.3, ease: 'easeOut' }}
            className="font-quicksand text-3xl font-bold text-white"
          >
            {value}
          </motion.div>
          <div className="text-sm text-white/60 font-nunito">{label}</div>
        </div>
      </div>

      {/* Shimmer Effect */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </motion.div>
  )
}
