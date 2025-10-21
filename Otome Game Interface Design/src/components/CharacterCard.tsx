import { motion } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CharacterCardProps {
  name: string;
  title: string;
  affection: number;
  imageUrl: string;
  onClick?: () => void;
}

export function CharacterCard({ name, title, affection, imageUrl, onClick }: CharacterCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -8 }}
      whileTap={{ scale: 0.95 }}
      className="relative cursor-pointer group"
      onClick={onClick}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-purple-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-300" />
      
      {/* Card */}
      <div className="relative bg-gradient-to-br from-white/20 to-white/10 backdrop-blur-lg rounded-2xl overflow-hidden border border-white/30 shadow-2xl">
        {/* Character Image */}
        <div className="relative h-64 overflow-hidden">
          <ImageWithFallback
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Sparkle effect */}
          <motion.div
            animate={{
              opacity: [0, 1, 0],
              scale: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse",
            }}
            className="absolute top-4 right-4"
          >
            <Sparkles className="w-6 h-6 text-pink-300" fill="currentColor" />
          </motion.div>
        </div>

        {/* Card Info */}
        <div className="p-4 bg-gradient-to-br from-purple-900/80 to-pink-900/80 backdrop-blur-sm">
          <h3 className="text-white mb-1">{name}</h3>
          <p className="text-pink-200 text-sm mb-3">{title}</p>
          
          {/* Affection meter */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-white/80 flex items-center gap-1">
                <Heart className="w-3 h-3 fill-pink-400 text-pink-400" />
                Affection
              </span>
              <span className="text-pink-300">{affection}%</span>
            </div>
            <div className="h-2 bg-black/30 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${affection}%` }}
                transition={{ duration: 1, delay: 0.2 }}
                className="h-full bg-gradient-to-r from-pink-400 to-purple-400 rounded-full shadow-lg shadow-pink-500/50"
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
