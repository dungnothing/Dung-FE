import { Box, Button } from '@mui/material'
import { useOutletContext } from 'react-router-dom'
import { motion } from 'motion/react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export const ease = [0.22, 1, 0.36, 1]
export const CONSULT_URL = 'https://web.facebook.com/dungvhtb'
// Màu nhấn lấy từ thẻ tính năng ở trang chủ, dùng ở dạng nền nhạt + icon
export const ACCENTS = ['#6161FF', '#1FB5D8', '#00B36B', '#FF596D']
export const accentAt = (i) => ACCENTS[i % ACCENTS.length]
export const tint = (color) => `${color}1A`

export const gradientText = 'bg-gradient-to-r from-[#6161FF] to-[#8A5CFF] bg-clip-text text-transparent'

// Khung chung: chừa chỗ cho header, làm mờ khi menu mở, hiện dần khi vào trang
export function PageShell({ children }) {
  const isChoice = useOutletContext()

  return (
    <Box
      component={motion.main}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease }}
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
      {children}
    </Box>
  )
}

export function Badge({ icon, children, dark }) {
  return (
    <div
      className={`flex w-fit items-center gap-2 px-4 py-1.5 rounded-full text-[14px] font-semibold ${
        dark
          ? 'bg-white/10 text-[#C9C9FF] border border-white/15'
          : 'bg-white text-[#6161FF] shadow-[0_8px_20px_-10px_rgba(97,97,255,0.6)]'
      }`}
    >
      {icon}
      {children}
    </div>
  )
}

const baseButtonSx = {
  px: 4,
  height: '52px',
  fontSize: '17px',
  fontWeight: 600,
  textTransform: 'none',
  borderRadius: '99px',
  '& .MuiButton-endIcon': { transition: 'transform 0.3s ease' },
  '&:hover .MuiButton-endIcon': { transform: 'translateX(4px)' }
}

export function PrimaryButton({ children, onClick, white }) {
  return (
    <Button
      variant="contained"
      endIcon={<ArrowForwardIcon />}
      onClick={onClick}
      sx={{
        ...baseButtonSx,
        ...(white
          ? {
              color: '#6161FF',
              bgcolor: '#FFFFFF',
              boxShadow: '0 12px 30px -10px rgba(0, 0, 0, 0.35)',
              '&:hover': { bgcolor: '#FFFFFF' }
            }
          : {
              background: 'linear-gradient(90deg, #6161FF 0%, #8A5CFF 100%)',
              boxShadow: '0 12px 30px -8px rgba(97, 97, 255, 0.6)',
              '&:hover': { boxShadow: '0 16px 36px -8px rgba(97, 97, 255, 0.75)' }
            })
      }}
    >
      {children}
    </Button>
  )
}

export function SecondaryButton({ children, onClick, dark }) {
  return (
    <Button
      onClick={onClick}
      sx={{
        ...baseButtonSx,
        ...(dark
          ? {
              color: '#FFFFFF',
              border: '1px solid rgba(255, 255, 255, 0.25)',
              '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.08)' }
            }
          : {
              color: '#333446',
              bgcolor: '#FFFFFF',
              boxShadow: '0 8px 20px -12px rgba(31, 31, 61, 0.4)',
              '&:hover': { bgcolor: '#FFFFFF', color: '#5034FF' }
            })
      }}
    >
      {children}
    </Button>
  )
}
