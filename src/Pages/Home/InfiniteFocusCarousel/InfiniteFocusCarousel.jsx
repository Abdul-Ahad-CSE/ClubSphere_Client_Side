import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { MapPin, Users, CreditCard, ArrowRight } from "lucide-react";
import { div, h1 } from "framer-motion/client";
import { Link } from "react-router";
//club
const InfiniteFocusCarousel = ({ clubsData = [] }) => {
  // We triple the data to ensure the infinite loop remains seamless
  const TRIPLE_CARDS = [...clubsData, ...clubsData, ...clubsData];

  const containerRef = useRef(null);
  const x = useMotionValue(0);
  const [centerX, setCenterX] = useState(0);

  // Constants for sizing
  const cardWidth = 340; // Increased slightly for better readability
  const gap = 32;
  const totalCardWidth = cardWidth + gap;
  const loopWidth = clubsData.length * totalCardWidth;

  useEffect(() => {
    if (containerRef.current) {
      setCenterX(containerRef.current.offsetWidth / 2);
    }
  }, []);

  useAnimationFrame((t, delta) => {
    if (clubsData.length === 0) return;
    const moveBy = -1.2; // Smooth professional speed
    let newX = x.get() + moveBy;

    if (newX <= -loopWidth) {
      newX += loopWidth;
    }
    x.set(newX);
  });

  return (

    <>
    <div>
       <h1 className="text-4xl lg:text-5xl font-bold leading-tight text-center">
        Current Active Clubs
      </h1>
    </div>
     <div className="min-h-[460px] w-full  relative overflow-hidden flex items-center justify-center py-10">
     
      <div className="relative z-10 w-full" ref={containerRef}>
        <motion.div className="flex gap-8 px-4" style={{ x }}>
          {TRIPLE_CARDS.map((club, index) => (
            <Card
              key={`${club._id}-${index}`}
              club={club}
              index={index}
              x={x}
              centerX={centerX}
              totalCardWidth={totalCardWidth}
              cardWidth={cardWidth}
            />
          ))}
        </motion.div>
      </div>
    </div>
    </>
    
   
  );
};

const Card = ({ club, index, x, centerX, totalCardWidth, cardWidth }) => {
  const cardCenterPos = index * totalCardWidth + totalCardWidth / 2;

  const distanceFromCenter = useTransform(x, (latestX) => {
    const currentPos = cardCenterPos + latestX;
    return Math.abs(centerX - currentPos);
  });

  const scale = useTransform(distanceFromCenter, [0, 400], [1.05, 0.9]);
  const opacity = useTransform(distanceFromCenter, [0, 500], [1, 0.5]);
  const blur = useTransform(
    distanceFromCenter,
    [0, 400],
    ["blur(0px)", "blur(0.5px)"],
  );

  return (
    <motion.div
      style={{
        scale,
        opacity,
        filter: blur,
        width: cardWidth,
        minWidth: cardWidth,
      }}
      className="bg-white rounded-3xl shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border border-slate-100 overflow-hidden flex flex-col"
    >
      {/* Visual Header / Banner Placeholder */}
      <div className="h-2 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

      <div className="p-8 flex flex-col h-full">
        {/* Category & Status */}
        <div className="flex justify-between items-center mb-6">
          <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[11px] font-bold uppercase tracking-wider">
            {club.category}
          </span>
          <div className="flex items-center gap-1.5 text-slate-400">
            <Users size={14} />
            <span className="text-xs font-semibold">
              {club.currentMembers || 0}
            </span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-grow">
          <h2 className="text-2xl font-bold text-slate-800 leading-tight mb-2 group-hover:text-indigo-600 transition-colors">
            {club.clubName}
          </h2>

          <div className="space-y-3 mt-6">
            <div className="flex items-center gap-3 text-slate-500">
              <div className="p-2 rounded-lg bg-slate-50">
                <MapPin size={16} className="text-slate-400" />
              </div>
              <span className="text-sm font-medium">{club.location}</span>
            </div>

            <div className="flex items-center gap-3 text-slate-500">
              <div className="p-2 rounded-lg bg-slate-50">
                <CreditCard size={16} className="text-slate-400" />
              </div>
              <span className="text-sm font-medium">
                {club.membershipFee > 0
                  ? `$${club.membershipFee}/mo`
                  : "Free Entry"}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="mt-8 pt-6 border-t border-slate-50 flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-tight">
              Current Standing
            </span>
            <span className="text-sm font-bold text-emerald-500 uppercase tracking-tighter">
             {club.CurrentStanding}
            </span>
          </div>

          <Link to={`/club-details/${club._id}`} className="group flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-indigo-600 transition-all active:scale-95">
            Details
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};
export default InfiniteFocusCarousel;
