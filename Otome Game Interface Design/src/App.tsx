import { useState } from 'react';
import { motion } from 'motion/react';
import { CharacterCard } from './components/CharacterCard';
import { DialogueBox } from './components/DialogueBox';
import { GameMenu } from './components/GameMenu';
import { Heart, Sparkles, Star } from 'lucide-react';

export default function App() {
  const [selectedCharacter, setSelectedCharacter] = useState<number | null>(null);
  const [showMenu, setShowMenu] = useState(false);

  const characters = [
    {
      id: 1,
      name: "Alexander",
      title: "The Royal Knight",
      affection: 75,
      imageUrl: "https://images.unsplash.com/photo-1697059172415-f1e08f9151bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMGNoYXJhY3RlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc2MTAxODE4OHww&ixlib=rb-4.1.0&q=80&w=1080",
      dialogue: "I've been waiting for you... The evening breeze carries your sweet scent."
    },
    {
      id: 2,
      name: "Vincent",
      title: "The Mysterious Scholar",
      affection: 60,
      imageUrl: "https://images.unsplash.com/photo-1691485757379-5c396fb2e05d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZmFudGFzeSUyMGNoYXJhY3RlcnxlbnwxfHx8fDE3NjEwMzA0MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      dialogue: "Interesting... You're not like the others. Perhaps we should get to know each other better."
    },
    {
      id: 3,
      name: "Lucian",
      title: "The Charming Prince",
      affection: 85,
      imageUrl: "https://images.unsplash.com/photo-1687926981143-e6bb3bbd1667?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb21hbnRpYyUyMGZsb3dlcnMlMjBiYWNrZ3JvdW5kfGVufDF8fHx8MTc2MTAzMDQzMnww&ixlib=rb-4.1.0&q=80&w=1080",
      dialogue: "My dear, your presence lights up this entire palace. Dance with me under the moonlight?"
    }
  ];

  const selectedChar = selectedCharacter !== null ? characters[selectedCharacter] : null;

  // Floating particles
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: i * 0.3,
    duration: 3 + Math.random() * 2,
    x: Math.random() * 100,
    y: Math.random() * 100
  }));

  return (
    <div className="size-full relative overflow-hidden bg-gradient-to-br from-purple-900 via-pink-800 to-purple-950">
      {/* Animated background gradient overlay */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: "reverse",
        }}
        className="absolute inset-0 bg-gradient-to-tr from-pink-500/30 via-purple-500/30 to-pink-500/30 pointer-events-none"
      />

      {/* Floating particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            y: [0, -100, -200],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            repeatType: "loop",
          }}
          style={{
            position: 'absolute',
            left: `${particle.x}%`,
            top: `${particle.y}%`,
          }}
        >
          {particle.id % 3 === 0 ? (
            <Heart className="w-4 h-4 text-pink-300" fill="currentColor" />
          ) : particle.id % 3 === 1 ? (
            <Sparkles className="w-4 h-4 text-purple-300" fill="currentColor" />
          ) : (
            <Star className="w-4 h-4 text-pink-200" fill="currentColor" />
          )}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative size-full flex flex-col items-center justify-center p-8 overflow-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <motion.h1
            className="text-white mb-2 bg-gradient-to-r from-pink-300 via-purple-300 to-pink-300 bg-clip-text text-transparent"
            animate={{
              backgroundPosition: ['0%', '100%', '0%'],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "reverse",
            }}
          >
            ✨ Hearts & Roses ✨
          </motion.h1>
          <p className="text-pink-200">Choose your destiny in this romantic adventure</p>
        </motion.div>

        {/* Character selection */}
        {!selectedChar ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full"
          >
            {characters.map((character, index) => (
              <CharacterCard
                key={character.id}
                name={character.name}
                title={character.title}
                affection={character.affection}
                imageUrl={character.imageUrl}
                onClick={() => setSelectedCharacter(index)}
              />
            ))}
          </motion.div>
        ) : (
          <div className="w-full max-w-4xl space-y-8">
            {/* Back button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCharacter(null)}
              className="px-6 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-lg rounded-full border border-white/30 text-white transition-colors"
            >
              ← Back to Characters
            </motion.button>

            {/* Dialogue section */}
            <DialogueBox
              characterName={selectedChar.name}
              text={selectedChar.dialogue}
              characterImage={selectedChar.imageUrl}
            />
          </div>
        )}

        {/* Menu toggle button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowMenu(!showMenu)}
          className="fixed top-8 right-8 w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full shadow-2xl flex items-center justify-center text-white border-2 border-white/30"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </motion.button>

        {/* Sliding menu */}
        {showMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowMenu(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />
            <motion.div
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              className="fixed top-0 right-0 h-full w-80 bg-gradient-to-br from-purple-900/95 to-pink-900/95 backdrop-blur-xl border-l border-white/20 p-8 shadow-2xl z-50"
            >
              <GameMenu />
            </motion.div>
          </>
        )}
      </div>

      {/* Bottom shine effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/10 to-transparent pointer-events-none" />
    </div>
  );
}
