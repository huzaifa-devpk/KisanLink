import React, { useEffect, useState } from 'react';
import type { Crop, Farmer, OfferStatus, ToastState } from '../types';
import { formatPKR, generateFallbackSvg, getPerKgPrice } from '../utils/helpers';
import { Icon } from './Icon';

interface SmartImageProps {
  src?: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  fallbackLabel,
  className = '',
}) => {
  const [imgSrc, setImgSrc] = useState(src || generateFallbackSvg(fallbackLabel || alt));

  useEffect(() => {
    setImgSrc(src || generateFallbackSvg(fallbackLabel || alt));
  }, [src, fallbackLabel, alt]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => {
        if (!imgSrc.startsWith('data:image/svg')) {
          setImgSrc(generateFallbackSvg(fallbackLabel || alt));
        }
      }}
    />
  );
};

interface AnimatedStatProps {
  target: number;
  suffix?: string;
}

export const AnimatedStat: React.FC<AnimatedStatProps> = ({ target, suffix = '' }) => {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const start = 0;
    const duration = 900;
    const startTime = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(start + (target - start) * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span className="tabular-nums">
      {val.toLocaleString('en-PK')}
      {suffix}
    </span>
  );
};

interface ToastBannerProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

export const ToastBanner: React.FC<ToastBannerProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;
  const isError = toast.type === 'error';

  return (
    <div className="fixed bottom-5 right-5 z-50 max-w-md animate-fade-up">
      <div
        className={`flex items-start gap-3 px-4 py-3.5 rounded-2xl shadow-elevated border ${
          isError
            ? 'bg-red-950 text-cream border-red-700'
            : 'bg-forest text-cream border-emeraldRich'
        }`}
      >
        <div
          className={`mt-0.5 p-1 rounded-full ${
            isError ? 'bg-red-500/20 text-red-300' : 'bg-limeElectric/20 text-limeElectric'
          }`}
        >
          <Icon name={isError ? 'info' : 'check'} className="w-4 h-4" />
        </div>
        <div className="flex-1 text-sm">
          <p className="font-semibold">{toast.title}</p>
          {toast.message && <p className="text-sage text-xs mt-0.5">{toast.message}</p>}
        </div>
        <button
          onClick={onDismiss}
          className="text-sage hover:text-cream p-1"
          aria-label="Close notification"
        >
          <Icon name="x" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export const StatusBadge: React.FC<{ status: OfferStatus }> = ({ status }) => {
  if (status === 'accepted') {
    return (
      <span className="px-2.5 py-0.5 rounded-full bg-emeraldRich/15 text-emeraldRich text-[11px] font-bold uppercase">
        Accepted
      </span>
    );
  }
  if (status === 'rejected') {
    return (
      <span className="px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-[11px] font-bold uppercase">
        Rejected
      </span>
    );
  }
  return (
    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold uppercase">
      Pending
    </span>
  );
};

interface CropCardProps {
  crop: Crop;
  farmer: Farmer;
  isFav: boolean;
  onToggleFav: () => void;
  onSelectCrop: () => void;
  onSelectFarmer: () => void;
}

export const CropCard: React.FC<CropCardProps> = ({
  crop,
  farmer,
  isFav,
  onToggleFav,
  onSelectCrop,
  onSelectFarmer,
}) => {
  const perKg = getPerKgPrice(crop.pricePerUnit, crop.unit);

  return (
    <article className="group rounded-2xl bg-white/85 border border-forest/10 shadow-card hover:shadow-elevated transition-all overflow-hidden flex flex-col">
      <div
        onClick={onSelectCrop}
        className="relative h-48 overflow-hidden bg-forest/10 cursor-pointer"
      >
        <SmartImage
          src={crop.image}
          alt={crop.name}
          fallbackLabel={crop.category}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-forest/90 text-limeElectric text-[11px] font-bold">
            {crop.category}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-cream/95 text-forest text-[11px] font-semibold">
            {crop.quality}
          </span>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleFav();
          }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition ${
            isFav ? 'bg-limeElectric text-forest' : 'bg-forest/65 text-cream hover:bg-forest'
          }`}
          aria-label="Toggle favourite"
        >
          <Icon name={isFav ? 'heartFill' : 'heart'} className="w-4 h-4" />
        </button>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-cream text-xs">
          <span className="inline-flex items-center gap-1 font-medium">
            <Icon name="mapPin" className="w-3.5 h-3.5 text-limeElectric" />
            {crop.city}
          </span>
          <span className="inline-flex items-center gap-1 text-cream/90">
            <Icon name="calendar" className="w-3.5 h-3.5 text-limeElectric" />
            {crop.harvestDate}
          </span>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3
            onClick={onSelectCrop}
            className="font-display font-bold text-lg text-forest leading-snug cursor-pointer hover:text-emeraldRich transition"
          >
            {crop.name}
          </h3>

          <button
            onClick={onSelectFarmer}
            className="mt-2 inline-flex items-center gap-2 text-xs text-charcoal/75 hover:text-emeraldRich transition"
          >
            <Icon name="user" className="w-3.5 h-3.5 text-emeraldRich" />
            <span className="font-medium underline decoration-forest/25 underline-offset-2">
              {farmer.name}
            </span>
          </button>

          <div className="mt-4 grid grid-cols-2 gap-2.5 p-3 rounded-xl bg-cream/90 border border-forest/10">
            <div>
              <p className="text-[11px] text-charcoal/60">Available Qty</p>
              <p className="font-display font-bold text-sm text-forest tabular-nums">
                {Number(crop.quantity).toLocaleString('en-PK')} {crop.unit}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-charcoal/60">Asking Price</p>
              <p className="font-display font-bold text-sm text-emeraldRich tabular-nums">
                {formatPKR(crop.pricePerUnit)}
                <span className="text-[11px] font-normal text-charcoal/65">
                  /{crop.unit === 'tonnes' ? 't' : 'kg'}
                </span>
              </p>
              <p className="text-[10px] text-charcoal/55 tabular-nums">~PKR {perKg.toFixed(0)}/kg</p>
            </div>
          </div>
        </div>

        <div className="mt-4 pt-3 flex items-center gap-2">
          <button
            onClick={onSelectCrop}
            className="flex-1 py-2.5 px-3 rounded-xl bg-forest text-cream hover:bg-emeraldRich text-xs font-bold transition"
          >
            View &amp; Make Offer
          </button>
          <button
            onClick={onSelectFarmer}
            className="py-2.5 px-3 rounded-xl bg-sageSoft hover:bg-sage/40 text-forest text-xs font-semibold transition"
          >
            Farmer
          </button>
        </div>
      </div>
    </article>
  );
};
