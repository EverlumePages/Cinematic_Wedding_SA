import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
};

export const SceneHero = ({ isActive }: { isActive: boolean }) => {
  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Cinematic Image */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: isActive ? 1 : 1.1, opacity: isActive ? 0.4 : 0 }}
        transition={{ duration: 2.5, ease: [0.25, 1, 0.5, 1] }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070" 
          alt="Cinematic Veil" 
          className="w-full h-full object-cover mix-blend-multiply"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background/90" />
      </motion.div>

      {/* Content Container */}
      <motion.div 
        initial="hidden"
        animate={isActive ? "visible" : "hidden"}
        transition={{ staggerChildren: 0.4, delayChildren: 0.5 }}
        className="relative z-10 flex flex-col items-center justify-center w-full px-6 text-center"
      >
        <motion.div variants={fadeUp} transition={{ duration: 1.5, ease: "easeOut" }} className="backdrop-blur-xl p-12 md:p-20 rounded-3xl border border-white/20 shadow-[0_0_60px_rgba(255,255,255,0.3)] bg-white/10">
          <h1 className="font-display text-5xl md:text-8xl text-primary tracking-tight mb-8 drop-shadow-lg">
            Aurelia 
            <span className="font-decorative text-secondary-dim text-6xl md:text-9xl mx-4 align-middle">&</span> 
            Julian
          </h1>
          
          <div className="flex items-center gap-4 w-full max-w-md mx-auto mb-8">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />
            <motion.span 
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-secondary tracking-widest font-label text-xs uppercase"
            >
              Beginning our forever
            </motion.span>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-secondary/50 to-transparent" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};
