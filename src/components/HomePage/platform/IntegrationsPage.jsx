import { Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt'
import CheckIcon from '@mui/icons-material/Check'
import {
  fadeUpVariants,
  fadeLeftVariants,
  staggerContainerVariants,
  staggerItemVariants,
  scrollViewport
} from '~/helpers/hooks/useScrollAnimation'
import { IntegrationsVisual, OrbitVisual } from './PlatformVisuals'
import { PageShell, Badge, PrimaryButton, SecondaryButton, ease, gradientText, CONSULT_URL } from './PlatformShared'
import { gutter } from '~/components/HomePage/layout/gutter'

const numbers = [
  { value: '50+', label: 'ứng dụng' },
  { value: '1 phút', label: 'để kết nối' },
  { value: '99.9%', label: 'đồng bộ ổn định' }
]

const features = [
  { title: 'Kết nối một chạm', text: 'Đăng nhập tài khoản ứng dụng là xong, không cần cấu hình phức tạp.' },
  { title: 'Đồng bộ hai chiều', text: 'Sửa ở đâu cũng cập nhật ở cả hai nơi, dữ liệu luôn khớp nhau.' },
  { title: 'API & Webhook', text: 'Đội kỹ thuật có thể tự nối hệ thống nội bộ qua API mở.' },
  { title: 'Bảo mật OAuth', text: 'Không lưu mật khẩu ứng dụng bên thứ ba, thu hồi quyền bất cứ lúc nào.' },
  { title: 'Quản lý tập trung', text: 'Xem và bật tắt mọi tích hợp của cả nhóm ở cùng một trang.' },
  { title: 'Thông báo tức thì', text: 'Sự kiện từ ứng dụng khác hiện lên bảng của bạn chỉ sau vài giây.' }
]

function IntegrationsPage() {
  const navigate = useNavigate()

  return (
    <PageShell>
      {/* Hero chia đôi: chữ trái, quỹ đạo ứng dụng phải */}
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          background: 'linear-gradient(180deg, #F5F6FF 0%, #FFFFFF 100%)',
          border: '1px solid #ECEEFB',
          borderRadius: '28px',
          m: { xs: 2, md: 4 },
          mx: { lg: gutter(32) },
          px: { xs: 2, md: 6, lg: 10 },
          py: { xs: 6, md: 10 },
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: { xs: 4, lg: 8 }
        }}
      >
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-6 max-w-[560px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <Badge icon={<ElectricBoltIcon sx={{ fontSize: 16 }} />}>Tích hợp</Badge>
          </motion.div>

          <motion.div
            className="md:text-[58px] text-[36px] leading-[1.1] font-semibold tracking-tight text-[#1F1F3D]"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease }}
          >
            Kết nối mọi công cụ <span className={gradientText}>bạn đang dùng</span>
          </motion.div>

          <motion.div
            className="text-[18px] leading-relaxed font-light text-[#4B4B6B]"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease }}
          >
            Wednesday nói chuyện được với email, lưu trữ, lịch họp và công cụ lập trình của nhóm bạn. Không còn chép qua
            chép lại giữa các ứng dụng.
          </motion.div>

          <motion.div
            className="flex flex-wrap justify-center lg:justify-start gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease }}
          >
            <PrimaryButton onClick={() => navigate('/sign-up')}>Kết nối ngay</PrimaryButton>
            <SecondaryButton onClick={() => window.open(CONSULT_URL, '_blank')}>Cần tư vấn</SecondaryButton>
          </motion.div>

          {/* Số liệu ngay dưới nút */}
          <motion.div
            className="flex gap-8 pt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {numbers.map((item) => (
              <div key={item.label}>
                <div className="text-[26px] font-bold text-[#1F1F3D]">{item.value}</div>
                <div className="text-[13px] text-[#8A8AA8]">{item.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        >
          <OrbitVisual />
        </motion.div>
      </Box>

      {/* Thư viện ứng dụng có bộ lọc */}
      <Box sx={{ px: { xs: 2, md: 6, lg: gutter(96) }, py: { xs: 6, md: 10 }, bgcolor: '#FAFAFE' }}>
        <motion.div
          className="text-center pb-8"
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          <div className="md:text-[36px] text-[28px] font-semibold tracking-tight text-[#1F1F3D]">
            Thư viện ứng dụng
          </div>
          <div className="text-[16px] text-[#5B5B7A] pt-2">Chọn nhóm để xem các ứng dụng đã sẵn sàng kết nối</div>
        </motion.div>
        <Box sx={{ maxWidth: '1100px', mx: 'auto' }}>
          <IntegrationsVisual />
        </Box>
      </Box>

      {/* Tính năng dạng danh sách tích */}
      <Box
        sx={{
          px: { xs: 2, md: 6, lg: gutter(96) },
          py: { xs: 8, md: 12 },
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          gap: { xs: 5, lg: 10 }
        }}
      >
        <motion.div
          className="lg:w-[38%] flex flex-col gap-4"
          variants={fadeLeftVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          <div className="md:text-[40px] text-[30px] leading-tight font-semibold tracking-tight text-[#1F1F3D]">
            Vì sao đội bạn <span className={gradientText}>sẽ thích</span>
          </div>
          <div className="text-[17px] leading-relaxed text-[#5B5B7A]">
            Tích hợp không chỉ là nối dây. Wednesday giữ dữ liệu khớp nhau, an toàn và luôn trong tầm kiểm soát của quản
            trị viên.
          </div>
        </motion.div>

        <motion.div
          className="flex-1 grid gap-x-8 gap-y-7 grid-cols-1 sm:grid-cols-2"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={staggerItemVariants} className="group flex gap-4">
              <div className="w-8 h-8 shrink-0 rounded-full bg-[#F0F3FF] text-[#6161FF] flex items-center justify-center transition-all duration-300 group-hover:bg-[#6161FF] group-hover:text-white">
                <CheckIcon sx={{ fontSize: 18 }} />
              </div>
              <div>
                <div className="text-[17px] font-semibold text-[#1F1F3D]">{feature.title}</div>
                <div className="text-[15px] leading-relaxed text-[#5B5B7A] pt-1">{feature.text}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Box>

      {/* CTA sáng, viền nét đứt */}
      <Box sx={{ px: { xs: 2, md: 4, lg: gutter(32) } }}>
        <motion.div variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={scrollViewport}>
          <Box
            sx={{
              borderRadius: '28px',
              border: '1px solid #E6E8FA',
              background: '#F5F6FF',
              px: { xs: 3, md: 8 },
              py: { xs: 6, md: 8 },
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              textAlign: 'center'
            }}
          >
            <div className="md:text-[32px] text-[24px] font-semibold text-[#1F1F3D]">Chưa thấy ứng dụng bạn cần?</div>
            <div className="text-[16px] text-[#5B5B7A] max-w-[520px]">
              Gửi yêu cầu cho chúng tôi, hoặc tự kết nối qua API và Webhook chỉ trong vài phút.
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <PrimaryButton onClick={() => window.open(CONSULT_URL, '_blank')}>Gửi yêu cầu</PrimaryButton>
              <SecondaryButton onClick={() => navigate('/sign-up')}>Bắt đầu miễn phí</SecondaryButton>
            </div>
          </Box>
        </motion.div>
      </Box>
    </PageShell>
  )
}

export default IntegrationsPage
