import Slider from 'react-slick'
import { Box } from '@mui/material'
import { motion } from 'motion/react'
import TestimonialSlide from './TestimonialSlide'
import { fadeUpVariants, scrollViewport } from '~/helpers/hooks/useScrollAnimation'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { gutter } from '~/components/HomePage/layout/gutter'

const testimonials = [
  {
    quote:
      '[Wednesday] là công cụ lý tưởng để kết nối những tâm hồn đồng điệu trong cuộc đời đầy rẫy những lo toan vất vả. Lựa chọn Wednesday là một quyết định đúng đắn để dẫn đến thành công hôm nay của tôi.',
    author: 'Dũng MC',
    title: 'Giám đốc điều hành tại Mac-UV',
    stat: '95% người dùng nói rằng Wednesday giúp họ tìm được giải pháp tối ưu hơn trong quản lý công việc của họ.',
    source: 'Khảo sát ý kiến người dùng của Wednesday'
  },
  {
    quote:
      'Chúng tôi sử dụng Wednesday để làm rõ các bước, yêu cầu và thủ tục. Đây là điều đặc biệt khi giao tiếp với các nhóm có sự khác biệt sâu sắc về ngôn ngữ và văn hóa',
    author: 'John Wick',
    title: 'Giám đốc phát triển KTA/PLC',
    stat: '77% người cho biết Wednesday giúp họ cải thiện giao tiếp với đồng nghiệp.',
    source: 'Khảo sát ý kiến người dùng của Wednesday'
  },
  {
    quote:
      '[Wednesday] lý tưởng cho việc đơn giản hóa các quy trình. Là người quản lý, tôi có thể chia quy trình thành từng phần nhỏ cho nhóm rồi phân công công việc nhưng vẫn có thể quan sát toàn bộ quy trình.',
    author: 'Jirachino1',
    title: 'Chủ tịch tập đoàn PLMJT',
    stat: '80% người dùng thích sự thân thiện của Wednesday.',
    source: 'Khảo sát ý kiến người dùng của Wednesday'
  }
]

const settings = {
  dots: true,
  infinite: true,
  speed: 500,
  arrows: true,
  slidesToShow: 1,
  slidesToScroll: 1
}

function NoiPhet() {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={scrollViewport}
    >
      <Box
        sx={{
          width: 'full',
          px: { xs: 4, md: 10, lg: gutter(240, 1080) },
          pb: 6,
          '& .slick-dots': { bottom: '-44px' },
          '& .slick-dots li': { width: 'auto', margin: '0 4px' },
          '& .slick-dots li button': {
            width: '10px',
            height: '10px',
            p: 0,
            borderRadius: '99px',
            bgcolor: '#D0D4F7',
            transition: 'all 0.3s ease'
          },
          '& .slick-dots li button:before': { display: 'none' },
          '& .slick-dots li.slick-active button': {
            width: '28px',
            background: 'linear-gradient(90deg, #6161FF, #C05AFD)'
          },
          '& .slick-prev, & .slick-next': {
            display: { xs: 'none !important', lg: 'block !important' },
            width: '44px',
            height: '44px',
            borderRadius: '99px',
            bgcolor: '#FFFFFF',
            boxShadow: '0 8px 24px rgba(97, 97, 255, 0.2)',
            zIndex: 2,
            transition: 'transform 0.2s ease'
          },
          '& .slick-prev:hover, & .slick-next:hover, & .slick-prev:focus, & .slick-next:focus': {
            bgcolor: '#FFFFFF'
          },
          '& .slick-prev:hover, & .slick-next:hover': { transform: 'translateY(-50%) scale(1.1)' },
          '& .slick-prev': { left: '-40px' },
          '& .slick-next': { right: '-40px' },
          '& .slick-prev:before, & .slick-next:before': { color: '#6161FF', fontSize: '24px', opacity: 1 },
          '& .slick-slide > div': { px: 4, pt: 2, pb: 6 }
        }}
      >
        <Slider {...settings} className="custom-slick">
          {testimonials.map((item, index) => (
            <TestimonialSlide key={index} {...item} />
          ))}
        </Slider>
      </Box>
    </motion.div>
  )
}

export default NoiPhet
