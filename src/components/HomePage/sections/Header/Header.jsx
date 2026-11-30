import { useLocation, useNavigate } from 'react-router-dom'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown'
import { useState, useRef, useEffect } from 'react'
import { Button, Box } from '@mui/material'
import NavMenu from './Navigation/NavMenu'
import { ButtonStyle } from '~/styles/ButtonStyle'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import Brand from '~/assets/image-app/brand.png'
import { gutter } from '~/components/HomePage/layout/gutter'

// Nút menu trên header: giữ màu tím khi menu đang mở
const navButtonSx = (active) => ({
  ...ButtonStyle,
  textTransform: 'none',
  gap: '2px',
  transition: 'all 0.2s ease',
  ...(active && { color: '#5034FF', backgroundColor: '#F0F3FF' })
})

function Header({ setIsChoice, onTopRef }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [introOpen, setIntroOpen] = useState(false)
  const [featureOpen, setFeatureOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const buttonRef = useRef(null)
  const buttonWrapperRef = useRef(null)
  const [activeMenu, setActiveMenu] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleMenuOpen = (menuType) => {
    const isSameMenu = activeMenu === menuType
    setActiveMenu(isSameMenu ? null : menuType)
    setOpen(!isSameMenu)
    setIntroOpen(!isSameMenu && menuType === 'intro')
    setFeatureOpen(!isSameMenu && menuType === 'feature')
    setContactOpen(!isSameMenu && menuType === 'contact')
    setIsChoice(!isSameMenu)
  }

  const handleClose = () => {
    setOpen(false)
    setActiveMenu(null)
    setIsChoice(false)
  }

  // Chuyển trang từ bất kỳ mục nào trong menu thì đóng menu
  useEffect(() => {
    handleClose()
  }, [pathname])

  return (
    <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Header Bar */}
      <Box
        component="header"
        ref={onTopRef}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          py: 1,
          px: { xs: 2, md: 8, lg: gutter(80) },
          maxHeight: '105px',
          width: '100%',
          backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.8)' : '#fff',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          boxShadow: scrolled ? '0 6px 24px -12px rgba(31, 31, 61, 0.2)' : 'none',
          transition: 'all 0.3s ease',
          position: 'fixed',
          zIndex: 100
        }}
      >
        {/* Bên trái - Logo và Navigation */}
        <Box ref={buttonWrapperRef} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Button
            disableRipple
            onClick={() => navigate('/')}
            sx={{
              '& img': { transition: 'transform 0.3s ease' },
              '&:hover': { backgroundColor: 'transparent' },
              '&:hover img': { transform: 'scale(1.05)' }
            }}
          >
            <img src={Brand} alt="" className="max-h-8" />
          </Button>

          <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: 2 }}>
            <Box ref={buttonRef}>
              <Button ref={buttonRef} onClick={() => handleMenuOpen('intro')} sx={navButtonSx(activeMenu === 'intro')}>
                Sản phẩm
                <KeyboardArrowDownIcon
                  sx={{
                    fontSize: '16px',
                    transform: activeMenu === 'intro' ? 'rotate(180deg)' : 'none',
                    transition: 'transform 0.2s'
                  }}
                />
              </Button>
            </Box>

            <Button disableRipple sx={navButtonSx(activeMenu === 'feature')} onClick={() => handleMenuOpen('feature')}>
              Tính năng
              <KeyboardArrowDownIcon
                sx={{
                  fontSize: '16px',
                  transform: activeMenu === 'feature' ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s'
                }}
              />
            </Button>

            <Button disableRipple sx={navButtonSx(activeMenu === 'contact')} onClick={() => handleMenuOpen('contact')}>
              Tài nguyên
              <KeyboardArrowDownIcon
                sx={{
                  fontSize: '16px',
                  transform: activeMenu === 'contact' ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.2s'
                }}
              />
            </Button>
          </Box>
        </Box>

        {/* Bên phải - Auth Buttons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'flex-end' }}>
          <Button
            sx={{
              color: '#333446',
              width: { lg: '123px', xs: '110px' },
              height: { lg: '40px', xs: '34px' },
              fontSize: { lg: '14px', xs: '12px' },
              borderRadius: '999px',
              p: 0,
              textTransform: 'none',
              fontWeight: 500,
              transition: 'all 0.2s ease',
              '&:hover': {
                color: '#5034FF',
                backgroundColor: '#F0F3FF'
              }
            }}
            onClick={() => navigate('/sign-in')}
          >
            Đăng nhập
          </Button>
          <Button
            variant="contained"
            endIcon={<ArrowForwardIcon sx={{ fontSize: { xs: 10, lg: 12 } }} />}
            sx={{
              width: { lg: '123px', xs: '110px' },
              height: { lg: '40px', xs: '34px' },
              fontSize: { lg: '14px', xs: '12px' },
              borderRadius: '999px',
              background: 'linear-gradient(90deg, #6161FF 0%, #8A5CFF 100%)',
              textTransform: 'none',
              fontWeight: 600,
              boxShadow: '0 8px 20px -8px rgba(97, 97, 255, 0.6)',
              p: 0,
              color: 'white',
              transition: 'all 0.25s ease',
              '& .MuiButton-endIcon': { transition: 'transform 0.25s ease' },
              '&:hover': { transform: 'translateY(-1px)', boxShadow: '0 12px 24px -8px rgba(97, 97, 255, 0.75)' },
              '&:hover .MuiButton-endIcon': { transform: 'translateX(3px)' }
            }}
            onClick={() => navigate('/sign-up')}
          >
            Đăng ký
          </Button>
        </Box>
      </Box>

      {/* Navigation Dropdown Menu */}
      <NavMenu
        open={open}
        onClose={handleClose}
        anchorEl={buttonRef.current}
        introOpen={introOpen}
        featureOpen={featureOpen}
        contactOpen={contactOpen}
        triggerRef={buttonWrapperRef}
      />
    </Box>
  )
}

export default Header
