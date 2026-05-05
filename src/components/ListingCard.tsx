import { Listing } from '../types';
import { MapPin, Bed, Bath, Maximize, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl overflow-hidden border border-surface-200 hover:shadow-lg transition-all group"
    >
      <Link to={`/listing/${listing.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-100">
          <img 
            src={listing.images?.[0] || `https://picsum.photos/seed/${listing.id}/800/600`} 
            alt={listing.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-sm text-slate-900 text-sm font-bold border border-surface-200 shadow-sm">
            ${listing.price.toLocaleString()}
          </div>
          {listing.predictionData && (
            <div className="absolute top-3 left-3 bg-sky-50 text-sky-700 border border-sky-200 px-2 py-1 rounded-sm flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
              <Sparkles size={10} />
              AI Verified
            </div>
          )}
        </div>
        
        <div className="p-4">
          <h3 className="font-bold text-sm mb-1 truncate text-slate-900 group-hover:text-primary transition-colors">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1 text-slate-500 text-xs mb-3">
            <MapPin size={12} />
            <span className="truncate">{listing.address}, {listing.city}</span>
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t border-surface-100">
            <div className="flex items-center gap-3 text-slate-500 text-[11px] font-semibold">
              <div className="flex items-center gap-1">
                <Bed size={14} className="text-slate-400" />
                <span>{listing.bedrooms} BR</span>
              </div>
              <div className="flex items-center gap-1">
                <Bath size={14} className="text-slate-400" />
                <span>{listing.bathrooms} BA</span>
              </div>
              <div className="flex items-center gap-1">
                <Maximize size={14} className="text-slate-400" />
                <span>{listing.carpetArea} sqft</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
