import { motion } from 'framer-motion';

export const SceneCouple = ({ isActive }: { isActive: boolean }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3, delayChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30, filter: 'blur(10px)' },
    visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1] } }
  };

  return (
    <div className="w-full h-screen flex items-center justify-center px-6 md:px-24">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        {/* Typography Side */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isActive ? "visible" : "hidden"}
          className="md:col-span-5 flex flex-col space-y-8 relative z-10"
        >
          <motion.div variants={itemVariants} className="w-16 h-px bg-secondary/50" />
          <motion.h2 variants={itemVariants} className="font-display text-5xl md:text-7xl text-primary leading-tight">
            The <br/>Couple
          </motion.h2>
          <motion.h3 variants={itemVariants} className="font-decorative text-4xl text-secondary">
            Aurelia & Julian
          </motion.h3>
          
          <motion.p variants={itemVariants} className="font-body text-xl text-on-surface-variant font-light italic leading-relaxed border-l-2 border-secondary/20 pl-6">
            "A love story written in the stars, woven through time, and celebrated in the presence of those who matter most."
          </motion.p>
        </motion.div>

        {/* Image Side */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
          animate={isActive ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : { opacity: 0, scale: 0.95, filter: 'blur(20px)' }}
          transition={{ duration: 1.5, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
          className="md:col-span-7 h-[60vh] md:h-[80vh] relative group"
        >
          <div className="absolute inset-0 bg-white/20 backdrop-blur-md rounded-2xl transform translate-x-6 translate-y-6 z-0" />
          <div className="relative w-full h-full z-10 overflow-hidden rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.05)] border border-white/60">
            <motion.img 
              animate={isActive ? { scale: [1.1, 1] } : { scale: 1.1 }}
              transition={{ duration: 10, ease: "easeOut" }}
              src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1974" 
              alt="The Couple" 
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
