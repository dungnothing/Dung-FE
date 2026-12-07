import { clsx } from 'clsx'

export const API_ROOT = import.meta.env.PROD ? 'https://dung-be-w74s.onrender.com' : 'http://localhost:8001'

export const textColor = (theme) => (theme.palette.mode === 'dark' ? '#B6C2CF' : '#172b4d')

export function cn(...inputs) {
  return clsx(inputs)
}
