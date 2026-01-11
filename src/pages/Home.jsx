import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { SmartphoneIcon, AppleIcon, AndroidRobotIcon, ArrowRightIcon } from '../components/Icons'

const Home = () => {
  const navigate = useNavigate()

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const buttonVariants = {
    hover: {
      scale: 1.02,
      boxShadow: '0 0 20px rgba(0, 214, 50, 0.5)',
      transition: { duration: 0.2 },
    },
    tap: { scale: 0.98 },
  }

  return (
    <motion.div
      className="min-h-screen bg-playful-dark flex flex-col items-center justify-center px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="max-w-md w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Device Selection Card */}
        <motion.div
          className="bg-[#252525] rounded-2xl p-8 shadow-2xl mb-6"
          variants={itemVariants}
        >
          {/* Header Icon */}
          <motion.div className="flex justify-center mb-6" variants={itemVariants}>
            <SmartphoneIcon />
          </motion.div>

          {/* Title */}
          <motion.h1
            className="text-2xl md:text-3xl font-bold text-white text-center mb-3"
            variants={itemVariants}
          >
            Select Your Device to Continue
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="text-gray-400 text-center mb-8"
            variants={itemVariants}
          >
            We'll customize your rewards experience
          </motion.p>

          {/* iPhone Button */}
          <motion.button
            onClick={() => navigate('/rewards/iphone')}
            className="w-full bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#333333] rounded-xl p-4 mb-3 flex items-center justify-between transition-colors duration-200"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <div className="flex items-center space-x-3">
              <AppleIcon />
              <span className="text-lg font-bold text-white">iPhone</span>
            </div>
            <ArrowRightIcon />
          </motion.button>

          {/* Android Button */}
          <motion.button
            onClick={() => navigate('/rewards/android')}
            className="w-full bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#333333] rounded-xl p-4 flex items-center justify-between transition-colors duration-200"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <div className="flex items-center space-x-3">
              <AndroidRobotIcon />
              <span className="text-lg font-bold text-white">Android</span>
            </div>
            <ArrowRightIcon />
          </motion.button>
        </motion.div>

        {/* Footer */}
        <motion.footer
          className="text-center text-gray-500 text-sm"
          variants={itemVariants}
        >
          <div className="flex justify-center space-x-6 mb-2">
            <a
              href="#"
              className="hover:text-playful-green transition-colors duration-200"
            >
              Privacy
            </a>
            <a
              href="#"
              className="hover:text-playful-green transition-colors duration-200"
            >
              Terms
            </a>
            <a
              href="#"
              className="hover:text-playful-green transition-colors duration-200"
            >
              Disclaimer
            </a>
          </div>
          <p className="text-gray-600">© 2025 All rights reserved</p>
        </motion.footer>
      </motion.div>
    </motion.div>
  )
}

export default Home