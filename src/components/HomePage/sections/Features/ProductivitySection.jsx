import { Box, Paper } from '@mui/material'
import { motion } from 'motion/react'
import { useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { fadeUpVariants, fadeLeftVariants, fadeRightVariants, scrollViewport } from '~/helpers/hooks/useScrollAnimation'
import box from '~/assets/image-main/box.png'
import table from '~/assets/image-main/table.png'
import planner from '~/assets/image-main/planner.png'

const tabContent = [
  {
    label: 'Hộp thư đến',
    description:
      'Khi bạn nghĩ đến điều gì đó, nó sẽ nằm trong Hộp thư đến của bạn. Ghi lại những việc cần làm của bạn mọi lúc, mọi nơi.',
    desMobile: 'Ghi chú mọi ý tưởng tiện dụng',
    image: box
  },
  {
    label: 'Bảng',
    description:
      'Danh sách việc cần làm của bạn có thể dài, nhưng có thể quản lý được! Theo dõi mọi thứ từ "việc cần làm để giải quyết" đến "nhiệm vụ đã hoàn thành!"',
    desMobile: 'Quản lý danh sách hiệu quả',
    image: table
  },
  {
    label: 'Người lập kế hoạch',
    description:
      'Kéo, thả, hoàn thành. Ghi các nhiệm vụ quan trọng nhất vào lịch và dành thời gian cho những việc thực sự quan trọng.',
    desMobile: 'Dành thời gian cho những việc quan trọng',
    image: planner
  }
]

const AUTOPLAY_MS = 5000

function Table() {
  const sliderRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    fade: true,
    autoplay: true,
    autoplaySpeed: AUTOPLAY_MS,
    pauseOnHover: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    beforeChange: (current, next) => setActiveIndex(next)
  }

  const handleTabClick = (index) => {
    setActiveIndex(index)
    sliderRef.current.slickGoTo(index)
  }

  return (
    <Box
      sx={{
        width: 'full',
        height: 'auto',
        display: 'flex',
        flexDirection: 'column',
        px: { xs: 4, md: 10, lg: 25 },
        py: { xs: 3, md: 6, lg: 10 },
        gap: 3,
        color: 'black',
        backgroundColor: 'white',
        overflow: 'hidden'
      }}
    >
      <motion.div
        className="md:text-[40px] text-[32px] font-semibold tracking-tight text-[#1F1F3D]"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        Năng suất làm việc{' '}
        <span className="bg-gradient-to-r from-[#6161FF] to-[#C05AFD] bg-clip-text text-transparent">mạnh mẽ</span>
      </motion.div>
      <motion.p
        className="text-[19px] leading-relaxed font-light text-[#4B4B6B] max-w-[560px]"
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        Luôn ngăn nắp và hiệu quả với hệ thống bảng và cột. Mọi ý tưởng hoặc trách nhiệm dù nhỏ đến đâu đều có vị trí
        của nó. Trăm hạt mưa không hạt nào rơi sai chỗ.
      </motion.p>
      <motion.div
        className="text-[26px] flex justify-end text-[#6161FF]"
        style={{ fontFamily: 'Dancing Script', fontWeight: 600 }}
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={scrollViewport}
      >
        -- Bùi Dũng --
      </motion.div>

      <Box className="flex gap-8 flex-col lg:flex-row lg:items-center">
        {/* Left Menu */}
        <motion.div
          className="w-full lg:w-1/3 flex flex-col gap-3 justify-center"
          variants={fadeLeftVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          {tabContent.map((tab, index) => {
            const active = index === activeIndex
            return (
              <Paper
                key={index}
                onClick={() => handleTabClick(index)}
                elevation={0}
                className="cursor-pointer relative p-5 rounded-2xl h-fit"
                sx={{
                  maxHeight: '200px',
                  overflow: 'hidden',
                  minWidth: '200px',
                  color: 'black',
                  bgcolor: active ? '#FFFFFF' : '#F6F7FB',
                  border: '1px solid',
                  borderColor: active ? 'rgba(97, 97, 255, 0.25)' : 'transparent',
                  boxShadow: active ? '0 16px 32px -12px rgba(97, 97, 255, 0.35)' : 'none',
                  transform: active ? 'translateX(6px)' : 'none',
                  transition: 'all 0.3s ease',
                  '&:hover': { bgcolor: '#FFFFFF' }
                }}
              >
                {/* Vạch màu bên trái trượt theo tab đang chọn */}
                {active && (
                  <motion.div
                    layoutId="productivity-tab-bar"
                    className="absolute left-0 top-0 bottom-0 w-[5px] bg-gradient-to-b from-[#6161FF] to-[#C05AFD]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <div className={`font-semibold text-[17px] ${active ? 'text-[#6161FF]' : 'text-gray-800'}`}>
                  {tab.label}
                </div>
                <div className="text-gray-600 lg:block hidden pt-1">{tab.description}</div>
                <div className="text-gray-600 lg:hidden pt-1">{tab.desMobile}</div>

                {/* Thanh tiến độ tự chuyển */}
                {active && (
                  <div className="absolute left-0 right-0 bottom-0 h-[3px] bg-[#EEF0FF]">
                    <motion.div
                      key={activeIndex}
                      className="h-full bg-[#6161FF]"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                    />
                  </div>
                )}
              </Paper>
            )
          })}
        </motion.div>

        {/* Right Slider */}
        <motion.div
          className="flex-1 lg:w-2/3 w-full"
          variants={fadeRightVariants}
          initial="hidden"
          whileInView="visible"
          viewport={scrollViewport}
        >
          <Box
            sx={{
              p: { xs: 1, md: 1.5 },
              borderRadius: '24px',
              background: 'linear-gradient(135deg, #F0F3FF 0%, #F7EEFF 100%)',
              boxShadow: '0 30px 60px -20px rgba(31, 31, 61, 0.25)'
            }}
          >
            <Slider ref={sliderRef} {...settings}>
              {tabContent.map((tab, index) => (
                <img key={index} src={tab.image} alt={tab.label} className="w-full h-full rounded-2xl" />
              ))}
            </Slider>
          </Box>
        </motion.div>
      </Box>
    </Box>
  )
}

export default Table
