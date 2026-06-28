'use client';

import React, { useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { scaleIn } from '../../lib/animations';

interface ReelCardProps {
  videoSrc: string;
  caption: string;
}

export default function ReelCard({ videoSrc, caption }: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const shouldReduce = useReducedMotion();

  const toggleSound = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setMuted(nextMuted);
    }
  };

  const handleCardClick = () => {
    toggleSound();
  };

  // Truncate caption to 80 characters
  const truncatedCaption = caption.length > 80 
    ? caption.substring(0, 80) + '...' 
    : caption;

  // Reduced motion support
  const hoverAnimation = shouldReduce 
    ? {} 
    : { y: -6, scale: 1.01 };

  return (
    <motion.div 
      onClick={handleCardClick}
      variants={scaleIn}
      whileHover="hover"
      animate={hoverAnimation}
      className="relative aspect-[9/16] rounded-2xl overflow-hidden group cursor-pointer border border-[#2C1A11]/5 shadow-md bg-zinc-950 select-none will-change-transform"
    >
      <video
        ref={videoRef}
        src={videoSrc}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* PROBLEM 7: Golden Shimmer Overlay */}
      {!shouldReduce && (
        <motion.div
          className="absolute inset-0 pointer-events-none z-10"
          initial={{ x: "-100%" }}
          variants={{
            hover: { x: "100%" }
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          style={{
            background: "linear-gradient(90deg, transparent, rgba(212,175,55,0.15), transparent)",
            willChange: "transform"
          }}
        />
      )}

      {/* Dark gradient overlay at the bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

      {/* Caption text */}
      <div className="absolute bottom-6 left-6 right-16 pointer-events-none text-left z-20">
        <p className="text-xs font-serif italic text-white/95 leading-relaxed">
          {truncatedCaption}
        </p>
      </div>

      {/* Sound Toggle Button */}
      <button
        onClick={toggleSound}
        className="absolute bottom-6 right-6 z-20 w-10 h-10 rounded-full flex items-center justify-center text-white glass select-none"
        aria-label={muted ? "Unmute video" : "Mute video"}
      >
        {muted ? (
          <VolumeX size={16} className="text-white" />
        ) : (
          <Volume2 size={16} className="text-white" />
        )}
      </button>
    </motion.div>
  );
}
