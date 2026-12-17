import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo.jsx';
export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.7 }}>
          <motion.div initial={{ opacity: 0, scale: 0.85, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.8 }}><Logo className="loader-logo" /></motion.div>
          <div className="loader-bar"><span /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
