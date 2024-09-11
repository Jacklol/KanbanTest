import { COLORS } from '@colors';
import { px } from '@constants/Px';
import { motion } from 'framer-motion';
import React from 'react';

export const Switch = ({ className, toggle = false, setToggle, disabled = false }) => (
  <motion.div
    layout
    layoutRoot
    style={{
      width: px(51),
      height: px(31),
      padding: px(2),
      paddingRight: px(2.5),
      backgroundColor: !disabled && toggle ? COLORS.greenStronglime : COLORS.lightGray,
    }}
    className={`flex  cursor-pointer items-center rounded-full   transition-colors ${
      !disabled && toggle ? 'justify-end' : 'justify-start '
    } ${className || ''}`}
    onClick={() => {
      if (!disabled) setToggle(!toggle);
    }}
    aria-hidden
  >
    <motion.div
      layout="position"
      transition={{
        duration: 0.2,
      }}
      style={{
        width: px(27),
        height: px(27),
      }}
      className="rounded-full bg-white"
    />
  </motion.div>
);

export default Switch;
