import { Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import RuleIcon from '@mui/icons-material/Rule'
import ScheduleIcon from '@mui/icons-material/Schedule'
import GroupsIcon from '@mui/icons-material/Groups'
import HistoryIcon from '@mui/icons-material/History'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks'
import { fadeUpVariants, fadeRightVariants, staggerContainerVariants, staggerItemVariants, scrollViewport } from '~/helpers/hooks/useScrollAnimation'
import { RecipeCard, TemplatesCard } from './PlatformVisuals'
import { PageShell, Badge, PrimaryButton, SecondaryButton, ease, gradientText, CONSULT_URL, accentAt, tint } from './PlatformShared'
import { gutter } from '~/components/HomePage/layout/gutter'

const steps = [
  { title: 'Chọn điều kiện', text: 'Thẻ đổi cột, tới hạn, có bình luận mới hay đến một giờ cố định.' },
  { title: 'Chọn hành động', text: 'Giao việc, gửi thông báo, gắn nhãn, chuyển thẻ hoặc tạo việc mới.' },
  { title: 'Bật và yên tâm', text: 'Quy tắc tự chạy 24/7, bạn xem lại mọi lần chạy trong nhật ký.' }
]

const features = [
  { icon: <RuleIcon />, title: 'Quy tắc Khi – Thì', text: 'Ghép điều kiện và hành động như ghép câu, không cần code.' },
  { icon: <ScheduleIcon />, title: 'Lịch định kỳ', text: 'Tự tạo việc hằng ngày, hằng tuần hoặc ngày cố định.' },
  { icon: <LibraryBooksIcon />, title: 'Thư viện mẫu', text: 'Công thức có sẵn cho dự án, bán hàng và nhân sự.' },
  { icon: <GroupsIcon />, title: 'Giao việc xoay vòng', text: 'Chia việc lần lượt để không ai bị dồn quá nhiều.' },
  { icon: <HistoryIcon />, title: 'Nhật ký chạy', text: 'Biết mỗi quy tắc đã chạy lúc nào, làm gì, cho ai.' },
  { icon: <SmartToyIcon />, title: 'Gợi ý thông minh', text: 'Nhận ra việc bạn làm lặp lại và gợi ý tự động hóa.' }
]

const numbers = [
  { value: '6 giờ', label: 'tiết kiệm mỗi tuần' },
  { value: '40+', label: 'mẫu có sẵn' },
  { value: '0 dòng', label: 'code cần viết' }
]

function AutomationsPage() {
  const navigate = useNavigate()

  return (
    <PageShell>
      {/* Hero nền tối */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #F5F6FF 0%, #ECEBFF 100%)',
          border: '1px solid #E6E8FA',
          borderRadius: '28px',
          m: { xs: 2, md: 4 },
          mx: { lg: gutter(32) },
          px: { xs: 3, md: 6, lg: 10 },
          py: { xs: 8, md: 12 },
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          alignItems: 'center',
          gap: { xs: 6, lg: 10 }
        }}
      >
        {/* Lưới chấm + quầng sáng */}
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(rgba(97,97,255,0.25)_1px,transparent_1px)] [background-size:24px_24px]" />
        <motion.div
          className="absolute w-[420px] h-[420px] rounded-full bg-[#A5A5FF] blur-[120px] opacity-40 -top-32 right-10 pointer-events-none"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }}>
            <Badge icon={<AutoAwesomeIcon sx={{ fontSize: 16 }} />}>
              Tự động hóa
            </Badge>
          </motion.div>

          <motion.div
            className="md:text-[60px] text-[36px] leading-[1.1] font-semibold tracking-tight text-[#1F1F3D]"
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
          >
            Để việc lặp lại{' '}
            <span className={gradientText}>tự chạy</span>
          </motion.div>

          <motion.div
            className="text-[18px] leading-relaxed font-light text-[#4B4B6B] max-w-[520px]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
          >
            Đặt quy tắc “Khi… thì…” một lần, Wednesday làm phần còn lại: giao việc, nhắc hạn, chuyển thẻ và báo cho đúng
            người.
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center lg:justify-start gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease }}
          >
            <PrimaryButton onClick={() => navigate('/sign-up')}>Tạo quy tắc đầu tiên</PrimaryButton>
            <SecondaryButton onClick={() => window.open(CONSULT_URL, '_blank')}>
              Cần tư vấn
            </SecondaryButton>
          </motion.div>
        </div>

        <motion.div
          className="relative w-full lg:w-[460px]"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease }}
        >
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
            <RecipeCard />
          </motion.div>
        </motion.div>
      </Box>

      {/* 3 bước, nối bằng đường kẻ */}
      <Box sx={{ px: { xs: 2, md: 6, lg: gutter(96) }, py: { xs: 8, md: 12 } }}>
        <motion.div
          className="text-center md:text-[36px] text-[28px] font-semibold tracking-tight text-[#1F1F3D] pb-12"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          Bật tự động hóa trong 3 bước
        </motion.div>
        <motion.div
          className="relative grid gap-10 md:gap-6 grid-cols-1 md:grid-cols-3 max-w-[1100px] mx-auto"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          <motion.div
            className="hidden md:block absolute top-7 left-[16%] right-[16%] h-[2px] bg-gradient-to-r from-[#6161FF] to-[#8A5CFF] origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease }}
          />
          {steps.map((step, i) => (
            <motion.div key={step.title} variants={staggerItemVariants} className="relative flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 rounded-full bg-white border-2 border-[#6161FF] text-[#6161FF] text-[20px] font-bold flex items-center justify-center shadow-[0_10px_24px_-10px_rgba(97,97,255,0.7)]">
                {i + 1}
              </div>
              <div className="text-[19px] font-semibold text-[#1F1F3D] pt-2">{step.title}</div>
              <div className="text-[15px] leading-relaxed text-[#5B5B7A] max-w-[300px]">{step.text}</div>
            </motion.div>
          ))}
        </motion.div>
      </Box>

      {/* Mẫu dùng ngay + tính năng */}
      <Box sx={{ px: { xs: 2, md: 6, lg: gutter(96) }, pb: { xs: 8, md: 12 } }}>
        <Box className="grid gap-8 grid-cols-1 lg:grid-cols-2 max-w-7xl mx-auto items-stretch">
          <TemplatesCard />
          <motion.div
            className="grid gap-3 grid-cols-1 sm:grid-cols-2"
            variants={fadeRightVariants}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
          >
            {features.map((feature, i) => (
              <div
                key={feature.title}
                className="group rounded-2xl p-5 bg-[#F6F7FB] transition-all duration-300 hover:bg-white hover:shadow-[0_20px_40px_-20px_rgba(31,31,61,0.3)] hover:-translate-y-1"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: tint(accentAt(i)), color: accentAt(i) }}
                >
                  {feature.icon}
                </div>
                <div className="text-[16px] font-semibold text-[#1F1F3D] pt-2">
                  {feature.title}
                </div>
                <div className="text-[14px] text-[#5B5B7A] pt-1">
                  {feature.text}
                </div>
              </div>
            ))}
          </motion.div>
        </Box>
      </Box>

      {/* CTA tối */}
      <Box sx={{ px: { xs: 2, md: 4, lg: gutter(32) } }}>
        <motion.div variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={scrollViewport}>
          <Box
            sx={{
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '28px',
              background: '#F5F6FF',
              border: '1px solid #E6E8FA',
              px: { xs: 3, md: 8 },
              py: { xs: 6, md: 8 },
              color: '#1F1F3D',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 4,
              textAlign: 'center'
            }}
          >
            <div className="absolute w-[360px] h-[360px] rounded-full bg-[#A5A5FF] blur-[120px] opacity-30 -bottom-40 left-1/2 -translate-x-1/2" />
            <div className="relative flex flex-wrap justify-center gap-x-12 gap-y-4">
              {numbers.map((item) => (
                <div key={item.label}>
                  <div className={`text-[36px] font-bold ${gradientText}`}>
                    {item.value}
                  </div>
                  <div className="text-[14px] text-[#5B5B7A]">{item.label}</div>
                </div>
              ))}
            </div>
            <div className="relative md:text-[32px] text-[24px] font-semibold">Thời gian của bạn đáng giá hơn việc lặp lại</div>
            <motion.div className="relative" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
              <PrimaryButton onClick={() => navigate('/sign-up')}>Đăng ký ngay</PrimaryButton>
            </motion.div>
          </Box>
        </motion.div>
      </Box>
    </PageShell>
  )
}

export default AutomationsPage
