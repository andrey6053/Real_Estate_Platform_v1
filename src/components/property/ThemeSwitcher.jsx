import { useLayoutEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";

export const ThemeSwitcher = () => {
  const [isDark, setIsDark] = useState((localStorage.getItem('theme') || 'light') === 'dark')

  useLayoutEffect(() => {
    if (isDark) document.documentElement.classList.add('dark')
  },[])
  return (
    <button
      onClick={() => {
          setIsDark((prev) => {
              const root = document.documentElement
              if (prev) root.classList.remove('dark');
              else root.classList.add('dark');
              localStorage.setItem('theme', prev ? 'light' : 'dark')
              return !prev
          })
        }}
      className="relative flex items-center w-14 h-8 rounded-full bg-gray-300 dark:bg-gray-700 transition-colors"
    >
      <div className={`absolute inset-0 flex items-center px-2`}>
        <AnimatePresence mode="wait">
          {!isDark ? (
            <motion.div
              key="sun"
              initial={{ opacity: isDark ? 0 : 1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="ml-auto"
            >
              <FiSun size={16} className="text-yellow-500" />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ opacity: isDark ? 1 : 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <FiMoon size={16} className="text-blue-400" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <motion.div
        className="absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-md"
        initial={{
            x: isDark ? 24 : 0
        }}
        animate={{
            transition: 0.2,
            x: isDark ? 24 : 0
        }}
      />
    </button>
  );
}
