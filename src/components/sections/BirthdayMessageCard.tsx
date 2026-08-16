import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Edit3, Check, Mail, Quote } from 'lucide-react';
import { audioService } from '../../services/audioService';

interface BirthdayMessageCardProps {
  personName: string;
  message: string;
  onUpdateMessage?: (msg: string) => void;
  readOnly?: boolean;
}

export const BirthdayMessageCard: React.FC<BirthdayMessageCardProps> = ({
  personName,
  message,
  onUpdateMessage,
  readOnly = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(message);
  const [displayedText, setDisplayedText] = useState('');
  const [isTypingDone, setIsTypingDone] = useState(false);

  // Typewriter effect on load or message change
  useEffect(() => {
    setEditedText(message);
    setDisplayedText('');
    setIsTypingDone(false);

    let idx = 0;
    const interval = setInterval(() => {
      if (idx < message.length) {
        setDisplayedText(message.slice(0, idx + 1));
        idx++;
      } else {
        setIsTypingDone(true);
        clearInterval(interval);
      }
    }, 22);

    return () => clearInterval(interval);
  }, [message]);

  const handleSave = () => {
    if (onUpdateMessage) {
      onUpdateMessage(editedText);
    }
    setIsEditing(false);
    audioService.playSparkleChime();
  };

  return (
    <section id="message" className="relative py-20 px-4 sm:px-6 max-w-4xl mx-auto z-10">
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-birthday-darkrose text-xs sm:text-sm font-semibold mb-3 border border-pink-200"
        >
          <Mail className="w-4 h-4 text-birthday-rose" />
          <span>Heartfelt Words</span>
        </motion.div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-2">
          A Special Message For You <span className="font-handwriting text-4xl sm:text-5xl text-birthday-rose">💌</span>
        </h2>
      </div>

      {/* Glassmorphism Message Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative glass-panel rounded-3xl p-8 sm:p-12 shadow-glass border border-pink-200/90 overflow-hidden"
      >
        {/* Glowing floating decorative ambient elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-pink-300/30 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-rose-300/30 rounded-full blur-2xl pointer-events-none" />

        {/* Decorative Quote Mark */}
        <Quote className="w-12 h-12 text-pink-200/70 absolute top-6 left-6 -z-0" />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-pink-100">
            <h3 className="font-handwriting text-3xl sm:text-4xl text-birthday-darkrose font-bold">
              Dearest {personName || 'Sweetheart'},
            </h3>

            {!readOnly && (
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="p-2 rounded-xl bg-pink-50 hover:bg-pink-100 text-birthday-rose text-xs font-semibold flex items-center gap-1.5 transition-colors border border-pink-200"
                title="Edit this message"
              >
                <Edit3 className="w-4 h-4" />
                <span className="hidden sm:inline">{isEditing ? 'Cancel' : 'Edit'}</span>
              </button>
            )}
          </div>

          {isEditing ? (
            <div className="space-y-4">
              <textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                rows={5}
                className="w-full p-4 rounded-2xl bg-white/90 border border-pink-300 focus:border-birthday-rose focus:ring-2 focus:ring-pink-200 outline-none text-gray-800 text-base sm:text-lg font-sans leading-relaxed resize-none shadow-inner"
              />
              <div className="flex justify-end gap-2">
                <button
                  onClick={handleSave}
                  className="px-5 py-2 rounded-full bg-gradient-to-r from-birthday-rose to-birthday-primary text-white text-sm font-semibold shadow-md hover:shadow-pink-glow transition-all flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" /> Save Message
                </button>
              </div>
            </div>
          ) : (
            <div className="font-sans text-gray-800 text-lg sm:text-xl leading-relaxed sm:leading-loose min-h-[120px]">
              <p className="whitespace-pre-line">
                {displayedText}
                {!isTypingDone && (
                  <span className="inline-block w-2 h-5 bg-birthday-rose ml-1 animate-pulse" />
                )}
              </p>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-pink-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <Sparkles className="w-4 h-4 text-birthday-rose animate-spin-slow" />
              <span>Written with genuine love and care</span>
            </div>

            <div className="text-right">
              <p className="font-handwriting text-2xl text-birthday-rose font-bold">
                Forever with Love ❤️
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
