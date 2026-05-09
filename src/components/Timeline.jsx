import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import MediaCard from './MediaCard'

export default function Timeline({ groupedMedia, onCardClick }) {
  const sortedKeys = Object.keys(groupedMedia).sort((a, b) => b.localeCompare(a))

  const formatMonth = (key) => {
    const [year, month] = key.split('-')
    const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
    return { year, month, monthName: monthNames[parseInt(month) - 1] }
  }

  return (
    <div className="relative">
      {sortedKeys.map((key, groupIndex) => {
        const { year, monthName } = formatMonth(key)
        const items = groupedMedia[key]

        return (
          <TimelineGroup
            key={key}
            year={year}
            monthName={monthName}
            items={items}
            index={groupIndex}
            onCardClick={onCardClick}
          />
        )
      })}
    </div>
  )
}

function TimelineGroup({ year, monthName, items, index, onCardClick }) {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative mb-12"
    >
      {/* Timeline Line */}
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-pink-500 via-purple-500 to-cyan-500" />

      {/* Month Header */}
      <div className="relative flex items-center gap-4 mb-6">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center shadow-lg z-10">
          <span className="text-white font-bold text-lg">{monthName[0]}</span>
        </div>
        <div className="flex-1">
          <h3 className="font-quicksand text-2xl font-bold text-white">
            {year}年 {monthName}
          </h3>
          <p className="text-white/50 text-sm font-nunito">{items.length} 个美好时刻</p>
        </div>
      </div>

      {/* Media Grid */}
      <div className="ml-6 md:ml-0 md:pl-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, itemIndex) => (
            <MediaCard
              key={item.id}
              media={item}
              index={itemIndex}
              onClick={() => onCardClick(items.findIndex(i => i.id === item.id) + getOffset(items, items.slice(0, items.indexOf(item))))}
            />
          ))}
        </div>
      </div>

      {/* Decorative Elements */}
      <motion.div
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="absolute -top-4 right-0 text-4xl opacity-20"
      >
        ✨
      </motion.div>
    </motion.div>
  )
}

function getOffset(items, beforeItems) {
  return 0
}
