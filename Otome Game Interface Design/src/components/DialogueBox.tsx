import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DialogueBoxProps {
  characterName: string;
  text: string;
  characterImage?: string;
  onNext?: () => void;
}

export function DialogueBox({ characterName, text, characterImage, onNext }: DialogueBoxProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative w-full"
    >
      {/* Character portrait */}
      {characterImage && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="absolute -top-32 left-8"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full blur-2xl opacity-50" />
            <ImageWithFallback
              src={characterImage}
              alt={characterName}
              className="relative w-24 h-24 rounded-full border-4 border-white/30 shadow-2xl object-cover"
            />
          </div>
        </motion.div>
      )}

      {/* Dialogue box */}
      <div className="bg-gradient-to-br from-white/95 to-white/90 backdrop-blur-xl rounded-3xl border border-white/50 shadow-2xl overflow-hidden">
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative p-6">
          {/* Character name tag */}
          <div className="inline-block mb-3 px-4 py-1.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full shadow-lg">
            <span className="text-white">{characterName}</span>
          </div>

          {/* Dialogue text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-gray-800 leading-relaxed"
          >
            {text}
          </motion.p>

          {/* Next indicator */}
          {onNext && (
            <motion.div
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute bottom-4 right-6 text-pink-500 cursor-pointer"
              onClick={onNext}
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
