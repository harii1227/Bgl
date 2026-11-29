import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden bg-navy-950 px-6 pt-24 text-center text-white">
      <div className="bg-grid absolute inset-0" />
      <div className="relative">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} className="mx-auto w-fit text-gold-400">
          <Compass size={72} strokeWidth={1.2} />
        </motion.div>
        <h1 className="mt-6 font-display text-8xl font-extrabold text-gold-gradient">404</h1>
        <p className="mt-4 text-2xl font-bold">This shipment went off route.</p>
        <p className="mt-2 text-white/60">The page you’re looking for doesn’t exist or has moved.</p>
        <Link to="/" className="btn-gold mt-10">
          Back to Home
        </Link>
      </div>
    </section>
  )
}
