import { ClickAwayListener, Paper, Divider, Button, Box } from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { ButtonStyle } from '~/styles/ButtonStyle'
import { useRef } from 'react'
import { motion } from 'motion/react'
import ProductMenu from './ProductMenu'
import SolutionMenu from './SolutionMenu'
import ResourceMenu from './ResourceMenu'
import { useNavigate } from 'react-router-dom'

// Nút ở thanh dưới menu: mũi tên trượt khi hover
const navActionSx = {
  ...ButtonStyle,
  gap: '6px',
  textTransform: 'none',
  '& svg': { transition: 'transform 0.2s ease' },
  '&:hover svg': { transform: 'translateX(3px)' }
}

function NavMenu({ open, onClose, introOpen, featureOpen, contactOpen, triggerRef }) {
  const menuRef = useRef(null)
  const navigate = useNavigate()

  const handleClickOutside = (event) => {
    if (triggerRef?.current?.contains(event.target) || menuRef?.current?.contains(event.target)) {
      return
    }
    onClose()
  }

  if (!open) return null

  return (
    <ClickAwayListener onClickAway={handleClickOutside}>
      <Paper
        ref={menuRef}
        sx={{
          position: 'fixed',
          top: '68px',
          right: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '70%',
          height: '413px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          zIndex: 1200,
          borderRadius: '20px',
          overflow: 'hidden',
          boxShadow: '0 24px 48px -16px rgba(31, 31, 61, 0.25)',
          animation: 'navMenuIn 0.25s ease',
          '@keyframes navMenuIn': {
            from: { opacity: 0, transform: 'translateX(-50%) translateY(-8px)' },
            to: { opacity: 1, transform: 'translateX(-50%) translateY(0)' }
          }
        }}
      >
        {/* Menu Content */}
        <motion.div
          key={introOpen ? 'intro' : featureOpen ? 'feature' : 'contact'}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {introOpen && <ProductMenu onClose={onClose} />}
          {featureOpen && <SolutionMenu onClose={onClose} />}
          {contactOpen && <ResourceMenu onClose={onClose} />}
        </motion.div>

        {/* Bottom Action Bar */}
        <Box className="h-full bg-gradient-to-r from-[#F0F3FF] to-[#F7EEFF] flex items-center border-t border-[#ECEEFB]">
          <Box className="flex gap-1 justify-between items-center mx-8 my-3 w-full">
            <div className="text-[14px] text-[#5B5B7A] font-light hidden md:block">
              Nơi nào có gió, nơi đó có <span className="font-semibold text-[#6161FF]">Wednesday</span>
            </div>
            <Box className="flex gap-1 items-center">
              <Button disableRipple sx={navActionSx} onClick={() => navigate('/sign-in')}>
                Bắt đầu trải nghiệm
                <ArrowForwardIcon sx={{ fontSize: '16px' }} />
              </Button>
              <Divider orientation="vertical" flexItem sx={{ borderColor: '#DADCE0' }} />
              <Button
                disableRipple
                sx={navActionSx}
                onClick={() => window.open('https://web.facebook.com/dungvhtb', '_blank')}
              >
                Cần tư vấn
                <ArrowForwardIcon sx={{ fontSize: '16px' }} />
              </Button>
            </Box>
          </Box>
        </Box>
      </Paper>
    </ClickAwayListener>
  )
}

export default NavMenu
