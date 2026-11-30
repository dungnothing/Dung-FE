import { Box, Typography, IconButton } from '@mui/material'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import FacebookIcon from '@mui/icons-material/Facebook'
import YouTubeIcon from '@mui/icons-material/YouTube'
import InstagramIcon from '@mui/icons-material/Instagram'
import XIcon from '@mui/icons-material/X'
import RedditIcon from '@mui/icons-material/Reddit'
import GooglePlay from '~/assets/image-app/chplay.png'
import { motion } from 'motion/react'
import { fadeUpVariants, staggerContainerVariants, staggerItemVariants, scrollViewport } from '~/helpers/hooks/useScrollAnimation'
import AppStore from '~/assets/image-app/appstore.png'
import Brand from '~/assets/image-app/brand.png'

const footerData = {
  columns: [
    {
      title: 'Features',
      links: [
        { label: 'Docs', href: '#' },
        { label: 'Integrations', href: '#' },
        { label: 'Automations', href: '#' },
        { label: 'AI', href: '#' },
        { label: 'Dashboards', href: '#' },
        { label: 'Kanban', href: '#' },
        { label: 'Gantt', href: '#' }
      ]
    },
    {
      title: 'Use cases',
      links: [
        { label: 'Marketing', href: '#' },
        { label: 'Project management', href: '#' },
        { label: 'Sales', href: '#' },
        { label: 'Developers', href: '#' },
        { label: 'HR', href: '#' },
        { label: 'IT', href: '#' },
        { label: 'Operations', href: '#' },
        { label: 'Construction', href: '#' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About us', href: '#' },
        { label: "Careers - We're hiring!", href: '#' },
        { label: 'Insights for leaders', href: '#' },
        { label: 'Press', href: '#' },
        { label: 'Customer stories', href: '#' },
        { label: 'Become a partner', href: '#' },
        { label: 'Sustainability & ESG', href: '#' },
        { label: 'Affiliates', href: '#' },
        { label: 'Emergency Response', href: '#' },
        { label: 'Investor relations', href: '#' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { label: 'Help Center', href: '#' },
        { label: 'Community', href: '#' },
        { label: 'Blog', href: '#' },
        { label: "What's new", href: '#' },
        { label: 'Global events', href: '#' },
        { label: 'Startup for startup', href: '#' },
        { label: 'App development', href: '#' },
        { label: 'Find a partner', href: '#' },
        { label: 'Hire an expert', href: '#' },
        { label: 'Compare', href: '#' }
      ]
    }
  ]
}

const TikTokIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
)

const socials = [
  { icon: <RedditIcon sx={{ fontSize: 18 }} />, url: 'https://www.reddit.com/', color: '#FF4500' },
  { icon: <LinkedInIcon sx={{ fontSize: 18 }} />, url: 'https://www.linkedin.com/', color: '#0A66C2' },
  { icon: <FacebookIcon sx={{ fontSize: 18 }} />, url: 'https://www.facebook.com/', color: '#1877F2' },
  { icon: <YouTubeIcon sx={{ fontSize: 18 }} />, url: 'https://www.youtube.com/', color: '#FF0000' },
  { icon: <XIcon sx={{ fontSize: 18 }} />, url: 'https://twitter.com/', color: '#000000' },
  { icon: <InstagramIcon sx={{ fontSize: 18 }} />, url: 'https://www.instagram.com/', color: '#E1306C' },
  { icon: <TikTokIcon />, url: 'https://www.tiktok.com/', color: '#000000' }
]

const legalLinks = ['Legal', 'Terms of Service', 'Privacy policy', 'Your privacy choices']

const linkSx = {
  fontSize: 13,
  color: '#676879',
  cursor: 'default',
  lineHeight: 1.5,
  width: 'fit-content',
  transition: 'all 0.2s ease',
  '&:hover': { color: '#6161FF', transform: 'translateX(3px)' }
}

export default function Footer({ isChoice }) {
  const blurStyle = {
    transition: 'all 0.2s ease',
    filter: isChoice ? 'blur(4px) brightness(0.8)' : 'none',
    opacity: isChoice ? 0.8 : 1,
    pointerEvents: isChoice ? 'none' : 'auto'
  }

  return (
    <Box
      sx={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(180deg, #F6F7FB 0%, #EEF0FF 100%)',
        px: { xs: 3, md: 6, lg: 10 },
        pt: { xs: 5, md: 8 },
        pb: { xs: 4, md: 6 },
        gap: 4,
        overflow: 'hidden'
      }}
    >
      {/* Vạch gradient trên cùng */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#6161FF] via-[#C05AFD] to-[#FF9AD5]" />

      <div className="flex justify-center items-center">
        <div className="flex max-w-7xl gap-10 flex-col w-full" style={blurStyle}>
          <motion.div variants={fadeUpVariants} initial="hidden" whileInView="visible" viewport={scrollViewport}>
            <img src={Brand} alt="" className="max-h-8 w-fit" />
            <div className="text-[14px] font-light text-[#5B5B7A] pt-3 max-w-[360px]">
              Nơi công việc ví von như là một cơn gió. Nơi nào có gió, nơi đó có Wednesday
            </div>
          </motion.div>

          {/* Main Footer Content - Grid Layout */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={scrollViewport}
          >
            {footerData.columns.map((column, index) => (
              <motion.div key={index} variants={staggerItemVariants}>
                <Typography sx={{ fontSize: 14, fontWeight: 700, color: '#1F1F3D', mb: 2, lineHeight: 1.4 }}>
                  {column.title}
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
                  {column.links.map((link, linkIndex) => (
                    <Typography key={linkIndex} sx={linkSx}>
                      {link.label}
                    </Typography>
                  ))}
                </Box>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <div
        className="w-full h-[1px] max-w-7xl mx-auto bg-gradient-to-r from-transparent via-[#D0D4F7] to-transparent"
        style={blurStyle}
      />

      {/* Bottom Section */}
      <div className="flex justify-center items-center">
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 3,
            maxWidth: '1280px',
            width: '100%',
            mx: 'auto',
            ...blurStyle
          }}
        >
          {/* Left Section */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, flex: 1, minWidth: '280px' }}>
            {/* Social Icons */}
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {socials.map((social, index) => (
                <IconButton
                  key={index}
                  size="small"
                  sx={{
                    bgcolor: '#FFFFFF',
                    color: '#676879',
                    width: 36,
                    height: 36,
                    boxShadow: '0 4px 12px -6px rgba(31, 31, 61, 0.25)',
                    transition: 'all 0.25s ease',
                    '&:hover': { bgcolor: social.color, color: '#FFFFFF', transform: 'translateY(-3px)' }
                  }}
                  onClick={() => window.open(social.url, '_blank')}
                >
                  {social.icon}
                </IconButton>
              ))}
            </Box>

            {/* Legal Links */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              {legalLinks.map((label, index) => (
                <Box key={label} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {index > 0 && <span style={{ color: '#d0d4e4' }}>|</span>}
                  <Typography sx={{ ...linkSx, '&:hover': { color: '#6161FF' } }}>{label}</Typography>
                </Box>
              ))}
            </Box>

            {/* Copyright */}
            <Typography sx={{ fontSize: 12, color: '#676879', mt: 1 }}>All Rights Reserved © wednesday.com</Typography>

            {/* Accessibility Statement */}
            <Typography sx={{ ...linkSx, fontSize: 12, '&:hover': { color: '#6161FF' } }}>
              Accessibility statement
            </Typography>
          </Box>

          {/* Right Section - App Download Buttons */}
          <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
            {[
              { src: GooglePlay, alt: 'Google Play', url: 'https://play.google.com/store' },
              { src: AppStore, alt: 'App Store', url: 'https://apps.apple.com/' }
            ].map((app) => (
              <motion.img
                key={app.alt}
                className="cursor-pointer h-[40px] w-auto rounded-lg"
                src={app.src}
                alt={app.alt}
                whileHover={{ y: -3, scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => window.open(app.url, '_blank')}
              />
            ))}
          </Box>
        </Box>
      </div>
    </Box>
  )
}
