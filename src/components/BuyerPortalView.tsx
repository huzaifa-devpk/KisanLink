import React, { useState } from 'react';
import { CATEGORIES, CITIES } from '../data/demoData';
import type { AppView, BuyerTab, Crop, Farmer, Offer } from '../types';
import { formatPKR } from '../utils/helpers';
import { Icon } from './Icon';
import { CropCard, StatusBadge } from './SharedUI';

interface BuyerPortalViewProps {
  crops: Crop[];
  offers: Offer[];
  farmers: Farmer[];
  favourites: string[];
  activeTab: BuyerTab;
  onChangeTab: (tab: BuyerTab) => void;
  onToggleFav: (cropId: string) => void;
  onSelectCrop: (cropId: string) => void;
  onSelectFarmer: (farmerId: string) => void;
  onWithdrawOffer: (offerId: string) => void;
  onNavigate: (view: AppView, options?: { preserveEdit?: boolean; buyerTab?: BuyerTab }) => void;
}

export const BuyerPortalView: React.FC<BuyerPortalViewProps> = ({
  crops,
  offers,
  farmers,
  favourites,
  activeTab,
  onChangeTab,
  onToggleFav,
  onSelectCrop,
  onSelectFarmer,
  onWithdrawOffer,
  onNavigate,
}) => {
  const [offerFilter, setOfferFilter] = useState('all');
  const [searchCity, setSearchCity] = useState('All');
  const [searchCategory, setSearchCategory] = useState('All');
  const [searchText, setSearchText] = useState('');

  const getFarmer = (id: string) => farmers.find((f) => f.id === id) || farmers[0];

  const filteredOffers = offers.filter((o) => offerFilter === 'all' || o.status === offerFilter);
  const savedCrops = crops.filter((c) => favourites.includes(c.id));
  const quickBrowseCrops = crops.filter((c) => {
    const farmer = getFarmer(c.farmerId);
    const matchCity = searchCity === 'All' || c.city === searchCity;
    const matchCat = searchCategory === 'All' || c.category === searchCategory;
    const q = searchText.trim().toLowerCase();
    const matchQ =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      farmer.name.toLowerCase().includes(q);
    return matchCity && matchCat && matchQ;
  });

  const pendingCount = offers.filter((o) => o.status === 'pending').length;
  const acceptedCount = offers.filter((o) => o.status === 'accepted').length;
  const rejectedCount = offers.filter((o) => o.status === 'rejected').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-up">
      <div className="rounded-3xl bg-forest text-cream p-6 sm:p-8 shadow-elevated mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-limeElectric text-forest text-xs font-bold uppercase tracking-wider">
              Commercial Buyer Portal (Demo Workspace)
            </span>
            <h1 className="font-display font-extrabold text-3xl mt-3">
              Source Crops &amp; Track Purchase Offers
            </h1>
            <p className="text-sm text-sage mt-1.5 max-w-2xl">
              Browse verified sample farm lots, inspect farmer profiles, submit purchase offers in PKR, and monitor real-time acceptances or rejections.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 shrink-0">
            <div className="rounded-2xl bg-white/10 p-3.5 text-center border border-white/10">
              <p className="font-display font-extrabold text-2xl text-limeElectric tabular-nums">
                {pendingCount}
              </p>
              <p className="text-[11px] text-sage">Pending</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3.5 text-center border border-white/10">
              <p className="font-display font-extrabold text-2xl text-cream tabular-nums">
                {acceptedCount}
              </p>
              <p className="text-[11px] text-sage">Accepted</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3.5 text-center border border-white/10">
              <p className="font-display font-extrabold text-2xl text-cream tabular-nums">
                {rejectedCount}
              </p>
              <p className="text-[11px] text-sage">Rejected</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="inline-flex flex-wrap p-1.5 rounded-2xl bg-white/80 border border-forest/10 shadow-sm gap-1">
          {[
            { id: 'offers' as BuyerTab, label: `Submitted Offers (${offers.length})` },
            { id: 'browse' as BuyerTab, label: `Browse Lots (${crops.length})` },
            { id: 'saved' as BuyerTab, label: `Saved Crops (${savedCrops.length})` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => onChangeTab(t.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === t.id
                  ? 'bg-forest text-limeElectric'
                  : 'text-charcoal/75 hover:text-forest'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => onNavigate('marketplace')}
          className="text-sm font-semibold text-emeraldRich hover:underline inline-flex items-center gap-1"
        >
          <span>Open Full Marketplace Filters</span>
          <Icon name="arrowRight" className="w-4 h-4" />
        </button>
      </div>

      {activeTab === 'offers' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {['all', 'pending', 'accepted', 'rejected'].map((st) => (
              <button
                key={st}
                onClick={() => setOfferFilter(st)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold capitalize transition ${
                  offerFilter === st
                    ? 'bg-emeraldRich text-cream'
                    : 'bg-white/80 text-forest border border-forest/10 hover:bg-sageSoft'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {filteredOffers.length === 0 ? (
            <div className="rounded-2xl bg-white/80 border border-forest/10 p-10 text-center">
              <p className="font-display font-bold text-lg text-forest">No offers in this status</p>
              <p className="text-xs text-charcoal/70 mt-1">
                Switch to &quot;Browse Lots&quot; and submit a purchase offer on any crop.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredOffers.map((offer) => {
                const crop = crops.find((c) => c.id === offer.cropId);
                const farmer = getFarmer(offer.farmerId);
                const dealTotal = Number(offer.quantity) * Number(offer.offeredPricePerUnit);
                return (
                  <div
                    key={offer.id}
                    className="rounded-2xl bg-white/85 border border-forest/10 p-5 shadow-card flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="text-[11px] text-charcoal/60">
                            Submitted {offer.createdAt}
                          </span>
                          <h3 className="font-display font-bold text-lg text-forest mt-0.5">
                            {crop ? crop.name : 'Crop Listing'}
                          </h3>
                          <button
                            onClick={() => onSelectFarmer(farmer.id)}
                            className="text-xs text-emeraldRich font-semibold hover:underline mt-0.5"
                          >
                            Farmer: {farmer.name} ({farmer.city})
                          </button>
                        </div>
                        <StatusBadge status={offer.status} />
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2 p-3 rounded-xl bg-cream border border-forest/10 text-xs">
                        <div>
                          <p className="text-charcoal/60">Quantity</p>
                          <p className="font-bold text-forest tabular-nums">
                            {offer.quantity} {offer.unit}
                          </p>
                        </div>
                        <div>
                          <p className="text-charcoal/60">Offer Rate</p>
                          <p className="font-bold text-emeraldRich tabular-nums">
                            {formatPKR(offer.offeredPricePerUnit)}
                          </p>
                        </div>
                        <div>
                          <p className="text-charcoal/60">Total Value</p>
                          <p className="font-bold text-forest tabular-nums">
                            {formatPKR(dealTotal)}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-charcoal/70 mt-3">
                        <strong>Buyer:</strong> {offer.buyerName} ({offer.buyerCompany}) — Delivery to{' '}
                        {offer.buyerCity}
                      </p>
                      {offer.notes && (
                        <p className="text-xs text-charcoal/65 mt-1 italic">
                          &quot;{offer.notes}&quot;
                        </p>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-forest/10 flex items-center justify-between">
                      {crop && (
                        <button
                          onClick={() => onSelectCrop(crop.id)}
                          className="text-xs font-bold text-forest hover:text-emeraldRich"
                        >
                          Inspect Crop Lot
                        </button>
                      )}
                      {offer.status === 'pending' && (
                        <button
                          onClick={() => onWithdrawOffer(offer.id)}
                          className="text-xs font-semibold text-red-600 hover:underline"
                        >
                          Withdraw Offer
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeTab === 'browse' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-white/80 p-4 rounded-2xl border border-forest/10">
            <div className="sm:col-span-6 relative">
              <Icon
                name="search"
                className="w-4 h-4 text-charcoal/50 absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search crop, category, or farmer name..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none"
              />
            </div>
            <select
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="sm:col-span-3 px-4 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <select
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className="sm:col-span-3 px-4 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm"
            >
              <option value="All">All Cities</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {quickBrowseCrops.length === 0 ? (
            <div className="rounded-2xl bg-white/80 border border-forest/10 p-10 text-center">
              <p className="font-display font-bold text-lg text-forest">No matching lots found</p>
              <button
                onClick={() => {
                  setSearchText('');
                  setSearchCategory('All');
                  setSearchCity('All');
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-forest text-limeElectric text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quickBrowseCrops.map((crop) => (
                <CropCard
                  key={crop.id}
                  crop={crop}
                  farmer={getFarmer(crop.farmerId)}
                  isFav={favourites.includes(crop.id)}
                  onToggleFav={() => onToggleFav(crop.id)}
                  onSelectCrop={() => onSelectCrop(crop.id)}
                  onSelectFarmer={() => onSelectFarmer(crop.farmerId)}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'saved' &&
        (savedCrops.length === 0 ? (
          <div className="rounded-2xl bg-white/80 border border-forest/10 p-10 text-center">
            <p className="font-display font-bold text-lg text-forest">No saved crop lots yet</p>
            <p className="text-xs text-charcoal/70 mt-1">
              Tap the heart icon on any marketplace listing to bookmark it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedCrops.map((crop) => (
              <CropCard
                key={crop.id}
                crop={crop}
                farmer={getFarmer(crop.farmerId)}
                isFav={true}
                onToggleFav={() => onToggleFav(crop.id)}
                onSelectCrop={() => onSelectCrop(crop.id)}
                onSelectFarmer={() => onSelectFarmer(crop.farmerId)}
              />
            ))}
          </div>
        ))}
    </div>
  );
};
