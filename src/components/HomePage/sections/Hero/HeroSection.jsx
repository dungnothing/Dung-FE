import { Box, Button } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { gutter } from '~/components/HomePage/layout/gutter'

const ease = [0.22, 1, 0.36, 1]
const TITLE = 'Mạnh mẽ và linh hoạt'.split(' ')

// Đốm màu mờ trôi nhẹ phía sau
const blobs = [
  { className: 'w-[340px] h-[340px] bg-[#8B8BFF] -top-24 -left-20', move: { x: [0, 40, -20], y: [0, -30, 20] } },
  { className: 'w-[300px] h-[300px] bg-[#FF9AD5] -bottom-24 -right-16', move: { x: [0, -40, 20], y: [0, 20, -30] } },
  { className: 'w-[220px] h-[220px] bg-[#7DE2FF] top-1/3 right-1/4', move: { x: [0, 30, -30], y: [0, 30, 0] } }
]

function HeroSection() {
  const navigate = useNavigate()

  return (
    <Box
      sx={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #F0F3FF 0%, #F7F5FF 60%, #FFFFFF 100%)',
        border: '1px solid rgba(97, 97, 255, 0.12)',
        borderRadius: '28px',
        minHeight: { xs: '420px', md: '520px' },
        m: { xs: 2, md: 4 },
        mx: { lg: gutter(32) },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        gap: 3,
        p: { xs: 3, md: 6 }
      }}
    >
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-3xl opacity-50 pointer-events-none ${blob.className}`}
          animate={blob.move}
          transition={{ duration: 12 + i * 2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        />
      ))}

      <div className="relative md:text-[76px] text-[42px] leading-[1.1] font-semibold tracking-tight text-center text-[#1F1F3D]">
        {TITLE.map((word, i) => (
          <motion.span
            key={i}
            className={`inline-block mr-[0.25em] ${
              i >= 2 ? 'bg-gradient-to-r from-[#6161FF] to-[#C05AFD] bg-clip-text text-transparent' : ''
            }`}
            initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.15 + i * 0.12, ease }}
          >
            {word}
          </motion.span>
        ))}
      </div>

      {/* Text cho màn hình >= md */}
      <motion.div
        className="relative hidden md:block text-[20px] leading-relaxed font-light text-[#4B4B6B] max-w-[720px] text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.7, ease }}
      >
        Hợp lý hóa quy trình làm việc, tạo sự kết nối liền mạch giữa các nhóm và nâng cao hiệu quả vận hành nhờ một hệ
        thống linh hoạt, giúp bạn luôn nắm bắt toàn cảnh để ra quyết định nhanh chóng, chính xác và tự tin hơn mỗi ngày.
      </motion.div>

      {/* Text cho màn hình < md */}
      <motion.div
        className="relative block md:hidden text-[16px] font-light text-[#4B4B6B] text-center"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.7, ease }}
      >
        Quản lý dễ dàng, kết nối nhóm hiệu quả và vận hành nhanh hơn.
      </motion.div>

      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.95, ease }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.96 }}
      >
        <Button
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          sx={{
            px: 4,
            height: '54px',
            fontSize: '18px',
            fontWeight: 600,
            textTransform: 'none',
            borderRadius: '99px',
            background: 'linear-gradient(90deg, #6161FF 0%, #8A5CFF 100%)',
            boxShadow: '0 12px 30px -8px rgba(97, 97, 255, 0.6)',
            color: 'white',
            '& .MuiButton-endIcon': { transition: 'transform 0.3s ease' },
            '&:hover': { boxShadow: '0 16px 36px -8px rgba(97, 97, 255, 0.75)' },
            '&:hover .MuiButton-endIcon': { transform: 'translateX(4px)' }
          }}
          onClick={() => navigate('/sign-up')}
        >
          Bắt đầu
        </Button>
      </motion.div>
    </Box>
  )
}

export default HeroSection
