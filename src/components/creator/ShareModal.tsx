import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, ExternalLink, Share2, Sparkles, MessageCircle, Heart, Download, QrCode, Smartphone } from 'lucide-react';
import QRCode from 'qrcode';
import confetti from 'canvas-confetti';
import { audioService } from '../../services/audioService';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  birthdayId: string;
  recipientName: string;
  shareUrl: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  birthdayId,
  recipientName,
  shareUrl,
}) => {
  const [copied, setCopied] = useState(false);
  const [qrLoaded, setQrLoaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Generate QR Code whenever modal opens or shareUrl changes
  useEffect(() => {
    if (!isOpen || !shareUrl) return;

    setQrLoaded(false);
    const timer = setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      QRCode.toCanvas(
        canvas,
        shareUrl,
        {
          width: 250,
          margin: 2,
          errorCorrectionLevel: 'H',
          color: {
            dark: '#E91E63', // Rose Pink modules
            light: '#FFFFFF', // Clean White background
          },
        },
        (error) => {
          if (error) {
            console.error('QR code generation failed', error);
          } else {
            setQrLoaded(true);
          }
        }
      );
    }, 150);

    return () => clearTimeout(timer);
  }, [isOpen, shareUrl]);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    audioService.playSparkleChime();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF69B4', '#E91E63', '#CE93D8', '#FFD700'],
    });
    setTimeout(() => setCopied(false), 3000);
  };

  const handleOpenPreview = () => {
    window.open(shareUrl, '_blank');
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `🎂 Happy Birthday, ${recipientName || 'Lovely'}! ❤️\n\nI made something special for you! ✨\n\nOpen your birthday surprise here:\n${shareUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `A Special Birthday Surprise ❤️`,
          text: `I made a special birthday surprise for you. 🎂✨`,
          url: shareUrl,
        });
      } catch (err) {
        console.warn('Share cancelled or not supported', err);
      }
    } else {
      handleCopy();
    }
  };

  const handleDownloadQR = () => {
    audioService.playSparkleChime();

    // Create high-res download card canvas
    const downloadCanvas = document.createElement('canvas');
    const width = 800;
    const height = 960;
    downloadCanvas.width = width;
    downloadCanvas.height = height;
    const ctx = downloadCanvas.getContext('2d');
    if (!ctx) return;

    // 1. Background gradient (Soft Pink to Rose White)
    const grad = ctx.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#FFF0F5');
    grad.addColorStop(0.5, '#FCE4EC');
    grad.addColorStop(1, '#FFD1DC');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Decorative pink card outline
    ctx.strokeStyle = 'rgba(233, 30, 99, 0.3)';
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 30, width - 60, height - 60);

    // 2. Header Text
    ctx.fillStyle = '#C2185B';
    ctx.font = 'bold 38px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Happy Birthday, ${recipientName || 'Special One'}! ❤️`, width / 2, 100);

    ctx.fillStyle = '#E91E63';
    ctx.font = '24px "Dancing Script", cursive, sans-serif';
    ctx.fillText('A magical digital birthday surprise awaits you ✨', width / 2, 140);

    // 3. Render High-Res QR code in center
    const tempQrCanvas = document.createElement('canvas');
    QRCode.toCanvas(
      tempQrCanvas,
      shareUrl,
      {
        width: 480,
        margin: 2,
        errorCorrectionLevel: 'H',
        color: {
          dark: '#E91E63',
          light: '#FFFFFF',
        },
      },
      () => {
        // Draw white container with soft shadow
        const qrX = (width - 500) / 2;
        const qrY = 180;
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = 'rgba(233, 30, 99, 0.2)';
        ctx.shadowBlur = 20;
        ctx.fillRect(qrX, qrY, 500, 500);
        ctx.shadowBlur = 0;

        ctx.drawImage(tempQrCanvas, qrX + 10, qrY + 10, 480, 480);

        // 4. Instructions below QR
        ctx.fillStyle = '#4A154B';
        ctx.font = 'bold 24px "Poppins", sans-serif';
        ctx.fillText('Scan with your phone camera 📱', width / 2, 730);

        ctx.fillStyle = '#6B21A8';
        ctx.font = '20px "Poppins", sans-serif';
        ctx.fillText('Your birthday surprise will open instantly! 💖', width / 2, 770);

        // 5. URL Footer
        ctx.fillStyle = '#888888';
        ctx.font = '16px monospace';
        ctx.fillText(shareUrl, width / 2, 850);

        // 6. Trigger PNG download
        const cleanName = (recipientName || 'friend')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-');
        const filename = `birthday-surprise-${cleanName}.png`;

        const link = document.createElement('a');
        link.download = filename;
        link.href = downloadCanvas.toDataURL('image/png');
        link.click();
      }
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 280 }}
          className="relative max-w-lg w-full glass-panel rounded-3xl p-6 sm:p-8 text-center shadow-2xl border border-pink-200 my-8 overflow-hidden"
        >
          {/* Ambient Background Glowing Orb & Floating Mini Hearts */}
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-pink-300/30 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-rose-300/30 rounded-full blur-2xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-pink-100 hover:bg-pink-200 text-birthday-darkrose transition-colors z-20"
            aria-label="Close Share Modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Celebration Header Badge */}
          <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-birthday-rose to-birthday-primary mx-auto flex items-center justify-center text-white shadow-pink-glow mb-3">
            <Sparkles className="w-7 h-7 animate-spin-slow" />
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900 mb-1">
            Your Birthday Surprise Is Ready! <span className="font-handwriting text-3xl text-birthday-rose">🎉❤️</span>
          </h3>

          <p className="text-gray-600 text-xs sm:text-sm max-w-sm mx-auto mb-5 font-sans">
            Share this special moment with <strong className="text-birthday-darkrose">{recipientName || 'the birthday person'}</strong>.
          </p>

          {/* URL Card with Copy Button */}
          <div className="flex items-center gap-2 p-2 rounded-2xl bg-white border border-pink-200 shadow-inner mb-6">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 bg-transparent px-3 py-1.5 text-xs sm:text-sm text-gray-700 font-mono outline-none truncate"
            />
            <button
              onClick={handleCopy}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-birthday-rose to-birthday-primary text-white text-xs font-bold shadow-sm hover:shadow-pink-glow transition-all flex items-center gap-1.5 flex-shrink-0"
            >
              {copied ? <Check className="w-4 h-4 text-white" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied! ✓' : 'Copy Link 🔗'}</span>
            </button>
          </div>

          {/* Heart-Themed QR Code Container Card */}
          <div className="relative p-6 rounded-3xl bg-gradient-to-b from-white via-pink-50/80 to-rose-50/90 border border-pink-200 shadow-glass mb-6 overflow-hidden">
            {/* Background Decorative Hearts */}
            <div className="absolute top-2 left-3 text-pink-200/60 text-2xl pointer-events-none animate-float-slow">
              💕
            </div>
            <div className="absolute top-3 right-3 text-pink-200/60 text-2xl pointer-events-none animate-float-medium">
              ✨
            </div>
            <div className="absolute bottom-2 left-4 text-pink-200/60 text-xl pointer-events-none animate-float-fast">
              🌸
            </div>
            <div className="absolute bottom-2 right-4 text-pink-200/60 text-xl pointer-events-none animate-float-medium">
              💖
            </div>

            <div className="text-xs font-bold uppercase tracking-widest text-birthday-darkrose flex items-center justify-center gap-1.5 mb-3">
              <QrCode className="w-4 h-4 text-birthday-rose" />
              <span>Scan to Celebrate</span>
            </div>

            {/* QR Code Canvas Wrapper */}
            <div className="relative inline-block p-3.5 bg-white rounded-2xl shadow-md border-2 border-pink-200/90 group">
              <canvas
                ref={canvasRef}
                className="max-w-full w-[210px] h-[210px] sm:w-[240px] sm:h-[240px] rounded-xl object-contain mx-auto transition-transform duration-300 group-hover:scale-105"
              />

              {/* Central Romantic Heart Badge (Cleanly layered in center with high QR error correction) */}
              {qrLoaded && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-8 h-8 rounded-full bg-white shadow-md border border-pink-200 flex items-center justify-center">
                    <Heart className="w-4 h-4 fill-birthday-rose text-birthday-rose animate-pulse" />
                  </div>
                </div>
              )}
            </div>

            {/* Scanning Instructions */}
            <div className="mt-4 flex flex-col items-center gap-1">
              <p className="text-xs sm:text-sm font-semibold text-gray-800 flex items-center justify-center gap-1.5">
                <Smartphone className="w-4 h-4 text-birthday-rose" />
                Scan this code with your phone camera 📱
              </p>
              <p className="text-[11px] sm:text-xs text-birthday-darkrose font-medium">
                Your birthday surprise will open instantly. ❤️
              </p>
            </div>
          </div>

          {/* Action Buttons Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            {/* Download QR Code */}
            <button
              onClick={handleDownloadQR}
              className="w-full py-2.5 px-4 rounded-2xl bg-white hover:bg-pink-50 text-birthday-darkrose border border-pink-300 font-semibold text-xs sm:text-sm shadow-sm hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 text-birthday-rose" /> Download QR Code 📥
            </button>

            {/* WhatsApp Share */}
            <button
              onClick={handleWhatsAppShare}
              className="w-full py-2.5 px-4 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-xs sm:text-sm shadow-md hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white" /> Share on WhatsApp 💬
            </button>
          </div>

          {/* Secondary Actions */}
          <div className="grid grid-cols-2 gap-3">
            {/* Open Preview */}
            <button
              onClick={handleOpenPreview}
              className="py-2.5 px-4 rounded-2xl bg-pink-100/80 hover:bg-pink-200 text-birthday-darkrose font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Open Preview 👀
            </button>

            {/* Native Web Share */}
            <button
              onClick={handleNativeShare}
              className="py-2.5 px-4 rounded-2xl bg-pink-100/80 hover:bg-pink-200 text-birthday-darkrose font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5" /> Share 📤
            </button>
          </div>

          {/* Footer Note */}
          <div className="mt-5 pt-3 border-t border-pink-100 flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
            <Heart className="w-3 h-3 text-birthday-rose fill-birthday-rose" />
            <span>Unique Birthday ID: <code>{birthdayId}</code></span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
