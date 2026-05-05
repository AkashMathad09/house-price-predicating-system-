import { useEffect, useState } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { Listing } from '../types';
import ListingCard from '../components/ListingCard';
import { Search, SlidersHorizontal, Sparkles, Home } from 'lucide-react';
import { motion } from 'motion/react';

export default function Explore() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'listings'), orderBy('createdAt', 'desc'), limit(20));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Listing[];
      setListings(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  return (
    <div className="space-y-12">
      <section className="relative py-16 px-6 md:px-12 bg-white rounded-xl border border-surface-200 overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-2.5 py-1 bg-sky-50 text-sky-700 border border-sky-200 rounded-md text-[10px] font-bold uppercase tracking-widest mb-6"
          >
            <Sparkles size={12} />
            AI-Powered Predictions
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6"
          >
            Find your perfect home with <span className="text-primary italic">PropAI</span> insights.
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col md:flex-row gap-3"
          >
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search location, neighborhood..." 
                className="w-full bg-surface-50 border border-surface-200 rounded-md py-3.5 pl-11 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white transition-all text-sm"
              />
            </div>
            <button className="bg-primary text-white font-bold px-8 py-3.5 rounded-md transition-all active:scale-95 flex items-center justify-center gap-2 text-sm">
              <Search size={18} />
              Find Home
            </button>
          </motion.div>
        </div>
        
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 border-l border-surface-200 flex items-center justify-center opacity-40">
           <div className="w-48 h-48 border-4 border-slate-200 rounded-full animate-pulse" />
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Featured Properties</h2>
            <p className="text-sm text-slate-500 font-medium">Curated houses with verified AI pricing</p>
          </div>
          <button className="p-2.5 bg-white border border-surface-200 rounded-md text-slate-600 hover:text-primary transition-colors shadow-sm">
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-xl h-80 animate-pulse border border-surface-200" />
            ))}
          </div>
        ) : listings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-surface-200">
            <div className="w-12 h-12 bg-surface-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <Home size={24} />
            </div>
            <h3 className="text-sm font-bold text-slate-900 mb-1">No listings yet</h3>
            <p className="text-xs text-slate-500 font-medium mb-6">Be the first one to add a property!</p>
          </div>
        )}
      </section>
    </div>
  );
}
