import { Box } from '@mui/material'
import { useOutletContext } from 'react-router-dom'
import { motion, useInView, animate } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { fadeUpVariants, scrollViewport } from '~/helpers/hooks/useScrollAnimation'
import HeroSection from './sections/Hero/HeroSection'
import FeatureCards from './sections/Features/FeatureCards'
import ProductivitySection from './sections/Features/ProductivitySection'
import Testimonials from './sections/Features/Testimonials'

// Số đếm chạy từ 0 khi cuộn tới
function CountUp({ to }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    const controls = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to])

  return <span ref={ref}>{value.toLocaleString('en-US')}</span>
}

function MainPage() {
  const isChoice = useOutletContext()

  return (
    <Box
      component="main"
      sx={{
        width: '100%',
        maxWidth: '100%',
        zIndex: 0,
        pt: 8,
        '& > *': {
          transition: 'all 0.2s ease',
          filter: isChoice ? 'blur(6px) brightness(0.8)' : 'none',
          opacity: isChoice ? 0.8 : 1,
          pointerEvents: isChoice ? 'none' : 'auto'
        }
      }}
    >
      {/* Hero Section */}
      <HeroSection />

      {/* Value Proposition */}
      <motion.div variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={scrollViewport}>
        <Box
          sx={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            pt: { xs: 6, md: 10 },
            pb: 2,
            px: 2
          }}
        >
          <div className="md:text-[52px] text-[34px] leading-tight font-semibold tracking-tight text-center text-[#1F1F3D]">
            Nâng cao{' '}
            <span className="bg-gradient-to-r from-[#6161FF] to-[#C05AFD] bg-clip-text text-transparent">
              hiệu suất
            </span>{' '}
            công việc của bạn
          </div>
          <div className="text-[20px] font-light text-[#5B5B7A] max-w-[560px] w-full text-center">
            Một hệ thống linh hoạt, giúp bạn làm việc nhóm hiệu quả
          </div>
        </Box>
      </motion.div>

      {/* Feature Cards Carousel */}
      <FeatureCards />

      {/* Productivity Features */}
      <ProductivitySection />

      {/* Social Proof */}
      <motion.div variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={scrollViewport}>
        <div className="w-full flex flex-col items-center gap-1 py-12 lg:px-0 px-4 text-center">
          <div className="text-[20px] font-light text-[#5B5B7A]">
            Được tin dùng bởi{' '}
            <span className="font-bold text-[28px] bg-gradient-to-r from-[#6161FF] to-[#C05AFD] bg-clip-text text-transparent">
              <CountUp to={123456} />+
            </span>{' '}
            người dùng trên toàn thế giới
          </div>
        </div>
      </motion.div>

      {/* Testimonials */}
      <Testimonials />
    </Box>
  )
}

export default MainPage
