import { useNavigate } from 'react-router-dom'

const MenuButton = ({ title, icon, path, onClose }) => {
  const navigate = useNavigate()

  const handleClick = () => {
    if (path) {
      navigate(path)
    }
    if (onClose) {
      onClose()
    }
  }

  return (
    <div
      className="group flex w-full items-center gap-3 px-3 py-2 cursor-pointer rounded-xl text-[#333446] transition-all duration-200 hover:bg-[#F0F3FF] hover:text-[#5034FF] hover:translate-x-1"
      onClick={handleClick}
    >
      <div className="w-9 h-9 shrink-0 rounded-lg bg-[#F0F3FF] text-[#6161FF] flex items-center justify-center transition-all duration-200 group-hover:bg-[#6161FF] group-hover:text-white group-hover:shadow-[0_6px_14px_-6px_rgba(97,97,255,0.8)]">
        {icon}
      </div>
      <p className="text-[15px]/[22px] font-medium">{title}</p>
    </div>
  )
}

export default MenuButton
