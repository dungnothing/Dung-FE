import { Box, Card, IconButton, Button } from '@mui/material'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import { useRef, useState } from 'react'
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter'
import SupportAgentIcon from '@mui/icons-material/SupportAgent'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { fadeUpVariants, scrollViewport } from '~/helpers/hooks/useScrollAnimation'
import { gutter } from '~/components/HomePage/layout/gutter'

const cardData = [
  {
    title: 'Sáng tạo',
    title1: '& Thiết kế',
    description: 'Sự kết hợp hoàn hảo',
    gradientColors: '#24C4E6',
    iconText: 'Wednesday work',
    iconText1: 'management',
    icon: <BusinessCenterIcon sx={{ color: '#FFFDF6' }} />
  },
  {
    title: 'Sản phẩm',
    title1: '& Phần mềm',
    description: 'Quá nhanh quá nguy hiểm',
    gradientColors: '#FF596D',
    iconText: 'Wednesday work',
    iconText1: 'management',
    icon: <BusinessCenterIcon sx={{ color: '#FFFDF6' }} />
  },
  {
    title: 'Nhân sự',
    title1: '& Tuyển dụng',
    description: 'Chiêu mộ nhân tài',
    gradientColors: '#1F0F83',
    iconText: 'Wednesday work',
    iconText1: 'management',
    icon: <BusinessCenterIcon sx={{ color: '#FFFDF6' }} />
  },
  {
    title: 'Marketing',
    title1: '& Thương hiệu',
    description: 'Tạo ra sự khác biệt',
    gradientColors: '#879AFF',
    iconText: 'Wednesday work',
    iconText1: 'management',
    icon: <BusinessCenterIcon sx={{ color: '#FFFDF6' }} />
  },
  {
    title: 'Dự án',
    title1: '& Công việc',
    description: 'Hoàn thành đúng hạn mọi dự án',
    gradientColors: '#00CA72',
    iconText: 'Wednesday work',
    iconText1: 'management',
    icon: <BusinessCenterIcon sx={{ color: '#FFFDF6' }} />
  },
  {
    title: 'CRM',
    title1: '& Bán Hàng',
    description: 'Tập trung vào những giao dịch hiệu quả',
    gradientColors: '#673971',
    iconText: 'Wednesday',
    iconText1: 'CRM',
    icon: <SupportAgentIcon sx={{ color: '#FFFDF6' }} />
  },
  {
    title: 'IT',
    title1: '& Hỗ Trợ',
    description: 'Giải quyết vấn đề nhanh chóng',
    gradientColors: '#879AFF',
    iconText: 'Wednesday',
    iconText1: 'support',
    icon: <SupportAgentIcon sx={{ color: '#FFFDF6' }} />
  }
]

const settings = {
  dots: false,
  infinite: true,
  speed: 400,
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: false,
  responsive: [
    { breakpoint: 1100, settings: { slidesToShow: 3 } },
    { breakpoint: 820, settings: { slidesToShow: 2 } },
    { breakpoint: 560, settings: { slidesToShow: 1 } }
  ]
}

// Mép trái/phải của khung nội dung, trùng với các section khác
const edge = { xs: '16px', md: '32px', lg: gutter(32) }

// Nút mũi tên trắng nổi
const arrowButtonSx = {
  bgcolor: '#FFFFFF',
  color: '#1F1F3D',
  width: 52,
  height: 52,
  boxShadow: '0 8px 24px rgba(31, 31, 61, 0.15)',
  transition: 'all 0.25s ease',
  '&:hover': { bgcolor: '#6161FF', color: '#FFFFFF', transform: 'scale(1.1)' }
}

