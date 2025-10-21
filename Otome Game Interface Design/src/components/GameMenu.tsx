import { motion } from 'motion/react';
import { BookOpen, Save, Settings, LogOut, Volume2 } from 'lucide-react';

interface MenuItemProps {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

function MenuItem({ icon, label, onClick }: MenuItemProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, x: 8 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="flex items-center gap-3 w-full px-4 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl border border-white/20 transition-colors group"
    >
      <div className="text-pink-300 group-hover:text-pink-200 transition-colors">
        {icon}
      </div>
      <span className="text-white">{label}</span>
    </motion.button>
  );
}

export function GameMenu() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-3"
    >
      <div className="mb-6">
        <h2 className="text-white bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">Menu</h2>
      </div>
      
      <MenuItem icon={<BookOpen className="w-5 h-5" />} label="Story" />
      <MenuItem icon={<Save className="w-5 h-5" />} label="Save" />
      <MenuItem icon={<Volume2 className="w-5 h-5" />} label="Audio" />
      <MenuItem icon={<Settings className="w-5 h-5" />} label="Settings" />
      <MenuItem icon={<LogOut className="w-5 h-5" />} label="Exit" />
    </motion.div>
  );
}
