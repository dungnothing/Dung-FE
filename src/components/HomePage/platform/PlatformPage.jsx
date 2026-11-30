import { Box, Button } from '@mui/material'
import { Navigate, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { useEffect } from 'react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import DashboardIcon from '@mui/icons-material/Dashboard'
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import WidgetsIcon from '@mui/icons-material/Widgets'
import QueryStatsIcon from '@mui/icons-material/QueryStats'
import FilterAltIcon from '@mui/icons-material/FilterAlt'
import IosShareIcon from '@mui/icons-material/IosShare'
import AlarmIcon from '@mui/icons-material/Alarm'
import LockIcon from '@mui/icons-material/Lock'
import TouchAppIcon from '@mui/icons-material/TouchApp'
import SyncIcon from '@mui/icons-material/Sync'
import WebhookIcon from '@mui/icons-material/Webhook'
import ShieldIcon from '@mui/icons-material/Shield'
import HubIcon from '@mui/icons-material/Hub'
import SpeedIcon from '@mui/icons-material/Speed'
import RuleIcon from '@mui/icons-material/Rule'
import ScheduleIcon from '@mui/icons-material/Schedule'
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks'
import HistoryIcon from '@mui/icons-material/History'
import GroupsIcon from '@mui/icons-material/Groups'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import { fadeUpVariants, staggerContainerVariants, staggerItemVariants, scrollViewport } from '~/helpers/hooks/useScrollAnimation'
import { DashboardVisual, IntegrationsVisual, AutomationVisual } from './PlatformVisuals'

const ease = [0.22, 1, 0.36, 1]

const pages = {
  dashboard: {
    badge: 'Bảng điều khiển',
    badgeIcon: <DashboardIcon sx={{ fontSize: 16 }} />,
    title: 'Toàn cảnh công việc',
    highlight: 'trong một màn hình',
    description:
      'Gom số liệu của mọi bảng, mọi nhóm về một nơi. Nhìn là biết dự án nào đang chạy tốt, việc nào sắp trễ và ai đang quá tải.',
    visualTitle: 'Số liệu cập nhật theo thời gian thực',
    Visual: DashboardVisual,
    features: [
      { icon: <WidgetsIcon />, title: 'Widget kéo thả', text: 'Tự sắp xếp biểu đồ, bảng số liệu và danh sách theo cách bạn muốn.' },
      { icon: <QueryStatsIcon />, title: 'Báo cáo tức thì', text: 'Số liệu tự cập nhật mỗi khi thẻ thay đổi, không cần tổng hợp tay.' },
      { icon: <FilterAltIcon />, title: 'Lọc linh hoạt', text: 'Xem theo dự án, nhóm, người phụ trách hoặc khoảng thời gian.' },
      { icon: <AlarmIcon />, title: 'Cảnh báo trễ hạn', text: 'Việc sắp quá hạn được đánh dấu nổi bật để xử lý kịp lúc.' },
      { icon: <IosShareIcon />, title: 'Chia sẻ & xuất file', text: 'Gửi báo cáo cho cấp trên chỉ với một đường dẫn hoặc file PDF.' },
      { icon: <LockIcon />, title: 'Phân quyền xem', text: 'Mỗi người chỉ thấy đúng phần số liệu họ được phép xem.' }
    ],
    numbers: [
      { value: '3x', label: 'nhanh hơn khi làm báo cáo tuần' },
      { value: '20+', label: 'loại widget có sẵn' },
      { value: '24/7', label: 'số liệu luôn mới nhất' }
    ]
  },
  integrations: {
    badge: 'Tích hợp',
    badgeIcon: <ElectricBoltIcon sx={{ fontSize: 16 }} />,
    title: 'Kết nối mọi công cụ',
    highlight: 'bạn đang dùng',
    description:
      'Wednesday nói chuyện được với email, lưu trữ, lịch họp và công cụ lập trình của nhóm bạn. Không còn chép qua chép lại giữa các ứng dụng.',
    visualTitle: 'Hơn 50 ứng dụng sẵn sàng kết nối',
    Visual: IntegrationsVisual,
    features: [
      { icon: <TouchAppIcon />, title: 'Kết nối một chạm', text: 'Đăng nhập tài khoản ứng dụng là xong, không cần cấu hình phức tạp.' },
      { icon: <SyncIcon />, title: 'Đồng bộ hai chiều', text: 'Sửa ở đâu cũng cập nhật ở cả hai nơi, dữ liệu luôn khớp nhau.' },
      { icon: <WebhookIcon />, title: 'API & Webhook', text: 'Đội kỹ thuật có thể tự nối hệ thống nội bộ qua API mở.' },
      { icon: <ShieldIcon />, title: 'Bảo mật OAuth', text: 'Không lưu mật khẩu ứng dụng bên thứ ba, thu hồi quyền bất cứ lúc nào.' },
      { icon: <HubIcon />, title: 'Quản lý tập trung', text: 'Xem và tắt mở mọi tích hợp của cả nhóm ở cùng một trang.' },
      { icon: <SpeedIcon />, title: 'Thông báo tức thì', text: 'Sự kiện từ ứng dụng khác hiện lên bảng của bạn chỉ sau vài giây.' }
    ],
    numbers: [
      { value: '50+', label: 'ứng dụng được hỗ trợ' },
      { value: '1 phút', label: 'để kết nối ứng dụng đầu tiên' },
      { value: '99.9%', label: 'thời gian đồng bộ ổn định' }
    ]
  },
  automations: {
    badge: 'Tự động hóa',
    badgeIcon: <AutoAwesomeIcon sx={{ fontSize: 16 }} />,
    title: 'Để việc lặp lại',
    highlight: 'tự chạy',
    description:
      'Đặt quy tắc “Khi… thì…” một lần, Wednesday làm phần còn lại: giao việc, nhắc hạn, chuyển thẻ và báo cho đúng người.',
    visualTitle: 'Tạo quy tắc trong vài cú bấm',
    Visual: AutomationVisual,
    features: [
      { icon: <RuleIcon />, title: 'Quy tắc Khi – Thì', text: 'Ghép điều kiện và hành động như ghép câu, không cần viết code.' },
      { icon: <ScheduleIcon />, title: 'Lịch định kỳ', text: 'Tự tạo việc hằng ngày, hằng tuần hoặc vào ngày cố định trong tháng.' },
      { icon: <LibraryBooksIcon />, title: 'Thư viện mẫu', text: 'Hàng chục công thức có sẵn cho nhóm dự án, bán hàng và nhân sự.' },
      { icon: <GroupsIcon />, title: 'Giao việc tự động', text: 'Chia việc lần lượt cho thành viên để không ai bị dồn quá nhiều.' },
      { icon: <HistoryIcon />, title: 'Nhật ký chạy', text: 'Xem lại mỗi quy tắc đã chạy lúc nào, làm gì và cho ai.' },
      { icon: <SmartToyIcon />, title: 'Gợi ý thông minh', text: 'Wednesday nhận ra việc bạn làm lặp lại và gợi ý tự động hóa nó.' }
    ],
    numbers: [
      { value: '6 giờ', label: 'tiết kiệm mỗi tuần cho một nhóm' },
      { value: '40+', label: 'mẫu tự động hóa có sẵn' },
      { value: '0 dòng', label: 'code cần viết' }
    ]
  }
}

function PlatformPage() {
  const { slug } = useParams()
  const isChoice = useOutletContext()
  const navigate = useNavigate()
  const page = pages[slug]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

  if (!page) return <Navigate to="/" replace />

  const { Visual } = page

  return (
    <Box
      component="main"
      sx={{
        width: '100%',
        pt: 8,
        '& > *': {
          transition: 'all 0.2s ease',
          filter: isChoice ? 'blur(6px) brightness(0.8)' : 'none',
          opacity: isChoice ? 0.8 : 1,
          pointerEvents: isChoice ? 'none' : 'auto'
        }
      }}
    >
      {/* Hero */}
      <Box
        key={slug}
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #F0F3FF 0%, #F7F5FF 60%, #FFFFFF 100%)',
          border: '1px solid rgba(97, 97, 255, 0.12)',
          borderRadius: '28px',
          m: { xs: 2, md: 4 },
          px: { xs: 3, md: 6 },
          py: { xs: 8, md: 12 },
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
          className="absolute w-[280px] h-[280px] rounded-full bg-[#FF9AD5] blur-3xl opacity-40 -bottom-24 -right-16 pointer-events-none"
          animate={{ x: [0, -40, 20], y: [0, 20, -20] }}
          transition={{ duration: 14, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        />

        <motion.div
          className="relative flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#6161FF] text-[14px] font-semibold shadow-[0_8px_20px_-10px_rgba(97,97,255,0.6)]"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
        >
          {page.badgeIcon}
          {page.badge}
        </motion.div>

        <motion.div
          className="relative md:text-[64px] text-[38px] leading-[1.1] font-semibold tracking-tight text-[#1F1F3D] max-w-[900px]"
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
        >
          {page.title}{' '}
          <span className="bg-gradient-to-r from-[#6161FF] to-[#C05AFD] bg-clip-text text-transparent">
            {page.highlight}
          </span>
        </motion.div>

        <motion.div
          className="relative text-[18px] md:text-[20px] leading-relaxed font-light text-[#4B4B6B] max-w-[680px]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease }}
        >
          {page.description}
        </motion.div>

        <motion.div
          className="relative flex flex-wrap justify-center gap-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5, ease }}
        >
          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            sx={{
              px: 4,
              height: '52px',
              fontSize: '17px',
              fontWeight: 600,
              textTransform: 'none',
              borderRadius: '99px',
              background: 'linear-gradient(90deg, #6161FF 0%, #8A5CFF 100%)',
              boxShadow: '0 12px 30px -8px rgba(97, 97, 255, 0.6)',
              '& .MuiButton-endIcon': { transition: 'transform 0.3s ease' },
              '&:hover': { boxShadow: '0 16px 36px -8px rgba(97, 97, 255, 0.75)' },
              '&:hover .MuiButton-endIcon': { transform: 'translateX(4px)' }
            }}
            onClick={() => navigate('/sign-up')}
          >
            Bắt đầu miễn phí
          </Button>
          <Button
            sx={{
              px: 4,
              height: '52px',
              fontSize: '17px',
              fontWeight: 600,
              textTransform: 'none',
              borderRadius: '99px',
              color: '#333446',
              bgcolor: '#FFFFFF',
              boxShadow: '0 8px 20px -12px rgba(31, 31, 61, 0.4)',
              '&:hover': { bgcolor: '#FFFFFF', color: '#5034FF' }
            }}
            onClick={() => window.open('https://web.facebook.com/dungvhtb', '_blank')}
          >
            Cần tư vấn
          </Button>
        </motion.div>
      </Box>

      {/* Minh họa riêng của từng trang */}
      <Box key={`${slug}-visual`} sx={{ px: { xs: 2, md: 6, lg: 12 }, py: { xs: 4, md: 8 }, bgcolor: '#FAFAFE' }}>
        <motion.div
          className="text-center md:text-[36px] text-[28px] font-semibold tracking-tight text-[#1F1F3D] pb-8"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          {page.visualTitle}
        </motion.div>
        <Box sx={{ maxWidth: '1200px', mx: 'auto' }}>
          <Visual />
        </Box>
      </Box>

      {/* Tính năng */}
      <Box key={`${slug}-features`} sx={{ px: { xs: 2, md: 6, lg: 12 }, py: { xs: 6, md: 10 } }}>
        <motion.div
          className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-[1200px] mx-auto"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          {page.features.map((feature) => (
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
                  '&:hover .feature-icon': { bgcolor: '#6161FF', color: '#FFFFFF' }
                }}
              >
                <div className="feature-icon w-12 h-12 rounded-xl bg-[#F0F3FF] text-[#6161FF] flex items-center justify-center">
                  {feature.icon}
                </div>
                <div className="text-[18px] font-semibold text-[#1F1F3D] pt-4">{feature.title}</div>
                <div className="text-[15px] leading-relaxed text-[#5B5B7A] pt-2">{feature.text}</div>
              </Box>
            </motion.div>
          ))}
        </motion.div>
      </Box>

      {/* Con số + CTA cuối trang */}
      <Box sx={{ px: { xs: 2, md: 4 } }}>
        <motion.div variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={scrollViewport}>
          <Box
            sx={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '28px',
              background: 'linear-gradient(135deg, #6161FF 0%, #8A5CFF 55%, #C05AFD 100%)',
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

            {/* Bên trái: lời kêu gọi */}
            <div className="relative flex flex-col items-center lg:items-start text-center lg:text-left gap-4 max-w-[460px]">
              <div className="md:text-[34px] text-[26px] leading-tight font-semibold">Sẵn sàng làm việc nhẹ nhàng hơn?</div>
              <div className="text-[16px] text-white/80">Tạo tài khoản miễn phí, không cần thẻ thanh toán.</div>
              <motion.div className="pt-2" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
                <Button
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    px: 4,
                    height: '52px',
                    fontSize: '17px',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: '99px',
                    color: '#6161FF',
                    bgcolor: '#FFFFFF',
                    boxShadow: '0 12px 30px -10px rgba(0, 0, 0, 0.35)',
                    '& .MuiButton-endIcon': { transition: 'transform 0.3s ease' },
                    '&:hover': { bgcolor: '#FFFFFF' },
                    '&:hover .MuiButton-endIcon': { transform: 'translateX(4px)' }
                  }}
                  onClick={() => navigate('/sign-up')}
                >
                  Đăng ký ngay
                </Button>
              </motion.div>
            </div>

            {/* Bên phải: con số */}
            <div className="relative grid w-full lg:w-auto gap-4 grid-cols-1 sm:grid-cols-3">
              {page.numbers.map((item) => (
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
    </Box>
  )
}

export default PlatformPage
