import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCcw, Calendar, Play, Pause } from 'lucide-react'

export default function Lightbox({ media, currentIndex, onClose, onNavigate }) {
  const [scale, setScale] = useState(1)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef(null)
  const currentMedia = media[currentIndex]

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === '+' || e.key === '=') handleZoomIn()
      if (e.key === '-') handleZoomOut()
      if (e.key === '0') setScale(1)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentIndex])

  useEffect(() => {
    if (currentMedia?.type === 'video' && videoRef.current) {
      if (isPlaying) {
        videoRef.current.play()
      } else {
        videoRef.current.pause()
      }
    }
  }, [isPlaying, currentMedia])

  const handlePrev = () => {
    if (currentIndex > 0) {
      onNavigate(currentIndex - 1)
      setScale(1)
      setPosition({ x: 0, y: 0 })
    }
  }

  const handleNext = () => {
    if (currentIndex < media.length - 1) {
      onNavigate(currentIndex + 1)
      setScale(1)
      setPosition({ x: 0, y: 0 })
    }
  }

  const handleZoomIn = () => setScale(prev => Math.min(prev + 0.25, 3))
  const handleZoomOut = () => setScale(prev => Math.max(prev - 0.25, 0.5))
  const handleReset = () => {
    setScale(1)
    setPosition({ x: 0, y: 0 })
  }

  const handleMouseDown = (e) => {
    if (scale > 1) {
      setIsDragging(true)
      setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y })
    }
  }

  const handleMouseMove = (e) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      })
    }
  }

  const handleMouseUp = () => setIsDragging(false)

  const handleWheel = (e) => {
    e.preventDefault()
    if (e.deltaY < 0) handleZoomIn()
    else handleZoomOut()
  }

  if (!currentMedia) return null

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center"
    >
      <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" onClick={onClose} />

      <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center gap-4">
          <div className="glass rounded-xl px-4 py-2 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-pink-400" />
            <span className="text-white/80 font-nunito">{formatDate(currentMedia.date)}</span>
          </div>
          {currentMedia.title && (
            <div className="glass rounded-xl px-4 py-2">
              <span className="text-white/80 font-nunito">{currentMedia.title}</span>
            </div>
          )}
        </div>
        <button onClick={onClose} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
          <X className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-center gap-4 p-4 bg-gradient-to-t from-black/50 to-transparent">
        <button onClick={handleZoomOut} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
          <ZoomOut className="w-5 h-5 text-white" />
        </button>
        <button onClick={handleReset} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
          <RotateCcw className="w-5 h-5 text-white" />
        </button>
        <button onClick={handleZoomIn} className="p-3 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
          <ZoomIn className="w-5 h-5 text-white" />
        </button>
      </div>

      {currentIndex > 0 && (
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <ChevronLeft className="w-8 h-8 text-white" />
        </motion.button>
      )}
      {currentIndex < media.length - 1 && (
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-4 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <ChevronRight className="w-8 h-8 text-white" />
        </motion.button>
      )}

      <div className="relative max-w-[90vw] max-h-[85vh] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            {currentMedia.type === 'video' ? (
              <div className="relative">
                <video
                  ref={videoRef}
                  src={currentMedia.videoSrc}
                  className="max-w-[90vw] max-h-[80vh] rounded-2xl shadow-2xl"
                  controls={false}
                  onClick={() => setIsPlaying(!isPlaying)}
                />
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-6 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors"
                >
                  {isPlaying ? (
                    <Pause className="w-12 h-12 text-white" />
                  ) : (
                    <Play className="w-12 h-12 text-white ml-1" />
                  )}
                </button>
              </div>
            ) : (
              <motion.img
                src={currentMedia.src}
                alt={currentMedia.title || 'Memory'}
                className="max-w-[90vw] max-h-[80vh] rounded-2xl shadow-2xl cursor-grab active:cursor-grabbing"
                style={{
                  transform: `scale(${scale}) translate(${position.x / scale}px, ${position.y / scale}px)`,
                  transition: isDragging ? 'none' : 'transform 0.2s ease-out'
                }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onWheel={handleWheel}
                draggable={false}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 glass rounded-full px-4 py-2">
        <span className="text-white/80 font-nunito text-sm">{currentIndex + 1} / {media.length}</span>
      </div>
    </motion.div>
  )
}
