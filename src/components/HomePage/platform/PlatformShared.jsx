import { Box, Button } from '@mui/material'
import { useOutletContext } from 'react-router-dom'
import { useEffect } from 'react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export const ease = [0.22, 1, 0.36, 1]
export const CONSULT_URL = 'https://web.facebook.com/dungvhtb'
export const gradientText = 'bg-gradient-to-r from-[#6161FF] to-[#C05AFD] bg-clip-text text-transparent'

// Khung chung: chừa chỗ cho header, làm mờ khi menu mở, cuộn lên đầu khi đổi trang
export function PageShell({ slug, children }) {
  const isChoice = useOutletContext()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [slug])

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
