import React, { useMemo, useState } from 'react';
import { CATEGORIES, CITIES } from '../data/demoData';
import type { Crop, Farmer } from '../types';
import { getPerKgPrice } from '../utils/helpers';
import { Icon } from './Icon';
import { CropCard } from './SharedUI';

interface MarketplaceViewProps {
  crops: Crop[];
  farmers: Farmer[];
  favourites: string[];
  onToggleFav: (cropId: string) => void;
  onSelectCrop: (cropId: string) => void;
  onSelectFarmer: (farmerId: string) => void;
  onGoToList: () => void;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  crops,
  farmers,
  favourites,
  onToggleFav,
  onSelectCrop,
  onSelectFarmer,
  onGoToList,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [city, setCity] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [onlyFavs, setOnlyFavs] = useState(false);

  const getFarmer = (id: string) => farmers.find((f) => f.id === id) || farmers[0];

  const filteredCrops = useMemo(() => {
    let list = crops.filter((c) => {
      const farmer = getFarmer(c.farmerId);
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        farmer.name.toLowerCase().includes(q);
      const matchCat = category === 'All' || c.category === category;
      const matchCity = city === 'All' || c.city === city;
      const matchFav = !onlyFavs || favourites.includes(c.id);
      return matchSearch && matchCat && matchCity && matchFav;
    });

    list = [...list].sort((a, b) => {
      const priceA = getPerKgPrice(a.pricePerUnit, a.unit);
      const priceB = getPerKgPrice(b.pricePerUnit, b.unit);
      if (sortBy === 'price-asc') return priceA - priceB;
      if (sortBy === 'price-desc') return priceB - priceA;
      return (Date.parse(b.harvestDate) || 0) - (Date.parse(a.harvestDate) || 0);
    });
    return list;
  }, [crops, farmers, search, category, city, sortBy, onlyFavs, favourites]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emeraldRich">
            <Icon name="market" className="w-3.5 h-3.5" />
            Live Interactive Demo Marketplace
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-forest mt-1">
            Agricultural Crop Marketplace
          </h1>
          <p className="text-sm text-charcoal/70 mt-1">
            Sample crop listings across Pakistan priced in PKR. Click any listing to view details or submit a purchase offer.
          </p>
        </div>
        <button
          onClick={onGoToList}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-forest text-limeElectric font-bold text-sm hover:bg-emeraldRich transition shadow-card self-start md:self-auto"
        >
          <Icon name="plus" className="w-4 h-4" />
          <span>List Your Crop</span>
        </button>
      </div>

      <div className="rounded-2xl bg-white/80 border border-forest/10 p-4 sm:p-5 shadow-card mb-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Icon
              name="search"
              className="w-4 h-4 text-charcoal/50 absolute left-3.5 top-1/2 -translate-y-1/2"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search crops, varieties, or farmer names..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
            />
          </div>
          <div className="md:col-span-3">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
            >
              <option value="All">All Pakistani Cities</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
            >
              <option value="newest">Newest Harvest</option>
              <option value="price-asc">Price: Low to High (PKR/kg)</option>
              <option value="price-desc">Price: High to Low (PKR/kg)</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <button
              onClick={() => setOnlyFavs(!onlyFavs)}
              className={`w-full py-2.5 px-3 rounded-xl text-sm font-semibold border flex items-center justify-center gap-1.5 transition ${
                onlyFavs
                  ? 'bg-forest text-limeElectric border-forest'
                  : 'bg-cream text-forest border-forest/15 hover:bg-sageSoft'
              }`}
            >
              <Icon name={onlyFavs ? 'heartFill' : 'heart'} className="w-4 h-4" />
              <span>Saved ({favourites.length})</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                category === cat
                  ? 'bg-forest text-limeElectric shadow-sm'
                  : 'bg-sageSoft/70 text-forest hover:bg-sageSoft'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-charcoal/70 mb-4 px-1">
        <span>
          Showing <strong className="text-forest">{filteredCrops.length}</strong> sample crop listing(s)
        </span>
        {(search || category !== 'All' || city !== 'All' || onlyFavs) && (
          <button
            onClick={() => {
              setSearch('');
              setCategory('All');
              setCity('All');
              setOnlyFavs(false);
            }}
            className="text-emeraldRich font-semibold hover:underline"
          >
            Reset all filters
          </button>
        )}
      </div>

      {filteredCrops.length === 0 ? (
        <div className="rounded-3xl bg-white/75 border border-forest/10 p-12 text-center shadow-card">
          <div className="w-12 h-12 rounded-2xl bg-sageSoft text-forest flex items-center justify-center mx-auto mb-4">
            <Icon name="search" className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-xl text-forest">
            No matching crop listings found
          </h3>
          <p className="text-sm text-charcoal/70 mt-1 max-w-md mx-auto">
            Try clearing your city or category filters, or publish a new crop lot to the demo marketplace.
          </p>
          <button
            onClick={() => {
              setSearch('');
              setCategory('All');
              setCity('All');
              setOnlyFavs(false);
            }}
            className="mt-5 px-5 py-2.5 rounded-xl bg-forest text-limeElectric text-sm font-bold"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCrops.map((crop) => (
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
  );
};
