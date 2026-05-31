import { motion } from "motion/react";

interface WatchCardProps {
  imageUrl: string;
  name: string;
  collection: string;
  description: string;
  index: number;
}

export function WatchCard({ imageUrl, name, collection, description, index }: WatchCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden bg-card mb-6 aspect-[3/4]">
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="px-2">
        <h4 className="text-[11px] tracking-[0.15em] mb-2 opacity-60">{collection}</h4>
        <h3 className="mb-3">{name}</h3>
        <p className="text-[13px] leading-relaxed opacity-70 font-light">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