function CardArrow() {
  const navigate = useNavigate()
  const [hoveredCard, setHoveredCard] = useState(null)
  const sliderRef = useRef(null)

  return (
    <motion.div variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={scrollViewport}>
      <Box
        sx={{
          width: '100%',
          py: 4,
          px: edge,
          position: 'relative',
          '& .slick-slide': {
            padding: '0 10px',
            boxSizing: 'border-box',
            display: 'flex',
            justifyContent: 'center'
          },
          // slick centerMode ghi đè padding của .slick-list → chừa chỗ cho card nhấc lên + bóng ở đây
          '& .slick-slide > div': {
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            pt: 3,
            pb: 6,
            '& > div': { width: '100%' }
          }
        }}
      >
        <div className="overflow-hidden">
          <div className="-mx-[10px]">
            <Slider ref={sliderRef} {...settings}>
              {cardData.map((card, index) => (
                <div key={index}>
                  <motion.div
                    className="w-full"
                    whileHover={{ y: -10 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <Card
                      sx={{
                        width: '100%',
                        height: '350px',
                        borderRadius: '20px',
                        p: 4,
                        position: 'relative',
                        overflow: 'hidden',
                        background: `linear-gradient(145deg, ${card.gradientColors} 0%, ${card.gradientColors}CC 100%)`,
                        boxShadow:
                          hoveredCard === index
                            ? `0 24px 48px -12px ${card.gradientColors}AA`
                            : `0 10px 24px -12px ${card.gradientColors}88`,
                        transition: 'box-shadow 0.3s ease'
                      }}
                    >
                      {/* Vòng sáng trang trí góc phải */}
                      <motion.div
                        className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-white/15"
                        animate={{ scale: hoveredCard === index ? 1.4 : 1 }}
                        transition={{ duration: 0.5 }}
                      />
                      <div className="absolute -bottom-20 -left-10 w-40 h-40 rounded-full bg-white/10" />

                      <Box
                        sx={{
                          position: 'relative',
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                          transition: 'all 0.3s ease',
                          opacity: hoveredCard === index ? 0.25 : 1,
                          transform: hoveredCard === index ? 'scale(0.95)' : 'scale(1)'
                        }}
                      >
                        <div>
                          <div className="text-[34px] leading-tight font-semibold text-[#FFFDF6]">{card.title}</div>
                          <div className="text-[34px] leading-tight font-light text-[#FFFDF6]">{card.title1}</div>
                          <div className="text-[18px] font-light text-[#FFFDF6]/90 pt-4">{card.description}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-xl bg-white/20 flex items-center justify-center">
                            {card.icon}
                          </div>
                          <div className="flex flex-col">
                            <div className="text-[15px] font-medium text-[#FFFDF6]">{card.iconText}</div>
                            <div className="text-[15px] font-light text-[#FFFDF6]/80">{card.iconText1}</div>
                          </div>
                        </div>
                      </Box>

                      <AnimatePresence>
                        {hoveredCard === index && (
                          <motion.div
                            className="absolute inset-0 flex items-center justify-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <motion.div
                              initial={{ y: 16, scale: 0.9 }}
                              animate={{ y: 0, scale: 1 }}
                              exit={{ y: 16, scale: 0.9 }}
                              transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                            >
                              <Button
                                variant="contained"
                                endIcon={<ArrowForwardIcon />}
                                sx={{
                                  px: 3.5,
                                  height: '50px',
                                  fontSize: '18px',
                                  fontWeight: 600,
                                  textTransform: 'none',
                                  borderRadius: '99px',
                                  color: card.gradientColors,
                                  backgroundColor: '#FFFFFF',
                                  boxShadow: '0 10px 24px rgba(0, 0, 0, 0.2)',
                                  '& .MuiButton-endIcon': { transition: 'transform 0.3s ease' },
                                  '&:hover': { backgroundColor: '#FFFFFF' },
                                  '&:hover .MuiButton-endIcon': { transform: 'translateX(4px)' }
                                }}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  navigate('/sign-up')
                                }}
                              >
                                Bắt đầu
                              </Button>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </Card>
                  </motion.div>
                </div>
              ))}
            </Slider>
          </div>
        </div>

        <IconButton
          sx={{
            ...arrowButtonSx,
            position: 'absolute',
            top: 'calc(50% - 12px)',
            left: edge,
            transform: 'translate(-50%, -50%)',
            zIndex: 2,
            '&:hover': { ...arrowButtonSx['&:hover'], transform: 'translate(-50%, -50%) scale(1.1)' }
          }}
          onClick={() => sliderRef.current?.slickPrev()}
        >
          <ArrowBackIcon sx={{ fontSize: '26px' }} />
        </IconButton>
        <IconButton
          sx={{
            ...arrowButtonSx,
            position: 'absolute',
            top: 'calc(50% - 12px)',
            right: edge,
            transform: 'translate(50%, -50%)',
            zIndex: 2,
            '&:hover': { ...arrowButtonSx['&:hover'], transform: 'translate(50%, -50%) scale(1.1)' }
          }}
          onClick={() => sliderRef.current?.slickNext()}
        >
          <ArrowForwardIcon sx={{ fontSize: '26px' }} />
        </IconButton>
      </Box>
    </motion.div>
  )
}

export default CardArrow
