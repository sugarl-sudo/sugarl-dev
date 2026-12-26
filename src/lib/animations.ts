import { type Variants } from "framer-motion";

// 内容は最初から読める状態にして、位置だけを動かす
export const slideUp: Variants = {
  hidden: { y: 28 },
  visible: {
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};
