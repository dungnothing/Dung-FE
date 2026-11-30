import { Box, Divider } from '@mui/material'
import Header from '../sections/Header/Header'
import Footer from '../sections/Footer/Footer'
import { useState, useRef, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { EDGE_X } from './gutter'

function HomeLayout() {
  const [isChoice, setIsChoice] = useState(false)
  const onTopRef = useRef(null)
  const { pathname } = useLocation()

  // Đổi trang thì về đầu trang ngay, không cuộn mượt từ vị trí cũ
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        maxWidth: '100vw',
        color: 'black',
        backgroundColor: 'white'
      }}
    >
      <Header setIsChoice={setIsChoice} onTopRef={onTopRef} />
      <Outlet context={isChoice} />
      <Divider sx={{ mt: 10, mx: EDGE_X }} />
      <Footer isChoice={isChoice} />
    </Box>
  )
}

export default HomeLayout
