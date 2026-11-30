import { Box, Paper } from '@mui/material'
import { motion, AnimatePresence } from 'motion/react'
import { useRef, useState } from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { fadeUpVariants, fadeLeftVariants, fadeRightVariants, scrollViewport } from '~/helpers/hooks/useScrollAnimation'
import box from '~/assets/image-main/box.png'
import table from '~/assets/image-main/table.png'
import planner from '~/assets/image-main/planner.png'
import { gutter } from '~/components/HomePage/layout/gutter'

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
        px: { xs: 4, md: 10, lg: gutter(200) },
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
          className="w-full lg:w-1/3 flex flex-col gap-2 justify-center"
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
                className="group cursor-pointer p-4 rounded-2xl h-fit"
                sx={{
                  minWidth: '200px',
                  color: 'black',
                  bgcolor: active ? '#FFFFFF' : 'transparent',
                  boxShadow: active ? '0 18px 40px -18px rgba(31, 31, 61, 0.28)' : 'none',
                  transition: 'all 0.35s ease'
                }}
              >
                <div className="flex items-start gap-4">
                  {/* Số thứ tự: tô tím khi đang chọn */}
                  <div
                    className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-[14px] font-semibold transition-all duration-300 ${
                      active
                        ? 'bg-gradient-to-br from-[#6161FF] to-[#A25AFD] text-white shadow-[0_8px_18px_-8px_rgba(97,97,255,0.9)]'
                        : 'bg-[#F0F3FF] text-[#8A8AA8] group-hover:text-[#6161FF]'
                    }`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <div className="flex-1 pt-[6px]">
                    <div
                      className={`text-[17px] font-semibold transition-colors duration-300 ${
                        active ? 'text-[#1F1F3D]' : 'text-[#8A8AA8] group-hover:text-[#1F1F3D]'
                      }`}
                    >
                      {tab.label}
                    </div>

                    {/* Mô tả mở ra ở tab đang chọn */}
                    <AnimatePresence initial={false}>
                      {active && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="text-[15px] leading-relaxed text-[#5B5B7A] pt-2 lg:block hidden">
                            {tab.description}
                          </div>
                          <div className="text-[15px] text-[#5B5B7A] pt-2 lg:hidden">{tab.desMobile}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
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
