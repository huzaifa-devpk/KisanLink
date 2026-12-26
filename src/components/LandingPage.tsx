import React from 'react';
import { CATEGORIES, HERO_IMAGE } from '../data/demoData';
import type { AppView, BuyerTab, Crop, Farmer, Offer } from '../types';
import { Icon } from './Icon';
import { AnimatedStat, CropCard, SmartImage } from './SharedUI';

interface LandingPageProps {
  crops: Crop[];
  farmers: Farmer[];
  offers: Offer[];
  favourites: string[];
  onToggleFav: (cropId: string) => void;
  onSelectCrop: (cropId: string) => void;
  onSelectFarmer: (farmerId: string) => void;
  onNavigate: (view: AppView, options?: { preserveEdit?: boolean; buyerTab?: BuyerTab }) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  crops,
  farmers,
  offers,
  favourites,
  onToggleFav,
  onSelectCrop,
  onSelectFarmer,
  onNavigate,
}) => {
  const featuredCrops = crops.slice(0, 3);
  const getFarmer = (id: string) => farmers.find((f) => f.id === id) || farmers[0];

  return (
    <div>
      <section className="relative bg-forest text-cream overflow-hidden">
        <div className="absolute inset-0">
          <SmartImage
            src={HERO_IMAGE}
            alt="Golden wheat agricultural landscape in Pakistan"
            fallbackLabel="Pakistan Agriculture"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/90 to-forest/55" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emeraldRich/40 border border-limeElectric/30 text-limeElectric text-xs font-semibold tracking-wide mb-6">
              <span className="w-2 h-2 rounded-full bg-limeElectric animate-pulse" />
              <span>SMART AGRITECH INFRASTRUCTURE • SAMPLE PROTOTYPE</span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-cream">
              Connecting Pakistan&apos;s Farmers to Better Markets.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-sage max-w-2xl leading-relaxed">
              KisanLink removes opaque middleman layers by linking growers across Punjab and Potohar directly with mills, exporters, and wholesale buyers—with transparent PKR offers, net transport calculators, and bilingual AI listing guidance.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => onNavigate('marketplace')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-limeElectric text-forest font-display font-bold text-sm sm:text-base hover:brightness-95 transition shadow-card"
              >
                <span>Explore Marketplace</span>
                <Icon name="arrowRight" className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('list-crop')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-cream border border-white/20 font-display font-semibold text-sm sm:text-base transition"
              >
                <Icon name="plus" className="w-4 h-4 text-limeElectric" />
                <span>Join as a Farmer</span>
              </button>
            </div>
          </div>

          <div className="mt-14 pt-8 border-t border-white/15">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-limeElectric">
                Platform Snapshot (Sample Demonstration Data)
              </span>
              <span className="text-[11px] text-sage hidden sm:inline">
                Live-synced with your active demo listings &amp; offers
              </span>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs text-sage">Farmers Registered (Sample)</p>
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-limeElectric mt-1">
                  <AnimatedStat target={1420} suffix="+" />
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs text-sage">Active Crop Listings (Demo)</p>
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-cream mt-1">
                  <AnimatedStat target={crops.length} />
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs text-sage">Buyer Connections (Sample)</p>
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-limeElectric mt-1">
                  <AnimatedStat target={3890 + offers.length} suffix="+" />
                </p>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 backdrop-blur-sm">
                <p className="text-xs text-sage">Crops Available</p>
                <p className="font-display font-extrabold text-2xl sm:text-3xl text-cream mt-1">
                  <AnimatedStat target={CATEGORIES.length} suffix=" Categories" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emeraldRich">
              Sample Marketplace Lots
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-forest mt-1">
              Featured Harvest Listings
            </h2>
          </div>
          <button
            onClick={() => onNavigate('marketplace')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-emeraldRich hover:text-forest"
          >
            <span>View all {crops.length} listings</span>
            <Icon name="arrowRight" className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCrops.map((crop) => (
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
      </section>

      <section className="bg-sageSoft/70 border-y border-forest/10 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-emeraldRich">
              Transparent Workflow
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-forest mt-1">
              How KisanLink Works
            </h2>
            <p className="text-sm text-charcoal/75 mt-2">
              Built around practical Pakistani mandi realities—from 40 kg Maund conversions to freight planning before accepting an offer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: '01',
                icon: 'upload',
                title: 'Farmers List Verified Lots',
                desc: 'Add crop type, quantity in kg or tonnes, asking price in PKR, harvest date, quality grade, and field photos—with optional AI description help.',
              },
              {
                step: '02',
                icon: 'buyer',
                title: 'Buyers Submit Direct Offers',
                desc: 'Flour mills, ginning factories, and wholesalers filter by city and crop, review farmer history, and send transparent PKR offers.',
              },
              {
                step: '03',
                icon: 'truck',
                title: 'Calculate Net Return & Dispatch',
                desc: 'Farmers evaluate offers alongside transport and mandi expenses in our calculator before accepting or declining directly in their dashboard.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-cream rounded-2xl p-6 border border-forest/10 shadow-card"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-forest text-limeElectric flex items-center justify-center">
                    <Icon name={item.icon} className="w-5 h-5" />
                  </div>
                  <span className="font-display font-extrabold text-2xl text-forest/20">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-forest">{item.title}</h3>
                <p className="text-sm text-charcoal/75 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-forest text-cream p-8 shadow-elevated">
            <span className="inline-block px-3 py-1 rounded-full bg-limeElectric text-forest text-xs font-bold uppercase tracking-wider">
              For Pakistani Farmers
            </span>
            <h3 className="font-display font-extrabold text-2xl mt-4">
              Keep More Value From Every Harvest
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-cream/90">
              {[
                'Publish crop lots in minutes with English & Urdu AI listing guidance.',
                'Compare competing buyer offers side-by-side inside your Farmer Dashboard.',
                'Calculate net farm-gate income after deducting freight and mandi costs.',
                'Build a digital reputation profile showcasing completed sales and quality grades.',
              ].map((text, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 p-1 rounded-full bg-limeElectric/20 text-limeElectric">
                    <Icon name="check" className="w-3.5 h-3.5" />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onNavigate('dashboard')}
              className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-limeElectric text-forest font-bold text-sm hover:brightness-95 transition"
            >
              <span>Open Farmer Dashboard</span>
              <Icon name="arrowRight" className="w-4 h-4" />
            </button>
          </div>

          <div className="rounded-3xl bg-white/75 border border-forest/10 p-8 shadow-card">
            <span className="inline-block px-3 py-1 rounded-full bg-emeraldRich/15 text-emeraldRich text-xs font-bold uppercase tracking-wider">
              For Commercial Buyers
            </span>
            <h3 className="font-display font-extrabold text-2xl text-forest mt-4">
              Source Directly at Farm-Gate Clarity
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-charcoal/85">
              {[
                'Filter available Wheat, Basmati Rice, Cotton, Maize, Sugarcane & Produce by city.',
                'Inspect harvest dates, quality grades, and grower profiles before making an offer.',
                'Track every pending, accepted, and rejected purchase offer in one Buyer Portal.',
                'Save priority lots and coordinate regional freight across Punjab and Potohar.',
              ].map((text, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 p-1 rounded-full bg-emeraldRich/15 text-emeraldRich">
                    <Icon name="check" className="w-3.5 h-3.5" />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => onNavigate('buyer', { buyerTab: 'offers' })}
              className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-forest text-cream font-bold text-sm hover:bg-emeraldRich transition"
            >
              <span>Enter Buyer Portal</span>
              <Icon name="arrowRight" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emeraldRich">
              Community Voices (Demo Profiles)
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-forest mt-1">
              Designed for Real Pakistani Agri Workflows
            </h2>
          </div>
          <span className="text-xs text-charcoal/60">
            Fictional demonstration testimonials for buildathon showcase
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Chaudhry Tariq Mahmood',
              role: 'Wheat & Mango Grower • Multan',
              quote:
                'Knowing our exact net PKR return after truck freight helps us decide immediately whether an offer from Lahore makes sense.',
            },
            {
              name: 'Hamza Alvi',
              role: 'Procurement Lead, Crescent Flour • Lahore',
              quote:
                'Filtering milling wheat lots by harvest date and city saves days of phone calls across district mandis.',
            },
            {
              name: 'Sardar Bilal Ahmed',
              role: 'Hybrid Maize Producer • Sahiwal',
              quote:
                'Having Urdu guidance in the AI Assistant makes writing clean grain descriptions straightforward for our farm team.',
            },
          ].map((t, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white/75 border border-forest/10 p-6 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sageSoft text-forest">
                    Demo Profile
                  </span>
                  <Icon name="shield" className="w-4 h-4 text-emeraldRich" />
                </div>
                <p className="text-sm text-charcoal/85 leading-relaxed">&quot;{t.quote}&quot;</p>
              </div>
              <div className="mt-5 pt-4 border-t border-forest/10">
                <p className="font-display font-bold text-sm text-forest">{t.name}</p>
                <p className="text-xs text-charcoal/65">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
