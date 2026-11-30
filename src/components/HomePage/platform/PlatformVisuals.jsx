import { Box } from '@mui/material'
import { motion, AnimatePresence, useInView, animate } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import BoltIcon from '@mui/icons-material/Bolt'
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive'
import DriveFileMoveIcon from '@mui/icons-material/DriveFileMove'
import FolderOpenIcon from '@mui/icons-material/FolderOpen'
import TaskAltIcon from '@mui/icons-material/TaskAlt'
import ScheduleIcon from '@mui/icons-material/Schedule'
import GroupIcon from '@mui/icons-material/Group'

import { accentAt, tint } from './PlatformShared'

const ease = [0.22, 1, 0.36, 1]

const cardSx = {
  bgcolor: '#FFFFFF',
  borderRadius: '20px',
  boxShadow: '0 20px 50px -24px rgba(31, 31, 61, 0.25)',
  p: 3
}

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 1.6, ease, onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])

  return (
    <span ref={ref}>
      {value.toLocaleString('vi-VN')}
      {suffix}
    </span>
  )
}

/* ================= Bảng điều khiển ================= */

const stats = [
  { label: 'Dự án đang chạy', value: 24, icon: <FolderOpenIcon sx={{ fontSize: 18 }} /> },
  { label: 'Việc đã hoàn thành', value: 1284, icon: <TaskAltIcon sx={{ fontSize: 18 }} /> },
  { label: 'Đúng hạn', value: 92, suffix: '%', icon: <ScheduleIcon sx={{ fontSize: 18 }} /> },
  { label: 'Thành viên', value: 58, icon: <GroupIcon sx={{ fontSize: 18 }} /> }
]

const weekBars = [
  { day: 'T2', value: 45 },
  { day: 'T3', value: 70 },
  { day: 'T4', value: 55 },
  { day: 'T5', value: 90 },
  { day: 'T6', value: 75 },
  { day: 'T7', value: 35 },
  { day: 'CN', value: 20 }
]

const teams = [
  { name: 'Thiết kế', progress: 82 },
  { name: 'Phát triển', progress: 64 },
  { name: 'Marketing', progress: 48 },
  { name: 'Nhân sự', progress: 91 }
]

