// Lề hai bên cho landing: màn laptop giữ lề cũ (min px),
// màn rộng thì nội dung tối đa `max` px và căn giữa → mọi section thẳng mép với Footer (max-w-7xl).
export const CONTENT_MAX = 1280

export const gutter = (min, max = CONTENT_MAX) => `max(${min}px, calc((100% - ${max}px) / 2))`
