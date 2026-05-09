import { createContext, useContext, useState, useEffect } from 'react'

const MediaContext = createContext()

// 支持的文件格式
const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp']
const VIDEO_EXTENSIONS = ['mp4', 'webm', 'ogg', 'mov']

// 从文件名提取日期信息
const extractDateFromFilename = (filename) => {
  // 尝试从文件名提取日期，格式如: 2024-01-15_xxx.jpg 或 IMG_20240115_xxx.jpg
  const datePatterns = [
    /(\d{4})[-_](\d{2})[-_](\d{2})/,  // 2024-01-15 或 2024_01_15
    /(\d{4})(\d{2})(\d{2})/,           // 20240115
    /(\d{2})(\d{2})(\d{4})/,            // 15012024
  ]
  
  for (const pattern of datePatterns) {
    const match = filename.match(pattern)
    if (match) {
      if (pattern === datePatterns[0]) {
        return { year: match[1], month: match[2], day: match[3] }
      } else if (pattern === datePatterns[1]) {
        return { year: match[1], month: match[2], day: match[3] }
      } else {
        return { year: match[3], month: match[2], day: match[1] }
      }
    }
  }
  return null
}

// 生成演示数据
const generateDemoMedia = () => {
  const media = []
  const years = ['2024', '2025']
  const months = ['01', '02', '03', '04', '05', '06']
  const titles = [
    '第一天回家', '满月照', '百天纪念', '学抬头', '第一次微笑', 
    '洗澡时光', '睡眠中', '换尿布中', '喝奶中', '晒太阳',
    '玩耍时刻', '户外活动', '生日派对', '家庭聚会', '节日庆祝'
  ]
  
  let id = 1
  years.forEach(year => {
    months.forEach((month) => {
      const count = Math.floor(Math.random() * 3) + 1
      for (let i = 0; i < count; i++) {
        media.push({
          id: id++,
          src: `https://picsum.photos/seed/${id}/600/${350 + Math.floor(Math.random() * 250)}`,
          thumbnail: null,
          videoSrc: null,
          type: 'photo',
          title: titles[Math.floor(Math.random() * titles.length)],
          date: `${year}-${month}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
          year,
          month,
          size: Math.floor(Math.random() * 35) + 20
        })
      }
    })
  })
  
  return media
}

// 扫描本地媒体文件
const scanLocalMedia = async () => {
  const media = []
  let id = 1
  
  try {
    // 使用 import.meta.glob 扫描 public/media 目录
    const allFiles = import.meta.glob('/public/media/**/*', { eager: true })
    
    for (const [path, file] of Object.entries(allFiles)) {
      const filename = path.split('/').pop()
      const ext = filename.split('.').pop().toLowerCase()
      const pathParts = path.split('/')
      
      // 提取年月目录
      const yearIndex = pathParts.indexOf('media') + 1
      const monthIndex = yearIndex + 1
      const year = pathParts[yearIndex] || 'unknown'
      const month = pathParts[monthIndex] || '01'
      
      // 确定媒体类型
      let type = 'photo'
      let src = null
      let videoSrc = null
      
      if (VIDEO_EXTENSIONS.includes(ext)) {
        type = 'video'
        videoSrc = path.replace('/public', '')
      } else if (IMAGE_EXTENSIONS.includes(ext)) {
        type = 'photo'
        src = path.replace('/public', '')
      } else {
        continue
      }
      
      // 从文件名提取日期
      const dateInfo = extractDateFromFilename(filename)
      const mediaDate = dateInfo 
        ? `${dateInfo.year}-${dateInfo.month}-${dateInfo.day}`
        : `${year}-${month}-01`
      
      // 清理标题（去掉扩展名和日期前缀）
      let title = filename
        .replace(/\.(jpg|jpeg|png|gif|webp|bmp|mp4|webm|ogg|mov)$/i, '')
        .replace(/^\d{4}[-_]\d{2}[-_]\d{2}[-_]?/, '')
        .replace(/^IMG[-_]?\d{8}[-_]?/, '')
        .replace(/[-_]/g, ' ')
        .trim() || `记忆 ${id}`
      
      media.push({
        id: id++,
        src,
        thumbnail: type === 'video' ? src?.replace(/\.(mp4|webm|ogg|mov)$/i, '.jpg') : null,
        videoSrc,
        type,
        title,
        date: mediaDate,
        year: dateInfo?.year || year,
        month: dateInfo?.month || month,
        size: Math.floor(Math.random() * 35) + 20
      })
    }
  } catch (error) {
    console.warn('扫描本地媒体文件失败:', error)
  }
  
  return media
}

export function MediaProvider({ children }) {
  const [media, setMedia] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedYear, setSelectedYear] = useState('all')
  const [viewMode, setViewMode] = useState('grid')

  useEffect(() => {
    const loadMedia = async () => {
      setLoading(true)
      
      // 先尝试加载本地文件
      const localMedia = await scanLocalMedia()
      
      if (localMedia.length > 0) {
        // 有本地文件，按日期排序
        const sortedMedia = localMedia.sort((a, b) => 
          new Date(b.date) - new Date(a.date)
        )
        setMedia(sortedMedia)
      } else {
        // 没有本地文件，使用演示数据
        const demoData = generateDemoMedia()
        setMedia(demoData)
      }
      
      setLoading(false)
    }
    
    loadMedia()
  }, [])

  const filteredMedia = selectedYear === 'all' 
    ? media 
    : media.filter(m => m.year === selectedYear)

  const groupedByMonth = filteredMedia.reduce((acc, item) => {
    const key = `${item.year}-${item.month}`
    if (!acc[key]) {
      acc[key] = []
    }
    acc[key].push(item)
    return acc
  }, {})

  const stats = {
    totalPhotos: media.filter(m => m.type === 'photo').length,
    totalVideos: media.filter(m => m.type === 'video').length,
    years: [...new Set(media.map(m => m.year))]
  }

  const value = {
    media: filteredMedia,
    allMedia: media,
    groupedByMonth,
    loading,
    selectedYear,
    setSelectedYear,
    viewMode,
    setViewMode,
    stats
  }

  return (
    <MediaContext.Provider value={value}>
      {children}
    </MediaContext.Provider>
  )
}

export const useMedia = () => {
  const context = useContext(MediaContext)
  if (!context) {
    throw new Error('useMedia must be used within a MediaProvider')
  }
  return context
}
