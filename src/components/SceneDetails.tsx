import { motion } from 'framer-motion';

export const SceneDetails = ({ isActive }: { isActive: boolean }) => {
  const container = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 50, filter: 'blur(10px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, ease: [0.25, 1, 0.5, 1] } }
  };

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center px-6 md:px-24">
      <motion.div 
        variants={container}
        initial="hidden"
        animate={isActive ? "visible" : "hidden"}
        className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-8"
      >
        {/* Header */}
        <motion.div variants={cardVariant} className="col-span-1 md:col-span-12 text-center mb-8">
          <h2 className="font-display text-4xl md:text-6xl text-primary">The Details</h2>
          <div className="w-24 h-px bg-secondary mx-auto mt-6" />
        </motion.div>

        {/* Venue */}
        <motion.div variants={cardVariant} className="col-span-1 md:col-span-7 bg-white/40 backdrop-blur-xl border border-white/60 rounded-2xl p-10 shadow-lg relative overflow-hidden group">
          <h3 className="font-display text-3xl text-primary mb-2">The Venue</h3>
          <p className="font-label text-secondary tracking-widest mb-6 text-xs">VILLA CETINALE</p>
          <div className="w-full h-64 bg-muted rounded-xl overflow-hidden relative">
            <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=2069" alt="Venue" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000" />
          </div>
        </motion.div>

        {/* Date */}
        <motion.div variants={cardVariant} className="col-span-1 md:col-span-5 bg-white/40 backdrop-blur-xl border border-white/60 rounded-2xl p-10 shadow-lg flex flex-col justify-center items-center text-center">
          <p className="font-display text-4xl text-primary mb-2">September</p>
          <p className="font-display text-7xl text-secondary mb-4">14<span className="text-3xl">th</span></p>
          <p className="font-body text-xl text-on-surface-variant">Two Thousand Twenty-Four</p>
          <div className="w-full h-px bg-secondary/30 my-6" />
          <p className="font-label text-primary tracking-widest text-xs">Ceremony at 4:00 PM</p>
        </motion.div>
      </motion.div>
    </div>
  );
};
