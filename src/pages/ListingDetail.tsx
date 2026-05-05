import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, onSnapshot, collection, query, where, limit, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Listing } from '../types';
import ListingCard from '../components/ListingCard';
import { MapPin, Bed, Bath, Maximize, Calendar, TrendingUp, Sparkles, AlertCircle, Share2, Heart, ArrowLeft, Bus, Store, TreePine, Landmark } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion } from 'motion/react';

export default function ListingDetail() {
  const { id } = useParams();
  const [listing, setListing] = useState<Listing | null>(null);
  const [similar, setSimilar] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const unsubscribe = onSnapshot(doc(db, 'listings', id), (docSnap) => {
      if (docSnap.exists()) {
        const data = { id: docSnap.id, ...docSnap.data() } as Listing;
        setListing(data);
        
        // Fetch similar listings
        const simQuery = query(
          collection(db, 'listings'), 
          where('city', '==', data.city), 
          limit(4)
        );
        getDocs(simQuery).then(snap => {
          setSimilar(snap.docs.map(d => ({ id: d.id, ...d.data() } as Listing)).filter(l => l.id !== id));
        });
      }
      setLoading(false);
    });
    return unsubscribe;
  }, [id]);

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!listing) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold mb-4">Property not found</h2>
      <Link to="/" className="text-primary font-semibold flex items-center justify-center gap-2">
        <ArrowLeft size={16} /> Back to Explore
      </Link>
    </div>
  );

  return (
    <div className="pb-12 space-y-12">
      <div className="relative rounded-xl overflow-hidden aspect-[21/9] shadow-sm border border-surface-200">
        <img 
          src={listing.images?.[0] || `https://picsum.photos/seed/${listing.id}/1600/900`} 
          alt={listing.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-6 left-6 flex gap-3">
          <Link to="/" className="p-3 bg-white/95 rounded-md text-slate-900 shadow-sm border border-surface-200 hover:bg-white transition-all active:scale-95">
            <ArrowLeft size={18} />
          </Link>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="px-2 py-0.5 bg-sky-50 text-sky-700 border border-sky-100 rounded-md text-[10px] font-bold uppercase tracking-widest">New Property</span>
              <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[10px] font-bold uppercase tracking-widest">{listing.builtYear} Built</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{listing.title}</h1>
            <div className="flex items-center gap-2 text-slate-500 mb-6 bg-surface-100 self-start px-3 py-1.5 rounded-md border border-surface-200">
              <MapPin size={16} className="text-slate-400" />
              <span className="text-sm font-semibold">{listing.address}, {listing.city}</span>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <FeatureBox icon={<Bed size={20} />} value={listing.bedrooms} label="Bedrooms" />
              <FeatureBox icon={<Bath size={20} />} value={listing.bathrooms} label="Bathrooms" />
              <FeatureBox icon={<Maximize size={20} />} value={listing.carpetArea} label="Sq Ft" />
              <FeatureBox icon={<Calendar size={20} />} value={listing.builtYear} label="Built" />
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Description</h2>
            <p className="text-slate-600 leading-relaxed">
              {listing.description || "No description provided for this property."}
            </p>
          </div>

          <div className="bg-sky-50 rounded-xl p-8 border border-sky-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-sky-600 rounded-md flex items-center justify-center text-white">
                <Sparkles size={20} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-sky-900">AI Valuation Report</h2>
                <p className="text-xs text-sky-700 font-medium tracking-tight">Confidence: {(listing.predictionData?.confidence ? listing.predictionData.confidence * 100 : 0).toFixed(0)}% • Analyzed from cluster metrics</p>
              </div>
            </div>
            
            {listing.predictionData ? (
              <div className="space-y-8">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white p-5 rounded-md border border-sky-200 shadow-sm">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Predicted Value</p>
                    <h3 className="text-3xl font-bold text-slate-900 mb-2">${listing.predictionData.predictedPrice.toLocaleString()}</h3>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-green-600">
                      <TrendingUp size={14} />
                      <span>↑ +4.2% Regional Trend</span>
                    </div>
                  </div>
                  <div className="bg-white p-5 rounded-md border border-sky-200 shadow-sm">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Key Factors</p>
                    <div className="flex flex-wrap gap-1.5">
                      {listing.predictionData.factors.map((f, i) => (
                        <span key={i} className="px-2 py-0.5 bg-slate-50 text-slate-600 border border-slate-200 rounded text-[10px] font-bold">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="text-sm text-slate-700 border-t border-sky-100 pt-6">
                  <ReactMarkdown>{listing.aiReport || ""}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3 text-sky-800 bg-white/50 p-6 rounded-md border border-dashed border-sky-300">
                <AlertCircle size={20} />
                <p className="text-sm font-semibold">AI Prediction is pending analysis for this older listing.</p>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Location & Facilities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FacilityGroup title="Transport" icon={<Bus size={18} />} items={listing.transport || []} />
              <FacilityGroup title="Shopping" icon={<Store size={18} />} items={listing.surroundings.filter(s => s.toLowerCase().includes('market') || s.toLowerCase().includes('mall'))} />
              <FacilityGroup title="Green Spaces" icon={<TreePine size={18} />} items={listing.surroundings.filter(s => s.toLowerCase().includes('park') || s.toLowerCase().includes('garden'))} />
              <FacilityGroup title="Points of Interest" icon={<Landmark size={18} />} items={listing.surroundings.filter(s => !s.toLowerCase().includes('park') && !s.toLowerCase().includes('market'))} />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl p-8 border border-surface-200 shadow-sm sticky top-24">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Asking Price</label>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">${listing.price.toLocaleString()}</h3>
            
            <div className="space-y-3 mb-8 pt-6 border-t border-surface-100">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Price / Sq Ft</span>
                <span className="font-bold text-slate-900">${(listing.price / listing.carpetArea).toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Market Average</span>
                <span className="text-slate-900 font-bold">$ {(listing.price / listing.carpetArea * 0.95).toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full py-3.5 bg-primary text-white rounded-md font-bold text-sm hover:opacity-90 transition-all active:scale-95 mb-3">
              Contact Owner
            </button>
            <button className="w-full py-3.5 bg-white border border-surface-200 text-slate-900 rounded-md font-bold text-sm hover:bg-slate-50 transition-all active:scale-95 flex items-center justify-center gap-2">
              <Share2 size={16} /> Save Insights
            </button>
            <p className="text-[10px] text-center text-slate-400 mt-6 font-bold uppercase tracking-tighter italic">Listed by {listing.ownerEmail}</p>
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Similar Listings</h2>
            <Link to="/" className="text-primary font-bold hover:underline">View all</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similar.map(item => (
              <ListingCard key={item.id} listing={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function FeatureBox({ icon, value, label }: { icon: any, value: any, label: string }) {
  return (
    <div className="bg-white p-4 rounded-xl border border-surface-200 flex flex-col items-center justify-center text-center shadow-sm">
      <div className="text-slate-400 mb-1.5">{icon}</div>
      <div className="font-bold text-lg text-slate-900">{value}</div>
      <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-sans">{label}</div>
    </div>
  );
}

function FacilityGroup({ title, icon, items }: { title: string, icon: any, items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div className="bg-white p-5 rounded-xl border border-surface-200 shadow-sm">
      <div className="flex items-center gap-2 mb-3 text-slate-500">
        {icon}
        <h4 className="font-bold uppercase tracking-widest text-[10px]">{title}</h4>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, i) => (
          <span key={i} className="px-2 py-1 bg-surface-50 text-slate-600 border border-surface-200 rounded-md text-[11px] font-bold">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
