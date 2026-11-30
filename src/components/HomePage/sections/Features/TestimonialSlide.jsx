// TestimonialSlide.jsx
import { Box, Typography } from '@mui/material'
import FormatQuoteIcon from '@mui/icons-material/FormatQuote'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

function TestimonialSlide({ quote, author, title, stat, source }) {
  return (
    <Box
      className="slide-item"
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', lg: 'row' },
        width: '100%',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid #ECEEFB',
        boxShadow: '0 20px 50px -24px rgba(31, 31, 61, 0.25)'
      }}
    >
      {/* Trích dẫn */}
      <Box sx={{ width: { xs: '100%', lg: '66%' }, p: { xs: 3, lg: 5 }, bgcolor: '#fff', position: 'relative' }}>
        <FormatQuoteIcon sx={{ fontSize: 56, color: '#6161FF', opacity: 0.15, mb: 1 }} />
        <div className="text-sm lg:text-xl font-light leading-relaxed text-[#333446]">{quote}</div>

        <div className="flex items-center gap-3 mt-6">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#6161FF] to-[#C05AFD] text-white font-semibold flex items-center justify-center">
            {author.charAt(0)}
          </div>
          <div>
            <Typography sx={{ fontWeight: 600, color: '#1F1F3D' }}>{author}</Typography>
            <Typography sx={{ fontWeight: 300, fontSize: 14, color: '#5B5B7A' }}>{title}</Typography>
          </div>
        </div>

        <div className="group text-[14px] font-medium text-[#6161FF] cursor-pointer flex justify-end items-center gap-1 mt-2">
          <span className="group-hover:underline">Đọc câu chuyện</span>
          <ArrowForwardIcon sx={{ fontSize: 16 }} className="transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </Box>

      {/* Thống kê */}
      <Box
        sx={{
          width: { xs: '100%', lg: '34%' },
          p: { xs: 3, lg: 5 },
          background: 'linear-gradient(160deg, #6161FF 0%, #91BAFE 100%)',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          justifyContent: 'space-between'
        }}
      >
        <Typography
          sx={{
            fontWeight: 700,
            lineHeight: 1.5,
            fontSize: { xs: '0.95rem', lg: '1.15rem' },
            color: 'white'
          }}
        >
          {stat}
        </Typography>
        <Typography sx={{ fontSize: 14, textDecoration: 'underline', color: 'rgba(255, 255, 255, 0.85)' }}>
          {source}
        </Typography>
      </Box>
    </Box>
  )
}

export default TestimonialSlide
