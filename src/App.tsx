import React, { useEffect, useState } from 'react';
import { AiAssistantView } from './components/AiAssistantView';
import { BuyerPortalView } from './components/BuyerPortalView';
import { CropDetailModal } from './components/CropDetailModal';
import { FarmerDashboardView } from './components/FarmerDashboardView';
import { FarmerProfileModal } from './components/FarmerProfileModal';
import { Icon } from './components/Icon';
import { LandingPage } from './components/LandingPage';
import { ListCropView } from './components/ListCropView';
import { MarketplaceView } from './components/MarketplaceView';
import { PriceTransportCalculatorView } from './components/PriceTransportCalculatorView';
import { ToastBanner } from './components/SharedUI';
import { INITIAL_CROPS, INITIAL_FARMERS, INITIAL_OFFERS } from './data/demoData';
import type { AppView, BuyerTab, Crop, Inquiry, Offer, OfferStatus, ToastState } from './types';
import { formatPKR, loadStorage, saveStorage } from './utils/helpers';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [buyerTab, setBuyerTab] = useState<BuyerTab>('offers');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [crops, setCrops] = useState<Crop[]>(() =>
    loadStorage<Crop[]>('kisanlink_v1_crops', INITIAL_CROPS)
  );
  const [offers, setOffers] = useState<Offer[]>(() =>
    loadStorage<Offer[]>('kisanlink_v1_offers', INITIAL_OFFERS)
  );
  const [favourites, setFavourites] = useState<string[]>(() =>
    loadStorage<string[]>('kisanlink_v1_favs', ['c1', 'c7'])
  );
  const [inquiries, setInquiries] = useState<Inquiry[]>(() =>
    loadStorage<Inquiry[]>('kisanlink_v1_inquiries', [])
  );
  const [activeFarmerId, setActiveFarmerId] = useState<string>(() =>
    loadStorage<string>('kisanlink_v1_active_farmer', 'f1')
  );

  const [selectedCropId, setSelectedCropId] = useState<string | null>(null);
  const [selectedFarmerId, setSelectedFarmerId] = useState<string | null>(null);
  const [editingCropId, setEditingCropId] = useState<string | null>(null);
  const [prefilledCalcCropId, setPrefilledCalcCropId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => saveStorage('kisanlink_v1_crops', crops), [crops]);
  useEffect(() => saveStorage('kisanlink_v1_offers', offers), [offers]);
  useEffect(() => saveStorage('kisanlink_v1_favs', favourites), [favourites]);
  useEffect(() => saveStorage('kisanlink_v1_inquiries', inquiries), [inquiries]);
  useEffect(() => saveStorage('kisanlink_v1_active_farmer', activeFarmerId), [activeFarmerId]);

  const notify = (title: string, message = '', type: 'success' | 'error' = 'success') => {
    setToast({ title, message, type });
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(t);
  }, [toast]);

  const navigate = (
    nextView: AppView,
    options: { preserveEdit?: boolean; buyerTab?: BuyerTab } = {}
  ) => {
    if (nextView === 'list-crop' && !options.preserveEdit) {
      setEditingCropId(null);
    }
    if (nextView === 'buyer' && options.buyerTab) {
      setBuyerTab(options.buyerTab);
    }
    setView(nextView);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartEditCrop = (cropId: string) => {
    setEditingCropId(cropId);
    navigate('list-crop', { preserveEdit: true });
  };

  const toggleFavourite = (cropId: string) => {
    setFavourites((prev) => {
      const exists = prev.includes(cropId);
      const next = exists ? prev.filter((id) => id !== cropId) : [...prev, cropId];
      notify(
        exists ? 'Removed from Favourites' : 'Saved to Favourites',
        exists
          ? 'Listing removed from your saved shortlist.'
          : 'You can inspect saved lots in Marketplace or Buyer Portal.'
      );
      return next;
    });
  };

  const getFarmer = (farmerId: string) =>
    INITIAL_FARMERS.find((f) => f.id === farmerId) || INITIAL_FARMERS[0];

  const handleCreateOrUpdateCrop = (payload: Omit<Crop, 'id'>) => {
    if (editingCropId) {
      setCrops((prev) => prev.map((c) => (c.id === editingCropId ? { ...c, ...payload } : c)));
      notify('Crop Listing Updated', `${payload.name} changes are live in the marketplace.`);
      setEditingCropId(null);
    } else {
      const chosenFarmerId = payload.farmerId || activeFarmerId;
      const newCrop: Crop = {
        ...payload,
        id: `c_${Date.now()}`,
        farmerId: chosenFarmerId,
      };
      setCrops((prev) => [newCrop, ...prev]);
      setActiveFarmerId(chosenFarmerId);
      notify(
        'Crop Listed Successfully',
        `${payload.name} is now visible in the KisanLink Marketplace.`
      );
    }
    navigate('marketplace');
  };

  const handleDeleteCrop = (cropId: string) => {
    const target = crops.find((c) => c.id === cropId);
    setCrops((prev) => prev.filter((c) => c.id !== cropId));
    setOffers((prev) => prev.filter((o) => o.cropId !== cropId));
    setFavourites((prev) => prev.filter((id) => id !== cropId));
    if (editingCropId === cropId) setEditingCropId(null);
    if (selectedCropId === cropId) setSelectedCropId(null);
    notify('Listing Deleted', target ? `${target.name} has been removed.` : 'Listing removed.');
  };

  const handleSubmitOffer = (offerData: Omit<Offer, 'id' | 'status' | 'createdAt'>) => {
    const newOffer: Offer = {
      ...offerData,
      id: `o_${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setOffers((prev) => [newOffer, ...prev]);
    notify(
      'Purchase Offer Sent',
      `Your offer of ${formatPKR(offerData.offeredPricePerUnit)}/${offerData.unit} has been sent to the farmer.`
    );
  };

  const handleUpdateOfferStatus = (offerId: string, status: OfferStatus) => {
    setOffers((prev) => prev.map((o) => (o.id === offerId ? { ...o, status } : o)));
    notify(
      status === 'accepted' ? 'Offer Accepted' : 'Offer Declined',
      status === 'accepted'
        ? 'Dashboard metrics and Buyer Portal status have been updated.'
        : 'The buyer has been notified in the Buyer Portal.'
    );
  };

  const handleWithdrawOffer = (offerId: string) => {
    setOffers((prev) => prev.filter((o) => o.id !== offerId));
    notify('Offer Withdrawn', 'Your pending offer was removed.');
  };

  const handleSendInquiry = (
    farmerId: string,
    inquiry: { senderName: string; message: string }
  ) => {
    setInquiries((prev) => [
      {
        ...inquiry,
        id: `inq_${Date.now()}`,
        farmerId,
        date: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    notify('Inquiry Sent', 'Your direct message has been saved for this demo farmer profile.');
  };

  const handleResetDemo = () => {
    setCrops(INITIAL_CROPS);
    setOffers(INITIAL_OFFERS);
    setFavourites(['c1', 'c7']);
    setInquiries([]);
    setActiveFarmerId('f1');
    setEditingCropId(null);
    setSelectedCropId(null);
    notify(
      'Demo Data Restored',
      'All listings, offers, and dashboard metrics reset to initial sample state.'
    );
  };

  const selectedCrop = crops.find((c) => c.id === selectedCropId) || null;
  const selectedFarmer = INITIAL_FARMERS.find((f) => f.id === selectedFarmerId) || null;
  const editingCrop = crops.find((c) => c.id === editingCropId) || null;

  const navItems: { id: AppView; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: 'sprout' },
    { id: 'marketplace', label: 'Marketplace', icon: 'market' },
    { id: 'dashboard', label: 'Farmer Dashboard', icon: 'dashboard' },
    { id: 'list-crop', label: 'List Crop', icon: 'plus' },
    { id: 'buyer', label: 'Buyer Portal', icon: 'buyer' },
    { id: 'calculator', label: 'Calculator', icon: 'calculator' },
    { id: 'ai', label: 'AI Assistant', icon: 'sparkles' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal">
      <header className="sticky top-0 z-40 bg-forest/95 backdrop-blur-md text-cream border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px]">
            <button
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-limeElectric text-forest flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <Icon name="sprout" className="w-5 h-5" strokeWidth={2.1} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-extrabold text-lg tracking-tight text-cream">
                    KisanLink
                  </span>
                  <span className="hidden sm:inline-block text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emeraldRich/60 text-limeElectric border border-limeElectric/20">
                    Demo Prototype
                  </span>
                </div>
                <p className="text-[11px] text-sage leading-none mt-0.5">
                  Pakistan Smart Agri Marketplace
                </p>
              </div>
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => {
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                      active
                        ? 'bg-limeElectric text-forest font-semibold shadow-sm'
                        : 'text-cream/85 hover:text-cream hover:bg-white/10'
                    }`}
                  >
                    <Icon name={item.icon} className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('buyer', { buyerTab: 'saved' })}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-medium text-cream border border-white/10 transition"
                title="View Saved Listings"
              >
                <Icon name="heartFill" className="w-3.5 h-3.5 text-limeElectric" />
                <span>Saved ({favourites.length})</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl bg-white/10 text-cream hover:bg-white/15"
                aria-label="Toggle Menu"
              >
                <Icon name={mobileMenuOpen ? 'x' : 'menu'} className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-forest border-t border-white/10 px-4 py-3 space-y-1 animate-fade-up">
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                    active
                      ? 'bg-limeElectric text-forest font-semibold'
                      : 'text-cream/90 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name={item.icon} className="w-4 h-4" />
                    {item.label}
                  </span>
                  <Icon name="arrowRight" className="w-4 h-4 opacity-60" />
                </button>
              );
            })}
            <button
              onClick={() => navigate('buyer', { buyerTab: 'saved' })}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-limeElectric hover:bg-white/10"
            >
              <span className="flex items-center gap-2.5">
                <Icon name="heartFill" className="w-4 h-4" />
                Saved Crops ({favourites.length})
              </span>
              <Icon name="arrowRight" className="w-4 h-4 opacity-60" />
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {view === 'home' && (
          <LandingPage
            crops={crops}
            farmers={INITIAL_FARMERS}
            offers={offers}
            favourites={favourites}
            onToggleFav={toggleFavourite}
            onSelectCrop={(id) => setSelectedCropId(id)}
            onSelectFarmer={(id) => setSelectedFarmerId(id)}
            onNavigate={navigate}
          />
        )}

        {view === 'marketplace' && (
          <MarketplaceView
            crops={crops}
            farmers={INITIAL_FARMERS}
            favourites={favourites}
            onToggleFav={toggleFavourite}
            onSelectCrop={(id) => setSelectedCropId(id)}
            onSelectFarmer={(id) => setSelectedFarmerId(id)}
            onGoToList={() => navigate('list-crop')}
          />
        )}

        {view === 'dashboard' && (
          <FarmerDashboardView
            crops={crops}
            offers={offers}
            farmers={INITIAL_FARMERS}
            activeFarmerId={activeFarmerId}
            onChangeFarmer={setActiveFarmerId}
            onEditCrop={handleStartEditCrop}
            onDeleteCrop={handleDeleteCrop}
            onUpdateOfferStatus={handleUpdateOfferStatus}
            onGoToList={() => navigate('list-crop')}
            onSelectFarmer={(id) => setSelectedFarmerId(id)}
            onResetDemo={handleResetDemo}
          />
        )}

        {view === 'list-crop' && (
          <ListCropView
            farmers={INITIAL_FARMERS}
            activeFarmerId={activeFarmerId}
            editingCrop={editingCrop}
            onCancelEdit={() => {
              setEditingCropId(null);
              navigate('dashboard');
            }}
            onSubmitCrop={handleCreateOrUpdateCrop}
            onNotify={notify}
          />
        )}

        {view === 'buyer' && (
          <BuyerPortalView
            crops={crops}
            offers={offers}
            farmers={INITIAL_FARMERS}
            favourites={favourites}
            activeTab={buyerTab}
            onChangeTab={setBuyerTab}
            onToggleFav={toggleFavourite}
            onSelectCrop={(id) => setSelectedCropId(id)}
            onSelectFarmer={(id) => setSelectedFarmerId(id)}
            onWithdrawOffer={handleWithdrawOffer}
            onNavigate={navigate}
          />
        )}

        {view === 'calculator' && (
          <PriceTransportCalculatorView
            crops={crops}
            prefilledCropId={prefilledCalcCropId}
            onClearPrefill={() => setPrefilledCalcCropId(null)}
          />
        )}

        {view === 'ai' && <AiAssistantView onNotify={notify} />}
      </main>

      <footer className="bg-forest text-cream border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-limeElectric text-forest flex items-center justify-center">
                  <Icon name="sprout" className="w-5 h-5" />
                </div>
                <span className="font-display font-extrabold text-xl">KisanLink</span>
              </div>
              <p className="text-sage text-sm mt-3 max-w-md leading-relaxed">
                A smart agricultural marketplace prototype engineered to connect Pakistani growers in Lahore, Multan, Faisalabad, Bahawalpur, Sahiwal, and Rawalpindi directly with verified commercial buyers.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-sage">
                <Icon name="info" className="w-3.5 h-3.5 text-limeElectric shrink-0" />
                <span>
                  Demonstration prototype: All profiles, prices in PKR, and metrics are sample demo data.
                </span>
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-limeElectric mb-3">
                Platform
              </h4>
              <ul className="space-y-2 text-sm text-sage">
                <li>
                  <button
                    onClick={() => navigate('marketplace')}
                    className="hover:text-cream transition"
                  >
                    Explore Marketplace
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('dashboard')}
                    className="hover:text-cream transition"
                  >
                    Farmer Dashboard
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('list-crop')}
                    className="hover:text-cream transition"
                  >
                    List Your Crop
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('buyer', { buyerTab: 'offers' })}
                    className="hover:text-cream transition"
                  >
                    Buyer Portal
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate('calculator')}
                    className="hover:text-cream transition"
                  >
                    Transport Calculator
                  </button>
                </li>
                <li>
                  <button onClick={() => navigate('ai')} className="hover:text-cream transition">
                    AI Agri Assistant
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-sm uppercase tracking-wider text-limeElectric mb-3">
                Regional Hubs &amp; Contact
              </h4>
              <ul className="space-y-2 text-sm text-sage">
                <li>Lahore • Multan • Faisalabad</li>
                <li>Bahawalpur • Sahiwal • Rawalpindi</li>
                <li className="pt-2 text-cream">hello@kisanlink.demo</li>
                <li>+92 (300) 000-DEMO</li>
                <li className="pt-2">
                  <button
                    onClick={handleResetDemo}
                    className="inline-flex items-center gap-1.5 text-xs text-limeElectric hover:underline"
                  >
                    <Icon name="refresh" className="w-3.5 h-3.5" />
                    Reset Sample Demo Data
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sage">
            <p>© 2026 KisanLink AgriTech Prototype. Built for transparent Pakistani agricultural trade.</p>
            <p>Currency: PKR • Demo Data Mode Active</p>
          </div>
        </div>
      </footer>

      {selectedCrop && (
        <CropDetailModal
          crop={selectedCrop}
          farmer={getFarmer(selectedCrop.farmerId)}
          isFav={favourites.includes(selectedCrop.id)}
          onToggleFav={() => toggleFavourite(selectedCrop.id)}
          onClose={() => setSelectedCropId(null)}
          onOpenFarmer={(fid) => {
            setSelectedCropId(null);
            setSelectedFarmerId(fid);
          }}
          onOpenCalculator={(cid) => {
            setSelectedCropId(null);
            setPrefilledCalcCropId(cid);
            navigate('calculator');
          }}
          onSubmitOffer={handleSubmitOffer}
        />
      )}

      {selectedFarmer && (
        <FarmerProfileModal
          farmer={selectedFarmer}
          farmerCrops={crops.filter((c) => c.farmerId === selectedFarmer.id)}
          farmerInquiries={inquiries.filter((i) => i.farmerId === selectedFarmer.id)}
          onClose={() => setSelectedFarmerId(null)}
          onSelectCrop={(cid) => {
            setSelectedFarmerId(null);
            setSelectedCropId(cid);
          }}
          onSendInquiry={(payload) => handleSendInquiry(selectedFarmer.id, payload)}
        />
      )}

      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
