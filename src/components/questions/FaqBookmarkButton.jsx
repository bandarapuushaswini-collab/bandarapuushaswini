/**
 * FaqBookmarkButton.jsx
 * ----------------------
 * Reusable star (☆/⭐) toggle button for bookmarking a single FAQ item.
 *
 * Props:
 *   - bookmarkKey   : string  — unique identifier for this FAQ item
 *   - isBookmarked  : boolean — current bookmark state
 *   - onToggle      : (key: string) => void — called when the user clicks
 *   - className     : string  — optional extra classes for the outer button
 */

import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

export default function FaqBookmarkButton({
  bookmarkKey,
  isBookmarked,
  onToggle,
  className = '',
}) {
  const handleClick = (e) => {
    // Prevent the accordion from toggling when the star is clicked
    e.stopPropagation();
    onToggle(bookmarkKey);
  };

  return (
    <button
      type="button"
      aria-label={isBookmarked ? 'Remove from favourites' : 'Add to favourites'}
      title={isBookmarked ? 'Remove bookmark' : 'Bookmark this FAQ'}
      onClick={handleClick}
      /* Subtle hover ring + scale animation */
      className={`
        group relative flex items-center justify-center w-8 h-8 rounded-lg
        transition-all duration-200 shrink-0
        hover:bg-amber-50 dark:hover:bg-amber-900/20
        focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400
        ${className}
      `}
    >
      {/* Animated star icon */}
      <AnimatePresence initial={false} mode="wait">
        <motion.span
          key={isBookmarked ? 'filled' : 'empty'}
          initial={{ scale: 0.6, rotate: -30, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          exit={{ scale: 0.6, rotate: 30, opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="inline-flex"
        >
          <Star
            className={`w-4 h-4 transition-colors duration-200 ${
              isBookmarked
                ? /* filled / active state */
                  'text-amber-400 fill-amber-400 drop-shadow-[0_0_4px_rgba(251,191,36,0.6)]'
                : /* empty / inactive state */
                  'text-slate-400 dark:text-slate-500 group-hover:text-amber-400'
            }`}
          />
        </motion.span>
      </AnimatePresence>

      {/* Ripple burst when bookmarking */}
      {isBookmarked && (
        <motion.span
          key="ripple"
          initial={{ scale: 0.4, opacity: 0.6 }}
          animate={{ scale: 2.4, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="absolute inset-0 rounded-full bg-amber-400/20 pointer-events-none"
        />
      )}
    </button>
  );
}
