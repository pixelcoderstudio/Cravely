import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useSEO } from '../hooks/useSEO';

export default function NotFound() {
  useSEO({ title: 'Page not found', description: 'The page you are looking for could not be found.' });

  return (
    <div className="container-x flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <motion.p
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        className="font-display text-[6rem] leading-none font-black text-cravely sm:text-[9rem]"
      >
        404
      </motion.p>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-charcoal sm:text-4xl">
        This page went out for delivery
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/65">
        We could not find the page you were looking for. The menu, however, is exactly where you left it.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button to="/" variant="primary" size="lg">
          Back to home <ArrowRight className="h-4 w-4" />
        </Button>
        <Button to="/menu" variant="outline" size="lg">
          Explore the menu
        </Button>
      </div>
    </div>
  );
}
