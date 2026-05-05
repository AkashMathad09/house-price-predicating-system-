import { useState } from 'react';
import { db, OperationType, handleFirestoreError, auth } from '../firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { Plus, X, Upload, Sparkles, Building2, RefreshCcw } from 'lucide-react';
import { predictHousePrice } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';

export default function AddListing() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [predicting, setPredicting] = useState(false);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    carpetArea: '',
    bedrooms: '2',
    bathrooms: '2',
    builtYear: new Date().getFullYear(),
    address: '',
    city: '',
    amenities: [] as string[],
    surroundings: [] as string[],
    transport: [] as string[],
  });

  const [newAmenity, setNewAmenity] = useState('');
  const [newSurrounding, setNewSurrounding] = useState('');

  const handleAddChip = (field: 'amenities' | 'surroundings', value: string) => {
    if (!value.trim()) return;
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], value.trim()]
    }));
    if (field === 'amenities') setNewAmenity('');
    else setNewSurrounding('');
  };

  const removeChip = (field: 'amenities' | 'surroundings', index: number) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser) return;
    setLoading(true);

    try {
      setPredicting(true);
      const prediction = await predictHousePrice({
        ...formData,
        price: Number(formData.price),
        carpetArea: Number(formData.carpetArea),
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        builtYear: Number(formData.builtYear),
      });

      const listingData = {
        ...formData,
        price: Number(formData.price),
        carpetArea: Number(formData.carpetArea),
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        builtYear: Number(formData.builtYear),
        ownerId: auth.currentUser.uid,
        ownerEmail: auth.currentUser.email || '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        aiReport: prediction?.report || '',
        predictionData: prediction ? {
          predictedPrice: prediction.predictedPrice,
          confidence: prediction.confidence,
          factors: prediction.factors
        } : null,
        images: [`https://picsum.photos/seed/${Date.now()}/1200/800`], // Placeholder
      };

      const docRef = await addDoc(collection(db, 'listings'), listingData);
      navigate(`/listing/${docRef.id}`);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'listings');
    } finally {
      setLoading(false);
      setPredicting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">List your Property</h1>
        <p className="text-slate-500 font-medium max-w-md mx-auto">PropAI analyzes real-time neighborhood data to provide accurate valuation reports.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl p-8 md:p-10 border border-surface-200 shadow-sm space-y-8">
          <div className="grid gap-6">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Property Title</label>
              <input 
                required type="text" placeholder="e.g. Modern Minimalist Villa"
                value={formData.title} onChange={e => setFormData(p => ({ ...p, title: e.target.value }))}
                className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all font-medium text-sm"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Description</label>
              <textarea 
                rows={4} placeholder="Describe the house, neighborhood highlights..."
                value={formData.description} onChange={e => setFormData(p => ({ ...p, description: e.target.value }))}
                className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all font-medium text-sm resize-none"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Asking Price ($)</label>
                <input 
                  required type="number" placeholder="650000"
                  value={formData.price} onChange={e => setFormData(p => ({ ...p, price: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Carpet Area (sqft)</label>
                <input 
                  required type="number" placeholder="2400"
                  value={formData.carpetArea} onChange={e => setFormData(p => ({ ...p, carpetArea: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all font-medium text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Bedrooms</label>
                <input 
                  type="number" value={formData.bedrooms} onChange={e => setFormData(p => ({ ...p, bedrooms: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Bathrooms</label>
                <input 
                  type="number" value={formData.bathrooms} onChange={e => setFormData(p => ({ ...p, bathrooms: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-1.5 col-span-2 md:col-span-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Built Year</label>
                <input 
                  type="number" value={formData.builtYear} onChange={e => setFormData(p => ({ ...p, builtYear: Number(e.target.value) }))}
                  className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all font-medium text-sm"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Full Address</label>
                <input 
                  required type="text" placeholder="123 Green Valley St"
                  value={formData.address} onChange={e => setFormData(p => ({ ...p, address: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all font-medium text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">City / Locality</label>
                <input 
                  required type="text" placeholder="San Francisco"
                  value={formData.city} onChange={e => setFormData(p => ({ ...p, city: e.target.value }))}
                  className="w-full px-4 py-2.5 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all font-medium text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-8 md:p-10 border border-surface-200 shadow-sm space-y-8">
          <div className="space-y-3">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Amenities & Features</label>
            <div className="flex gap-2">
              <input 
                type="text" placeholder="e.g. Garden, Pool, Gym" 
                value={newAmenity} onChange={e => setNewAmenity(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddChip('amenities', newAmenity))}
                className="flex-1 px-4 py-2 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all text-sm"
              />
              <button 
                type="button" onClick={() => handleAddChip('amenities', newAmenity)}
                className="p-2 bg-primary text-white rounded-md hover:opacity-90 transition-all font-bold text-xl"
              >
                <Plus size={20} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {formData.amenities.map((item, i) => (
                  <motion.span 
                    key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="flex items-center gap-2 px-3 py-1 bg-surface-100 text-slate-600 border border-surface-200 rounded-md text-xs font-bold"
                  >
                    {item}
                    <button type="button" onClick={() => removeChip('amenities', i)}><X size={12} /></button>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Surrounding & Facilities</label>
            <div className="flex gap-2">
              <input 
                type="text" placeholder="e.g. Near Temple, Transport Hub, Market" 
                value={newSurrounding} onChange={e => setNewSurrounding(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleAddChip('surroundings', newSurrounding))}
                className="flex-1 px-4 py-2 bg-surface-50 border border-surface-200 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white focus:border-primary transition-all text-sm"
              />
              <button 
                type="button" onClick={() => handleAddChip('surroundings', newSurrounding)}
                className="p-2 bg-primary text-white rounded-md hover:opacity-90 transition-all"
              >
                <Plus size={20} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <AnimatePresence>
                {formData.surroundings.map((item, i) => (
                  <motion.span 
                    key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="flex items-center gap-2 px-3 py-1 bg-surface-100 text-slate-600 border border-surface-200 rounded-md text-xs font-bold"
                  >
                    {item}
                    <button type="button" onClick={() => removeChip('surroundings', i)}><X size={12} /></button>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <button 
          disabled={loading}
          className={`
            w-full py-4 rounded-md font-bold text-sm flex items-center justify-center gap-3 transition-all active:scale-95
            ${loading ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-surface-200 shadow-none' : 'bg-primary text-white hover:opacity-90 shadow-md shadow-slate-200'}
          `}
        >
          {loading ? (
            <>
              {predicting ? <Sparkles className="animate-spin" size={18} /> : <RefreshCcw className="animate-spin" size={18} />}
              {predicting ? 'AI Analyzing Details...' : 'Saving Listing...'}
            </>
          ) : (
            <>
              <Building2 size={20} />
              Analyze & Publish Property
            </>
          )}
        </button>
      </form>
    </div>
  );
}