export function DashboardVisual() {
  return (
    <Box className="grid gap-5 grid-cols-1 lg:grid-cols-3">
      {/* Thẻ số liệu */}
      <Box className="grid gap-5 grid-cols-2 lg:grid-cols-4 lg:col-span-3">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08, ease }}
            whileHover={{ y: -6 }}
          >
            <Box sx={cardSx}>
              <div className="flex items-center justify-between">
                <div className="text-[14px] text-[#5B5B7A]">{stat.label}</div>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: tint(accentAt(i)), color: accentAt(i) }}
                >
                  {stat.icon}
                </div>
              </div>
              <div className="text-[32px] font-bold text-[#1F1F3D] pt-2">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </div>
            </Box>
          </motion.div>
        ))}
      </Box>

      {/* Biểu đồ cột */}
      <motion.div
        className="lg:col-span-2"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
      >
        <Box sx={{ ...cardSx, height: '100%' }}>
          <div className="text-[16px] font-semibold text-[#1F1F3D]">Việc hoàn thành trong tuần</div>
          <div className="flex items-end justify-between gap-3 h-[200px] pt-6">
            {weekBars.map((bar, i) => (
              <div key={bar.day} className="flex-1 h-full flex flex-col items-center justify-end gap-2">
                <motion.div
                  className="w-full max-w-[44px] rounded-t-xl bg-gradient-to-t from-[#6161FF] to-[#8A5CFF]"
                  initial={{ height: 0 }}
                  whileInView={{ height: `${bar.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.07, ease }}
                />
                <div className="text-[12px] text-[#8A8AA8]">{bar.day}</div>
              </div>
            ))}
          </div>
        </Box>
      </motion.div>

      {/* Tiến độ theo nhóm */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1, ease }}
      >
        <Box sx={{ ...cardSx, height: '100%' }}>
          <div className="text-[16px] font-semibold text-[#1F1F3D]">Tiến độ theo nhóm</div>
          <div className="flex flex-col gap-5 pt-6">
            {teams.map((team, i) => (
              <div key={team.name}>
                <div className="flex justify-between text-[14px] pb-2">
                  <span className="text-[#333446]">{team.name}</span>
                  <span className="font-semibold text-[#1F1F3D]">{team.progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#F0F3FF] overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: accentAt(i) }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${team.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.1, ease }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Box>
      </motion.div>
    </Box>
  )
}

/* ================= Tích hợp ================= */

const apps = [
  { name: 'Gmail', category: 'Giao tiếp', color: '#EA4335' },
  { name: 'Slack', category: 'Giao tiếp', color: '#4A154B' },
  { name: 'Zalo', category: 'Giao tiếp', color: '#0068FF' },
  { name: 'Telegram', category: 'Giao tiếp', color: '#229ED9' },
  { name: 'Google Drive', category: 'Lưu trữ', color: '#1FA463' },
  { name: 'Dropbox', category: 'Lưu trữ', color: '#0061FF' },
  { name: 'OneDrive', category: 'Lưu trữ', color: '#0078D4' },
  { name: 'GitHub', category: 'Lập trình', color: '#24292F' },
  { name: 'GitLab', category: 'Lập trình', color: '#FC6D26' },
  { name: 'Jira', category: 'Lập trình', color: '#0052CC' },
  { name: 'Google Calendar', category: 'Lịch & họp', color: '#4285F4' },
  { name: 'Zoom', category: 'Lịch & họp', color: '#2D8CFF' }
]

const categories = ['Tất cả', 'Giao tiếp', 'Lưu trữ', 'Lập trình', 'Lịch & họp']

export function IntegrationsVisual() {
  const [category, setCategory] = useState('Tất cả')
  const shown = category === 'Tất cả' ? apps : apps.filter((app) => app.category === category)

  return (
    <Box className="flex flex-col items-center gap-8">
      {/* Bộ lọc nhóm ứng dụng */}
      <div className="flex flex-wrap justify-center gap-2 p-1.5 rounded-full bg-[#F0F3FF]">
        {categories.map((item) => (
          <button
            key={item}
            onClick={() => setCategory(item)}
            className={`relative px-4 py-2 rounded-full text-[14px] font-medium cursor-pointer transition-colors duration-200 ${
              category === item ? 'text-white' : 'text-[#5B5B7A] hover:text-[#6161FF]'
            }`}
          >
            {category === item && (
              <motion.span
                layoutId="integration-filter"
                className="absolute inset-0 rounded-full bg-[#6161FF]"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{item}</span>
          </button>
        ))}
      </div>

      {/* Lưới ứng dụng */}
      <motion.div layout className="grid w-full gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {shown.map((app) => (
            <motion.div
              key={app.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, ease }}
              whileHover={{ y: -6 }}
            >
              <Box
                sx={{
                  ...cardSx,
                  p: 2.5,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  cursor: 'pointer',
                  '& .connect-arrow': { opacity: 0, transform: 'translateX(-6px)', transition: 'all 0.25s ease' },
                  '&:hover .connect-arrow': { opacity: 1, transform: 'translateX(0)' }
                }}
              >
                <div
                  className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-[18px] font-bold"
                  style={{ backgroundColor: `${app.color}14`, color: app.color }}
                >
                  {app.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] font-semibold text-[#1F1F3D] truncate">{app.name}</div>
                  <div className="text-[12px] text-[#8A8AA8]">{app.category}</div>
                </div>
                <ArrowForwardIcon className="connect-arrow" sx={{ fontSize: 18, color: '#6161FF' }} />
              </Box>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Box>
  )
}

/* ================= Tự động hóa ================= */

const recipeSteps = [
  { tag: 'Khi', text: 'Thẻ được chuyển sang cột “Hoàn thành”', icon: <BoltIcon />, color: '#6161FF' },
  { tag: 'Thì', text: 'Gửi thông báo cho người tạo thẻ', icon: <NotificationsActiveIcon />, color: '#1FB5D8' },
  { tag: 'Và', text: 'Chuyển thẻ vào bảng “Lưu trữ” sau 7 ngày', icon: <DriveFileMoveIcon />, color: '#00B36B' }
]

const automationTemplates = [
  'Khi còn 1 ngày tới hạn → nhắc người phụ trách',
  'Khi có thẻ mới ở cột “Cần làm” → giao cho trưởng nhóm',
  'Mỗi thứ Hai lúc 9:00 → tạo việc “Họp tuần”',
  'Khi checklist xong 100% → chuyển thẻ sang “Hoàn thành”',
  'Khi thẻ quá hạn → gắn nhãn đỏ và báo quản lý',
  'Khi có bình luận mới → gửi tin nhắn cho người được nhắc tên'
]

export function RecipeCard() {
  return (
    <Box sx={{ ...cardSx, p: { xs: 3, md: 4 }, boxShadow: '0 30px 70px -30px rgba(97, 97, 255, 0.45)' }}>
      <div className="flex items-center justify-between pb-6">
        <div className="text-[16px] font-semibold text-[#1F1F3D]">Công thức tự động</div>
        <div className="flex items-center gap-2 text-[13px] font-semibold text-[#00CA72]">
          <motion.span
            className="w-2 h-2 rounded-full bg-[#00CA72]"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          Đang chạy
        </div>
      </div>
      <div className="relative flex flex-col gap-6">
        {/* Đường nối dọc + chấm sáng chạy */}
        <div className="absolute left-[22px] top-6 bottom-6 w-[2px] bg-[#ECEEFB]" />
        <motion.div
          className="absolute left-[18px] w-[10px] h-[10px] rounded-full bg-[#6161FF] shadow-[0_0_12px_rgba(97,97,255,0.9)]"
          animate={{ top: ['8%', '88%'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        {recipeSteps.map((step, i) => (
          <motion.div
            key={step.tag}
            className="relative flex items-center gap-4"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 + i * 0.15, ease }}
          >
            <div
              className="w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-white"
              style={{ backgroundColor: step.color, boxShadow: `0 8px 18px -8px ${step.color}` }}
            >
              {step.icon}
            </div>
            <div className="flex-1 rounded-xl bg-[#F6F7FB] px-4 py-3">
              <span className="text-[12px] font-bold uppercase tracking-wider" style={{ color: step.color }}>
                {step.tag}
              </span>
              <div className="text-[15px] text-[#333446]">{step.text}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </Box>
  )
}

export function TemplatesCard() {
  return (
    <Box sx={{ ...cardSx, height: '100%', p: { xs: 3, md: 4 } }}>
      <div className="text-[16px] font-semibold text-[#1F1F3D] pb-4">Mẫu dùng ngay</div>
      <div className="flex flex-col gap-2">
        {automationTemplates.map((item, i) => (
          <motion.div
            key={item}
            className="group flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer transition-colors duration-200 hover:bg-[#F0F3FF]"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06, ease }}
          >
            <BoltIcon sx={{ fontSize: 18, color: '#6161FF' }} />
            <div className="flex-1 text-[14px] text-[#333446] group-hover:text-[#1F1F3D]">{item}</div>
            <span className="text-[13px] font-semibold text-[#6161FF] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              Dùng mẫu
            </span>
          </motion.div>
        ))}
      </div>
    </Box>
  )
}

/* ================= Quỹ đạo ứng dụng (hero Tích hợp) ================= */

const rings = [
  { radius: 120, duration: 28, apps: apps.slice(0, 4) },
  { radius: 200, duration: 40, apps: apps.slice(4, 10), reverse: true }
]

export function OrbitVisual() {
  return (
    <Box
      sx={{
        position: 'relative',
        width: 460,
        height: 460,
        flexShrink: 0,
        transform: { xs: 'scale(0.68)', md: 'scale(0.85)', lg: 'none' },
        my: { xs: -8, md: -4, lg: 0 }
      }}
    >
      {rings.map((ring) => (
        <div key={ring.radius}>
          {/* Vòng quỹ đạo nét đứt */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-[#6161FF]/15"
            style={{ width: ring.radius * 2, height: ring.radius * 2 }}
          />
          <motion.div
            className="absolute inset-0"
            animate={{ rotate: ring.reverse ? -360 : 360 }}
            transition={{ duration: ring.duration, repeat: Infinity, ease: 'linear' }}
          >
            {ring.apps.map((app, i) => {
              const angle = (360 / ring.apps.length) * i
              return (
                <div
                  key={app.name}
                  className="absolute left-1/2 top-1/2"
                  style={{ transform: `rotate(${angle}deg) translate(${ring.radius}px) rotate(${-angle}deg)` }}
                >
                  {/* Quay ngược để chữ luôn đứng thẳng */}
                  <motion.div
                    className="-translate-x-1/2 -translate-y-1/2"
                    animate={{ rotate: ring.reverse ? 360 : -360 }}
                    transition={{ duration: ring.duration, repeat: Infinity, ease: 'linear' }}
                  >
                    <div
                      title={app.name}
                      className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-[20px] font-bold shadow-[0_12px_28px_-10px_rgba(31,31,61,0.35)]"
                      style={{ color: app.color }}
                    >
                      {app.name.charAt(0)}
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </motion.div>
        </div>
      ))}

      {/* Lõi Wednesday */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-[28px] bg-gradient-to-br from-[#6161FF] to-[#8A5CFF] flex items-center justify-center text-white text-[44px] font-bold"
        animate={{
          boxShadow: [
            '0 0 0 0 rgba(97, 97, 255, 0.45)',
            '0 0 0 24px rgba(97, 97, 255, 0)',
            '0 0 0 0 rgba(97, 97, 255, 0)'
          ]
        }}
        transition={{ duration: 2.2, repeat: Infinity }}
      >
        W
      </motion.div>
    </Box>
  )
}
