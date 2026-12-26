import React, { useState } from 'react';
import { CITIES } from '../data/demoData';
import type { Crop, Farmer, Offer } from '../types';
import { formatPKR } from '../utils/helpers';
import { Icon } from './Icon';
import { SmartImage } from './SharedUI';

interface CropDetailModalProps {
  crop: Crop;
  farmer: Farmer;
  isFav: boolean;
  onToggleFav: () => void;
  onClose: () => void;
  onOpenFarmer: (farmerId: string) => void;
  onOpenCalculator: (cropId: string) => void;
  onSubmitOffer: (offerData: Omit<Offer, 'id' | 'status' | 'createdAt'>) => void;
}

export const CropDetailModal: React.FC<CropDetailModalProps> = ({
  crop,
  farmer,
  isFav,
  onToggleFav,
  onClose,
  onOpenFarmer,
  onOpenCalculator,
  onSubmitOffer,
}) => {
  const [offerForm, setOfferForm] = useState({
    buyerName: 'Hamza Alvi',
    buyerCompany: 'Crescent Grain Mills (Demo Buyer)',
    buyerCity: 'Lahore',
    quantity: Math.min(crop.quantity, crop.unit === 'tonnes' ? 5 : 500) as string | number,
    offeredPricePerUnit: crop.pricePerUnit as string | number,
    notes: '',
  });
  const [error, setError] = useState('');

  const handleOffer = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Number(offerForm.quantity);
    const price = Number(offerForm.offeredPricePerUnit);
    if (!offerForm.buyerName.trim() || qty <= 0 || price <= 0) {
      setError('Please enter valid buyer name, quantity, and offer price in PKR.');
      return;
    }
    if (qty > Number(crop.quantity)) {
      setError(
        `Requested quantity cannot exceed available lot quantity (${crop.quantity} ${crop.unit}).`
      );
      return;
    }
    setError('');
    onSubmitOffer({
      cropId: crop.id,
      farmerId: crop.farmerId,
      buyerName: offerForm.buyerName.trim(),
      buyerCompany: offerForm.buyerCompany.trim() || 'Demo Commercial Buyer',
      buyerCity: offerForm.buyerCity,
      quantity: qty,
      unit: crop.unit,
      offeredPricePerUnit: price,
      notes: offerForm.notes.trim(),
    });
    onClose();
  };

  const totalDeal =
    (Number(offerForm.quantity) || 0) * (Number(offerForm.offeredPricePerUnit) || 0);

  return (
    <div className="fixed inset-0 z-50 bg-forest/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 overflow-y-auto">
      <div className="bg-cream rounded-3xl max-w-4xl w-full shadow-elevated border border-forest/15 overflow-hidden my-4 sm:my-6 animate-fade-up">
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="relative h-56 rounded-2xl overflow-hidden mb-5">
                <SmartImage
                  src={crop.image}
                  alt={crop.name}
                  fallbackLabel={crop.category}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-forest text-limeElectric text-xs font-bold">
                    {crop.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-cream text-forest text-xs font-semibold">
                    {crop.quality}
                  </span>
                </div>
              </div>

              <h2 className="font-display font-extrabold text-2xl text-forest">{crop.name}</h2>
              <p className="text-xs text-charcoal/65 mt-1">
                {crop.city} • Harvested {crop.harvestDate} • Sample Demo Listing
              </p>

              <p className="text-sm text-charcoal/85 mt-4 leading-relaxed">{crop.description}</p>

              <div className="mt-5 grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-cream border border-forest/10">
                <div>
                  <p className="text-[11px] text-charcoal/60">Available Quantity</p>
                  <p className="font-display font-bold text-base text-forest tabular-nums">
                    {Number(crop.quantity).toLocaleString('en-PK')} {crop.unit}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-charcoal/60">Asking Rate</p>
                  <p className="font-display font-bold text-base text-emeraldRich tabular-nums">
                    {formatPKR(crop.pricePerUnit)}/{crop.unit === 'tonnes' ? 't' : 'kg'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-forest/10 flex flex-wrap items-center justify-between gap-2">
              <button
                onClick={() => onOpenFarmer(farmer.id)}
                className="inline-flex items-center gap-2 text-xs font-bold text-forest hover:text-emeraldRich"
              >
                <Icon name="user" className="w-4 h-4 text-emeraldRich" />
                <span>{farmer.name} (View Profile)</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onOpenCalculator(crop.id)}
                  className="px-3 py-1.5 rounded-lg bg-sageSoft text-forest text-xs font-bold hover:bg-sage/40 transition"
                >
                  Calculate Transport
                </button>
                <button
                  onClick={onToggleFav}
                  className={`p-2 rounded-lg border ${
                    isFav
                      ? 'bg-forest text-limeElectric border-forest'
                      : 'bg-white border-forest/15 text-forest'
                  }`}
                  aria-label="Toggle favourite"
                >
                  <Icon name={isFav ? 'heartFill' : 'heart'} className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-6 p-6 bg-cream flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-emeraldRich">
                    Direct Purchase Inquiry
                  </span>
                  <h3 className="font-display font-bold text-xl text-forest">Send Buyer Offer</h3>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-white hover:bg-sageSoft text-forest transition"
                  aria-label="Close modal"
                >
                  <Icon name="x" className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleOffer} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-forest uppercase mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      value={offerForm.buyerName}
                      onChange={(e) => setOfferForm({ ...offerForm, buyerName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-forest/15 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-forest uppercase mb-1">
                      Delivery City
                    </label>
                    <select
                      value={offerForm.buyerCity}
                      onChange={(e) => setOfferForm({ ...offerForm, buyerCity: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-forest/15 text-sm"
                    >
                      {CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-forest uppercase mb-1">
                    Company / Mill Name
                  </label>
                  <input
                    type="text"
                    value={offerForm.buyerCompany}
                    onChange={(e) => setOfferForm({ ...offerForm, buyerCompany: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-white border border-forest/15 text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-forest uppercase mb-1">
                      Quantity ({crop.unit}) *
                    </label>
                    <input
                      type="number"
                      min="1"
                      max={crop.quantity}
                      step="any"
                      value={offerForm.quantity}
                      onChange={(e) => setOfferForm({ ...offerForm, quantity: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-forest/15 text-sm font-semibold tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-forest uppercase mb-1">
                      Offer PKR / {crop.unit === 'tonnes' ? 't' : 'kg'} *
                    </label>
                    <input
                      type="number"
                      min="1"
                      step="any"
                      value={offerForm.offeredPricePerUnit}
                      onChange={(e) =>
                        setOfferForm({ ...offerForm, offeredPricePerUnit: e.target.value })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-white border border-forest/15 text-sm font-semibold tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-forest uppercase mb-1">
                    Logistics / Payment Notes
                  </label>
                  <textarea
                    rows={2}
                    value={offerForm.notes}
                    onChange={(e) => setOfferForm({ ...offerForm, notes: e.target.value })}
                    placeholder="e.g., Own truck pickup, moisture check on loading..."
                    className="w-full px-3 py-2 rounded-xl bg-white border border-forest/15 text-sm"
                  />
                </div>

                {error && <p className="text-xs text-red-600">{error}</p>}

                <div className="p-3.5 rounded-xl bg-forest text-cream flex items-center justify-between">
                  <span className="text-xs text-sage">Estimated Offer Total</span>
                  <span className="font-display font-extrabold text-lg text-limeElectric tabular-nums">
                    {formatPKR(totalDeal)}
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emeraldRich hover:bg-forest text-cream font-display font-bold text-sm transition shadow-card"
                >
                  Submit Purchase Offer
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
