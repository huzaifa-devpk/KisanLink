import React, { useState } from 'react';
import type { Crop, Farmer, Inquiry } from '../types';
import { formatPKR } from '../utils/helpers';
import { Icon } from './Icon';
import { SmartImage } from './SharedUI';

interface FarmerProfileModalProps {
  farmer: Farmer;
  farmerCrops: Crop[];
  farmerInquiries: Inquiry[];
  onClose: () => void;
  onSelectCrop: (cropId: string) => void;
  onSendInquiry: (payload: { senderName: string; message: string }) => void;
}

export const FarmerProfileModal: React.FC<FarmerProfileModalProps> = ({
  farmer,
  farmerCrops,
  farmerInquiries,
  onClose,
  onSelectCrop,
  onSendInquiry,
}) => {
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [err, setErr] = useState('');

  const submitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setErr('Please enter your name and inquiry message.');
      return;
    }
    setErr('');
    onSendInquiry({ senderName: senderName.trim(), message: message.trim() });
    setSenderName('');
    setMessage('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-forest/75 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 overflow-y-auto">
      <div className="bg-cream rounded-3xl max-w-4xl w-full shadow-elevated border border-forest/15 overflow-hidden my-4 sm:my-6 animate-fade-up">
        <div className="bg-forest text-cream p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <SmartImage
              src={farmer.avatar}
              alt={farmer.name}
              fallbackLabel={farmer.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-limeElectric shrink-0"
            />
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-limeElectric text-forest text-[10px] font-extrabold uppercase tracking-wider mb-1">
                Fictional Demo Farmer Profile
              </span>
              <h2 className="font-display font-extrabold text-2xl text-cream">{farmer.name}</h2>
              <p className="text-xs text-sage flex items-center gap-1.5 mt-0.5">
                <Icon name="mapPin" className="w-3.5 h-3.5 text-limeElectric" />
                <span>
                  {farmer.tehsil} • {farmer.farmName}
                </span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="self-start sm:self-center p-2 rounded-xl bg-white/10 hover:bg-white/20 text-cream"
            aria-label="Close farmer profile"
          >
            <Icon name="x" className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-white p-3.5 border border-forest/10">
              <p className="text-[11px] text-charcoal/60">Farm Size</p>
              <p className="font-display font-bold text-sm text-forest mt-0.5">{farmer.acreage}</p>
            </div>
            <div className="rounded-xl bg-white p-3.5 border border-forest/10">
              <p className="text-[11px] text-charcoal/60">Experience</p>
              <p className="font-display font-bold text-sm text-forest mt-0.5">
                {farmer.experience}
              </p>
            </div>
            <div className="rounded-xl bg-white p-3.5 border border-forest/10 col-span-2">
              <p className="text-[11px] text-charcoal/60">Irrigation Setup</p>
              <p className="font-display font-bold text-sm text-forest mt-0.5">
                {farmer.irrigation}
              </p>
            </div>
          </div>

          <p className="text-sm text-charcoal/85 leading-relaxed bg-white/75 p-4 rounded-2xl border border-forest/10">
            {farmer.bio}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-display font-bold text-base text-forest mb-3">
                Active Listings ({farmerCrops.length})
              </h3>
              <div className="space-y-2.5">
                {farmerCrops.length === 0 ? (
                  <p className="text-xs text-charcoal/60">No active listings currently.</p>
                ) : (
                  farmerCrops.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => onSelectCrop(c.id)}
                      className="w-full text-left p-3.5 rounded-xl bg-white border border-forest/10 hover:border-emeraldRich transition flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-bold text-sm text-forest">{c.name}</p>
                        <p className="text-xs text-charcoal/65">
                          {c.quantity} {c.unit} • {c.quality}
                        </p>
                      </div>
                      <span className="font-bold text-xs text-emeraldRich tabular-nums shrink-0">
                        {formatPKR(c.pricePerUnit)}/{c.unit === 'tonnes' ? 't' : 'kg'}
                      </span>
                    </button>
                  ))
                )}
              </div>
            </div>

            <div>
              <h3 className="font-display font-bold text-base text-forest mb-3">
                Previous Completed Sales (Sample History)
              </h3>
              <div className="space-y-2.5">
                {farmer.previousSales.map((ps) => (
                  <div key={ps.id} className="p-3.5 rounded-xl bg-white border border-forest/10">
                    <div className="flex justify-between items-start gap-2">
                      <p className="font-bold text-sm text-forest">{ps.crop}</p>
                      <span className="text-xs font-bold text-emeraldRich tabular-nums">
                        {formatPKR(ps.totalPkr)}
                      </span>
                    </div>
                    <p className="text-xs text-charcoal/65 mt-1">
                      {ps.quantity} • Sold to {ps.buyer} • {ps.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 border border-forest/10">
            <h3 className="font-display font-bold text-base text-forest mb-3">
              Contact / Send Direct Inquiry
            </h3>
            <form onSubmit={submitInquiry} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your Name / Organization"
                  className="px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm"
                />
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask about bulk availability, grading, or pickup..."
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm"
                />
              </div>
              {err && <p className="text-xs text-red-600">{err}</p>}
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-charcoal/60">
                  Persisted demo inquiry log ({farmerInquiries.length} sent)
                </span>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-forest text-limeElectric text-xs font-bold hover:bg-emeraldRich transition"
                >
                  Send Inquiry
                </button>
              </div>
            </form>

            {farmerInquiries.length > 0 && (
              <div className="mt-4 pt-3 border-t border-forest/10 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal/60">
                  Recent Sent Inquiries (Saved)
                </p>
                {farmerInquiries.slice(0, 3).map((inq) => (
                  <div
                    key={inq.id}
                    className="text-xs bg-cream rounded-xl p-2.5 border border-forest/10"
                  >
                    <span className="font-bold text-forest">{inq.senderName}</span>{' '}
                    <span className="text-charcoal/55">({inq.date}):</span>{' '}
                    <span className="text-charcoal/80">{inq.message}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
