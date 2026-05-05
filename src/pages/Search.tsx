import { useState, useEffect } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Listing } from '../types';
import ListingCard from '../components/ListingCard';
import { Search as SearchIcon, Filter, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Search() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [city, setCity] = useState('');

  const handleSearch = async () => {
    setLoading(true);
    try {
      let q = query(collection(db, 'listings'));
      if (city) {
        q = query(q, where('city', '==', city));
      }
      const snap = await getDocs(q);
      const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Listing[];
      
      // Client side text search filter
      const filtered = data.filter(l => 
        l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        l.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
      
      setResults(filtered);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch();
  }, [city]);

  return (
    <div className="space-y-10 py-6">
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Market Explorer</h1>
        
        <div className="flex flex-col md:flex-row gap-3">
          <div className="flex-1 relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search house, apartment, villa..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full bg-white border border-surface-200 rounded-md py-3 pl-11 pr-4 text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all shadow-sm text-sm"
            />
          </div>
          <div className="flex gap-3">
            <input 
              type="text" 
              placeholder="City" 
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-32 bg-white border border-surface-200 rounded-md py-3 px-4 text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all shadow-sm text-sm font-semibold"
            />
            <button 
              onClick={handleSearch}
              className="px-8 bg-primary text-white font-bold rounded-md hover:opacity-90 transition-all active:scale-95 text-sm"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400">Available Results</h2>
          <span className="bg-surface-100 text-slate-600 px-2 py-0.5 rounded-md text-[10px] font-bold border border-surface-200">{results.length} properties</span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white rounded-xl h-80 animate-pulse border border-surface-200" />
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map(listing => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-xl border border-dashed border-surface-200">
            <h3 className="text-sm font-bold text-slate-900 mb-1">No matching properties</h3>
            <p className="text-xs text-slate-500 font-medium">Try adjusting your filters or location</p>
          </div>
        )}
      </div>
    </div>
  );
}
