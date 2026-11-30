import { Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import DashboardIcon from '@mui/icons-material/Dashboard'
import WidgetsIcon from '@mui/icons-material/Widgets'
import QueryStatsIcon from '@mui/icons-material/QueryStats'
import FilterAltIcon from '@mui/icons-material/FilterAlt'
import IosShareIcon from '@mui/icons-material/IosShare'
import AlarmIcon from '@mui/icons-material/Alarm'
import LockIcon from '@mui/icons-material/Lock'
import {
  fadeUpVariants,
  staggerContainerVariants,
  staggerItemVariants,
  scrollViewport
} from '~/helpers/hooks/useScrollAnimation'
import { DashboardVisual } from './PlatformVisuals'
import {
  PageShell,
  Badge,
  PrimaryButton,
  SecondaryButton,
  ease,
  gradientText,
  CONSULT_URL,
  accentAt,
  tint
} from './PlatformShared'
import { gutter } from '~/components/HomePage/layout/gutter'

const features = [
  {
    icon: <WidgetsIcon />,
    title: 'Widget kéo thả',
    text: 'Tự sắp xếp biểu đồ, bảng số liệu và danh sách theo cách bạn muốn.'
  },
  {
    icon: <QueryStatsIcon />,
    title: 'Báo cáo tức thì',
    text: 'Số liệu tự cập nhật mỗi khi thẻ thay đổi, không cần tổng hợp tay.'
  },
  {
    icon: <FilterAltIcon />,
    title: 'Lọc linh hoạt',
    text: 'Xem theo dự án, nhóm, người phụ trách hoặc khoảng thời gian.'
  },
  { icon: <AlarmIcon />, title: 'Cảnh báo trễ hạn', text: 'Việc sắp quá hạn được đánh dấu nổi bật để xử lý kịp lúc.' },
  {
    icon: <IosShareIcon />,
    title: 'Chia sẻ & xuất file',
    text: 'Gửi báo cáo cho cấp trên chỉ với một đường dẫn hoặc file PDF.'
  },
  { icon: <LockIcon />, title: 'Phân quyền xem', text: 'Mỗi người chỉ thấy đúng phần số liệu họ được phép xem.' }
]

const numbers = [
  { value: '3x', label: 'nhanh hơn khi làm báo cáo tuần' },
  { value: '20+', label: 'loại widget có sẵn' },
  { value: '24/7', label: 'số liệu luôn mới nhất' }
]

function DashboardPage() {
  const navigate = useNavigate()

  return (
    <PageShell>
      {/* Hero ở giữa */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #F0F3FF 0%, #F7F5FF 100%)',
          borderRadius: '28px',
          m: { xs: 2, md: 4 },
          mx: { lg: gutter(32) },
          px: { xs: 3, md: 6 },
          pt: { xs: 8, md: 12 },
          pb: { xs: 20, md: 32 },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 3,
          textAlign: 'center'
        }}
      >
        <motion.div
          className="absolute w-[320px] h-[320px] rounded-full bg-[#8B8BFF] blur-3xl opacity-40 -top-24 -left-16 pointer-events-none"
          animate={{ x: [0, 40, -20], y: [0, -20, 20] }}
          transition={{ duration: 12, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute w-[280px] h-[280px] rounded-full bg-[#B9A8FF] blur-3xl opacity-40 top-10 -right-16 pointer-events-none"
          animate={{ x: [0, -40, 20], y: [0, 20, -20] }}
          transition={{ duration: 14, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        />

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          <Badge icon={<DashboardIcon sx={{ fontSize: 16 }} />}>Bảng điều khiển</Badge>
        </motion.div>

        <motion.div
          className="relative md:text-[64px] text-[38px] leading-[1.1] font-semibold tracking-tight text-[#1F1F3D] max-w-[900px]"
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
        >
          Toàn cảnh công việc <span className={gradientText}>trong một màn hình</span>
        </motion.div>

        <motion.div
          className="relative text-[18px] md:text-[20px] leading-relaxed font-light text-[#4B4B6B] max-w-[680px]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
        >
          Gom số liệu của mọi bảng, mọi nhóm về một nơi. Nhìn là biết dự án nào đang chạy tốt, việc nào sắp trễ và ai
          đang quá tải.
        </motion.div>

        <motion.div
          className="relative flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease }}
        >
          <PrimaryButton onClick={() => navigate('/sign-up')}>Bắt đầu miễn phí</PrimaryButton>
          <SecondaryButton onClick={() => window.open(CONSULT_URL, '_blank')}>Cần tư vấn</SecondaryButton>
        </motion.div>
      </Box>

      {/* Cửa sổ dashboard đè lên mép hero */}
      <Box sx={{ px: { xs: 2, md: 6, lg: gutter(96) }, mt: { xs: -16, md: -26 }, position: 'relative' }}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease }}
        >
          <Box
            sx={{
              maxWidth: '1200px',
              mx: 'auto',
              borderRadius: '24px',
              bgcolor: '#FAFAFE',
              border: '1px solid #ECEEFB',
              boxShadow: '0 40px 100px -30px rgba(31, 31, 61, 0.35)',
              overflow: 'hidden'
            }}
          >
            <div className="flex items-center gap-2 px-5 py-3 bg-white border-b border-[#ECEEFB]">
              <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
              <div className="ml-4 px-4 py-1 rounded-lg bg-[#F6F7FB] text-[12px] text-[#8A8AA8]">
                wednesday.com/dashboard
              </div>
            </div>
            <Box sx={{ p: { xs: 2, md: 4 } }}>
              <DashboardVisual />
            </Box>
          </Box>
        </motion.div>
      </Box>

      {/* Lưới tính năng */}
      <Box sx={{ px: { xs: 2, md: 6, lg: gutter(96) }, py: { xs: 8, md: 12 } }}>
        <motion.div
          className="text-center md:text-[36px] text-[28px] font-semibold tracking-tight text-[#1F1F3D] pb-10"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          Mọi thứ bạn cần để <span className={gradientText}>nắm số liệu</span>
        </motion.div>
        <motion.div
          className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          {features.map((feature, i) => (
            <motion.div key={feature.title} variants={staggerItemVariants} whileHover={{ y: -6 }}>
              <Box
                sx={{
                  height: '100%',
                  p: 3,
                  borderRadius: '20px',
                  bgcolor: '#F6F7FB',
                  transition: 'all 0.3s ease',
                  '& .feature-icon': { transition: 'all 0.3s ease' },
                  '&:hover': { bgcolor: '#FFFFFF', boxShadow: '0 20px 40px -20px rgba(31, 31, 61, 0.3)' },
                  '&:hover .feature-icon': { bgcolor: accentAt(i), color: '#FFFFFF' }
                }}
              >
                <div
                  className="feature-icon w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: tint(accentAt(i)), color: accentAt(i) }}
                >
                  {feature.icon}
                </div>
                <div className="text-[18px] font-semibold text-[#1F1F3D] pt-4">{feature.title}</div>
                <div className="text-[15px] leading-relaxed text-[#5B5B7A] pt-2">{feature.text}</div>
              </Box>
            </motion.div>
          ))}
        </motion.div>
      </Box>

      {/* CTA tím: chữ trái, số phải */}
      <Box sx={{ px: { xs: 2, md: 4, lg: gutter(32) } }}>
        <motion.div variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={scrollViewport}>
          <Box
            sx={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '28px',
              background: 'linear-gradient(135deg, #5B5BF0 0%, #7C5CFF 100%)',
              px: { xs: 3, md: 8 },
              py: { xs: 6, md: 8 },
              color: 'white',
              display: 'flex',
              flexDirection: { xs: 'column', lg: 'row' },
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: { xs: 5, lg: 8 }
            }}
          >
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10" />
            <div className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-white/10" />

            <div className="relative flex flex-col items-center lg:items-start text-center lg:text-left gap-4 max-w-[460px]">
              <div className="md:text-[34px] text-[26px] leading-tight font-semibold">
                Sẵn sàng làm việc nhẹ nhàng hơn?
              </div>
              <div className="text-[16px] text-white/80">Tạo tài khoản miễn phí, không cần thẻ thanh toán.</div>
              <motion.div className="pt-2" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
                <PrimaryButton white onClick={() => navigate('/sign-up')}>
                  Đăng ký ngay
                </PrimaryButton>
              </motion.div>
            </div>

            <div className="relative grid w-full lg:w-auto gap-4 grid-cols-1 sm:grid-cols-3">
              {numbers.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm px-6 py-5 text-center lg:min-w-[170px]"
                >
                  <div className="text-[34px] font-bold leading-tight">{item.value}</div>
                  <div className="text-[14px] text-white/80 pt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </Box>
        </motion.div>
      </Box>
    </PageShell>
  )
}

export default DashboardPage
