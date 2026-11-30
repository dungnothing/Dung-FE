// Lề hai bên dùng chung cho mọi section landing → mép nội dung thẳng hàng từ header tới footer.
// Màn rộng: nội dung tối đa CONTENT_MAX px, căn giữa.
export const CONTENT_MAX = 1280

export const gutter = (min, max = CONTENT_MAX) => `max(${min}px, calc((100% - ${max}px) / 2))`

export const EDGE_X = { xs: '16px', md: '40px', lg: gutter(80) }
