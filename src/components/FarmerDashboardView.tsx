import React, { useMemo, useState } from 'react';
import { DEMO_MONTHLY_SALES } from '../data/demoData';
import type { Crop, Farmer, Offer, OfferStatus } from '../types';
import { formatPKR, getTotalKg } from '../utils/helpers';
import { Icon } from './Icon';
import { SmartImage, StatusBadge } from './SharedUI';

interface FarmerDashboardViewProps {
  crops: Crop[];
  offers: Offer[];
  farmers: Farmer[];
  activeFarmerId: string;
  onChangeFarmer: (id: string) => void;
  onEditCrop: (cropId: string) => void;
  onDeleteCrop: (cropId: string) => void;
  onUpdateOfferStatus: (offerId: string, status: OfferStatus) => void;
  onGoToList: () => void;
  onSelectFarmer: (farmerId: string) => void;
  onResetDemo: () => void;
}

export const FarmerDashboardView: React.FC<FarmerDashboardViewProps> = ({
  crops,
  offers,
  farmers,
  activeFarmerId,
  onChangeFarmer,
  onEditCrop,
  onDeleteCrop,
  onUpdateOfferStatus,
  onGoToList,
  onSelectFarmer,
  onResetDemo,
}) => {
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const currentFarmer = farmers.find((f) => f.id === activeFarmerId) || farmers[0];

  const farmerCrops = crops.filter((c) => c.farmerId === activeFarmerId);
  const farmerOffers = offers.filter((o) => o.farmerId === activeFarmerId);
  const acceptedOffers = farmerOffers.filter((o) => o.status === 'accepted');

  const inventoryValue = farmerCrops.reduce(
    (sum, c) => sum + Number(c.quantity) * Number(c.pricePerUnit),
    0
  );
  const acceptedDealValue = acceptedOffers.reduce(
    (sum, o) => sum + Number(o.quantity) * Number(o.offeredPricePerUnit),
    0
  );
  const acceptedTonnes = acceptedOffers.reduce(
    (sum, o) => sum + getTotalKg(o.quantity, o.unit) / 1000,
    0
  );
  const completedSalesCount = currentFarmer.completedSalesBase + acceptedOffers.length;
  const estimatedTotalValue = inventoryValue + acceptedDealValue;

  const monthlyData = useMemo(
    () =>
      DEMO_MONTHLY_SALES.map((d) =>
        d.month === 'Dec'
          ? {
              ...d,
              valuePkr: d.valuePkr + acceptedDealValue,
              tonnes: Math.round((d.tonnes + acceptedTonnes) * 10) / 10,
            }
          : d
      ),
    [acceptedDealValue, acceptedTonnes]
  );

  const maxChartValue = Math.max(1, ...monthlyData.map((d) => d.valuePkr));

  const categorySummary = useMemo(() => {
    const map: Record<string, number> = {};
    farmerCrops.forEach((c) => {
      const val = Number(c.quantity) * Number(c.pricePerUnit);
      map[c.category] = (map[c.category] || 0) + val;
    });
    return Object.entries(map).map(([cat, val]) => ({
      category: cat,
      value: val,
      pct: inventoryValue > 0 ? Math.round((val / inventoryValue) * 100) : 0,
    }));
  }, [farmerCrops, inventoryValue]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-up">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emeraldRich/15 text-emeraldRich text-xs font-bold uppercase tracking-wider">
            <span>Sample Demo Farmer Workspace</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl text-forest mt-2">
            Farmer Operations Dashboard
          </h1>
          <p className="text-sm text-charcoal/70 mt-1">
            Metrics update automatically as you add/edit crops or accept/decline buyer offers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 bg-white/80 border border-forest/15 rounded-xl px-3 py-2">
            <span className="text-xs font-semibold text-charcoal/65">Demo Account:</span>
            <select
              value={activeFarmerId}
              onChange={(e) => {
                onChangeFarmer(e.target.value);
                setConfirmDeleteId(null);
              }}
              className="bg-transparent text-sm font-bold text-forest focus:outline-none"
            >
              {farmers.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.city})
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => onSelectFarmer(activeFarmerId)}
            className="px-4 py-2.5 rounded-xl bg-sageSoft text-forest text-sm font-semibold hover:bg-sage/40 transition"
          >
            Public Profile
          </button>

          <button
            onClick={onGoToList}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-forest text-limeElectric text-sm font-bold hover:bg-emeraldRich transition shadow-card"
          >
            <Icon name="plus" className="w-4 h-4" />
            <span>List New Crop</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <div className="rounded-2xl bg-forest text-cream p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs text-sage">Active Crop Listings</span>
            <Icon name="sprout" className="w-4 h-4 text-limeElectric" />
          </div>
          <p className="font-display font-extrabold text-3xl text-limeElectric mt-2 tabular-nums">
            {farmerCrops.length}
          </p>
          <p className="text-[11px] text-sage mt-1">Live synced from your inventory</p>
        </div>

        <div className="rounded-2xl bg-white/85 border border-forest/10 p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs text-charcoal/65">Total Offers Received</span>
            <Icon name="buyer" className="w-4 h-4 text-emeraldRich" />
          </div>
          <p className="font-display font-extrabold text-3xl text-forest mt-2 tabular-nums">
            {farmerOffers.length}
          </p>
          <p className="text-[11px] text-emeraldRich font-medium mt-1">
            {farmerOffers.filter((o) => o.status === 'pending').length} pending review
          </p>
        </div>

        <div className="rounded-2xl bg-white/85 border border-forest/10 p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs text-charcoal/65">Completed Sales (Demo)</span>
            <Icon name="check" className="w-4 h-4 text-emeraldRich" />
          </div>
          <p className="font-display font-extrabold text-3xl text-forest mt-2 tabular-nums">
            {completedSalesCount}
          </p>
          <p className="text-[11px] text-charcoal/60 mt-1">
            Includes {acceptedOffers.length} accepted platform deal(s)
          </p>
        </div>

        <div className="rounded-2xl bg-emeraldRich text-cream p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs text-cream/80">Est. Sales &amp; Stock Value</span>
            <Icon name="trendUp" className="w-4 h-4 text-limeElectric" />
          </div>
          <p className="font-display font-extrabold text-2xl text-limeElectric mt-2 tabular-nums">
            {formatPKR(estimatedTotalValue)}
          </p>
          <p className="text-[11px] text-cream/80 mt-1">Sample valuation in PKR</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        <div className="lg:col-span-7 rounded-2xl bg-white/85 border border-forest/10 p-6 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <h2 className="font-display font-bold text-lg text-forest">
                Monthly Sales Trajectory (Sample Demo Data)
              </h2>
              <p className="text-xs text-charcoal/65">
                Jul–Dec 2026 sample trend (Dec includes live accepted demo deals)
              </p>
            </div>
            {hoveredMonth !== null && (
              <div className="px-3 py-1.5 rounded-xl bg-forest text-limeElectric text-xs font-bold tabular-nums">
                {monthlyData[hoveredMonth].month}: {formatPKR(monthlyData[hoveredMonth].valuePkr)} (
                {monthlyData[hoveredMonth].tonnes}t)
              </div>
            )}
          </div>

          <div className="h-56 flex items-end gap-3 sm:gap-5 pt-6 pb-2 border-b border-forest/10">
            {monthlyData.map((d, idx) => {
              const heightPct = Math.max(
                12,
                Math.min(100, Math.round((d.valuePkr / maxChartValue) * 100))
              );
              const isActive = hoveredMonth === idx;
              return (
                <button
                  type="button"
                  key={d.month}
                  onMouseEnter={() => setHoveredMonth(idx)}
                  onMouseLeave={() => setHoveredMonth(null)}
                  onClick={() => setHoveredMonth(hoveredMonth === idx ? null : idx)}
                  className="flex-1 flex flex-col items-center justify-end h-full group cursor-pointer focus:outline-none"
                >
                  <span className="text-[10px] font-semibold text-charcoal/70 mb-1.5 tabular-nums">
                    {(d.valuePkr / 1000000).toFixed(1)}M
                  </span>
                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`w-full max-w-[44px] rounded-t-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-limeElectric shadow-sm ring-2 ring-forest/20'
                        : idx === monthlyData.length - 1
                        ? 'bg-emeraldRich'
                        : 'bg-forest/80 group-hover:bg-emeraldRich'
                    }`}
                  />
                  <span className="text-xs font-semibold text-forest mt-2">{d.month}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <p className="text-xs font-semibold text-charcoal/70 mb-2.5">
              Current Stock Value Split by Category
            </p>
            {categorySummary.length === 0 ? (
              <p className="text-xs text-charcoal/55">
                No active stock listed for this farmer account yet.
              </p>
            ) : (
              <div className="space-y-2">
                {categorySummary.map((item) => (
                  <div key={item.category} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-forest">{item.category}</span>
                      <span className="text-charcoal/75 tabular-nums">
                        {formatPKR(item.value)} ({item.pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-sageSoft overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emeraldRich"
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white/85 border border-forest/10 p-6 shadow-card flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display font-bold text-lg text-forest">Recent Buyer Activity</h2>
              <p className="text-xs text-charcoal/65">Accept or decline incoming purchase offers</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-sageSoft text-forest text-xs font-bold">
              {farmerOffers.length} Offers
            </span>
          </div>

          <div className="space-y-3 flex-1 overflow-y-auto max-h-[380px] pr-1">
            {farmerOffers.length === 0 ? (
              <div className="rounded-xl bg-cream p-6 text-center border border-forest/10">
                <p className="text-sm font-semibold text-forest">No offers received yet</p>
                <p className="text-xs text-charcoal/65 mt-1">
                  Submit a test offer from the Marketplace or Buyer Portal to see live activity here.
                </p>
              </div>
            ) : (
              farmerOffers.map((offer) => {
                const crop = crops.find((c) => c.id === offer.cropId);
                const totalOffer = Number(offer.quantity) * Number(offer.offeredPricePerUnit);
                return (
                  <div key={offer.id} className="rounded-xl bg-cream border border-forest/10 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display font-bold text-sm text-forest">
                          {offer.buyerName}
                        </p>
                        <p className="text-[11px] text-charcoal/65">
                          {offer.buyerCompany} • {offer.buyerCity}
                        </p>
                      </div>
                      <StatusBadge status={offer.status} />
                    </div>

                    <p className="text-xs font-semibold text-emeraldRich mt-2">
                      Lot: {crop ? crop.name : 'Removed Listing'}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs bg-white/75 rounded-lg px-3 py-2 border border-forest/5">
                      <span className="tabular-nums">
                        <strong>
                          {offer.quantity} {offer.unit}
                        </strong>{' '}
                        @ {formatPKR(offer.offeredPricePerUnit)}
                      </span>
                      <span className="font-bold text-forest tabular-nums">
                        Total: {formatPKR(totalOffer)}
                      </span>
                    </div>

                    {offer.notes && (
                      <p className="text-[11px] text-charcoal/70 mt-2 italic">
                        &quot;{offer.notes}&quot;
                      </p>
                    )}

                    {offer.status === 'pending' && (
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          onClick={() => onUpdateOfferStatus(offer.id, 'accepted')}
                          className="flex-1 py-1.5 px-3 rounded-lg bg-forest text-limeElectric text-xs font-bold hover:bg-emeraldRich transition"
                        >
                          Accept Offer
                        </button>
                        <button
                          onClick={() => onUpdateOfferStatus(offer.id, 'rejected')}
                          className="flex-1 py-1.5 px-3 rounded-lg bg-white border border-red-200 text-red-700 text-xs font-semibold hover:bg-red-50 transition"
                        >
                          Decline
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      <div className="rounded-2xl bg-white/85 border border-forest/10 p-6 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h2 className="font-display font-bold text-xl text-forest">
              Your Active Crop Inventory
            </h2>
            <p className="text-xs text-charcoal/65">
              Edit pricing/quantities or remove completed lots. Updates reflect immediately in Marketplace.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onResetDemo}
              className="px-3.5 py-2 rounded-xl border border-forest/15 text-xs font-semibold text-charcoal/75 hover:bg-sageSoft transition"
            >
              Reset Demo Data
            </button>
            <button
              onClick={onGoToList}
              className="px-4 py-2 rounded-xl bg-limeElectric text-forest text-xs font-bold hover:brightness-95 transition"
            >
              + Add Crop
            </button>
          </div>
        </div>

        {farmerCrops.length === 0 ? (
          <div className="rounded-2xl bg-cream p-10 text-center border border-forest/10">
            <p className="font-display font-bold text-lg text-forest">
              No active crop listings for {currentFarmer.name}
            </p>
            <p className="text-xs text-charcoal/70 mt-1">
              Click &quot;+ Add Crop&quot; to publish a new harvest lot.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-forest/10 text-[11px] uppercase tracking-wider text-charcoal/60">
                  <th className="py-3 pr-4">Crop &amp; Variety</th>
                  <th className="py-3 px-3">Category</th>
                  <th className="py-3 px-3">Location</th>
                  <th className="py-3 px-3">Quantity</th>
                  <th className="py-3 px-3">Asking Price</th>
                  <th className="py-3 px-3">Grade</th>
                  <th className="py-3 pl-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-forest/10 text-sm">
                {farmerCrops.map((crop) => (
                  <tr key={crop.id} className="hover:bg-cream/70 transition">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <SmartImage
                          src={crop.image}
                          alt={crop.name}
                          fallbackLabel={crop.category}
                          className="w-11 h-11 rounded-xl object-cover shrink-0"
                        />
                        <div>
                          <p className="font-display font-bold text-forest">{crop.name}</p>
                          <p className="text-xs text-charcoal/60">Harvest: {crop.harvestDate}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-3">
                      <span className="px-2.5 py-1 rounded-full bg-sageSoft text-forest text-xs font-semibold">
                        {crop.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-charcoal/80">{crop.city}</td>
                    <td className="py-3.5 px-3 font-semibold tabular-nums">
                      {Number(crop.quantity).toLocaleString('en-PK')} {crop.unit}
                    </td>
                    <td className="py-3.5 px-3 font-bold text-emeraldRich tabular-nums">
                      {formatPKR(crop.pricePerUnit)}/{crop.unit === 'tonnes' ? 't' : 'kg'}
                    </td>
                    <td className="py-3.5 px-3 text-xs font-medium">{crop.quality}</td>
                    <td className="py-3.5 pl-3 text-right">
                      {confirmDeleteId === crop.id ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => {
                              onDeleteCrop(crop.id);
                              setConfirmDeleteId(null);
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            className="px-2.5 py-1.5 rounded-lg bg-sageSoft text-forest text-xs font-semibold"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => onEditCrop(crop.id)}
                            className="p-2 rounded-lg bg-sageSoft hover:bg-forest hover:text-limeElectric text-forest transition"
                            title="Edit listing"
                            aria-label="Edit listing"
                          >
                            <Icon name="edit" className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(crop.id)}
                            className="p-2 rounded-lg bg-red-50 hover:bg-red-600 hover:text-white text-red-700 transition"
                            title="Delete listing"
                            aria-label="Delete listing"
                          >
                            <Icon name="trash" className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
