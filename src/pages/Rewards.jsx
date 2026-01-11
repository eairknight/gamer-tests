import { motion } from 'framer-motion'
import {
  PlayfulLogo,
  CheckmarkIcon,
  StarIcon,
  ButtonArrowIcon,
} from '../components/Icons'
import { useCurrency, formatCurrency } from '../hooks/useCurrency'

const Rewards = () => {
  const currency = useCurrency()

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
      boxShadow: '0 0 30px rgba(0, 214, 50, 0.7)',
      transition: { duration: 0.2 },
    },
    tap: { scale: 0.98 },
  }

  const steps = [
    {
      number: '1',
      title: 'Sign Up Free',
      description: `Create your account and get a ${formatCurrency(5, currency)} bonus instantly.`,
    },
    {
      number: '2',
      title: 'Choose Tasks',
      description: 'Pick from games, surveys, or app offers.',
    },
    {
      number: '3',
      title: 'Earn Coins',
      description: 'Complete tasks and watch your balance grow.',
    },
    {
      number: '4',
      title: 'Cash Out',
      description: 'Withdraw instantly via PayPal, crypto, or gift cards.',
    },
  ]

  return (
    <motion.div
      className="min-h-screen bg-playful-dark"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="max-w-xl mx-auto px-4 py-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Top Logo/Brand */}
        <motion.div
          className="flex items-center space-x-2 mb-6"
          variants={itemVariants}
        >
          <PlayfulLogo />
          <span className="text-xl md:text-2xl font-bold text-white">
            Playful Rewards
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.div className="text-center mb-6" variants={itemVariants}>
          <h1 className="text-4xl md:text-5xl font-bold mb-3 leading-tight">
            <span className="text-white block">Get Paid to</span>
            <span className="block" style={{ color: 'rgb(0, 255, 0)' }}>Play Games</span>
          </h1>
          <p className="text-gray-200 text-base md:text-lg mt-6 max-w-sm mx-auto leading-relaxed">
            Earn real money testing apps, playing games & completing surveys.
            Instant cashouts to PayPal, crypto, or gift cards.
          </p>
        </motion.div>

        {/* Age Verification */}
        <motion.div className="text-center mb-6" variants={itemVariants}>
          <p className="text-white text-lg md:text-xl font-semibold mb-6">
            Are you 21+ years old?
          </p>

          {/* Age Gate Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
            {/* YES Button */}
            <motion.a
              href="https://media-path.online/cf/click/1"
              className="bg-playful-green hover:bg-[#00ff3a] text-white font-bold text-base py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-between w-full sm:w-auto sm:min-w-[160px] text-center no-underline"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <span>YES I AM 21+</span>
              <ButtonArrowIcon />
            </motion.a>

            {/* NO Button */}
            <motion.a
              href="https://media-path.online/cf/click/2"
              className="bg-[#2a2a2a] hover:bg-[#333333] border border-[#444444] text-white font-semibold text-base py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-between w-full sm:w-auto sm:min-w-[160px] text-center no-underline"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <span>I'M NOT 21</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"
                  fill="white"
                />
              </svg>
            </motion.a>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          className="flex flex-wrap justify-center items-center gap-4 md:gap-6 mb-6 text-white"
          variants={itemVariants}
        >
          <div className="flex items-center space-x-2">
            <CheckmarkIcon />
            <span className="text-sm">Instant Payouts</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckmarkIcon />
            <span className="text-sm">{formatCurrency(50, currency, true)} Paid Out</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckmarkIcon />
            <span className="text-sm flex items-center">
              4.7<StarIcon />
              <span className="ml-1">Trustpilot</span>
            </span>
          </div>
        </motion.div>

        {/* Start Earning in 4 Steps Section */}
        <motion.div
          className="rounded-xl p-6 border bg-gradient-to-br from-[#0a3d1a] via-[#0f4d24] to-[#0a3d1a]"
          style={{ borderColor: 'rgba(0, 214, 50, 0.3)' }}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl md:text-2xl font-bold text-white text-center mb-6">
            Start Earning in 4 Steps
          </h2>
          <div className="space-y-3">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="flex items-start space-x-3"
                variants={itemVariants}
              >
                <div className="flex-shrink-0 w-7 h-7 rounded-full bg-playful-green flex items-center justify-center">
                  <span className="text-white font-bold text-xs">
                    {step.number}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-base md:text-lg font-bold text-white mb-1">
                    {step.title}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default Rewards