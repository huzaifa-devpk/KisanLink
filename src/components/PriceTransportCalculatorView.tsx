import React, { useEffect, useState } from 'react';
import type { Crop, CropUnit } from '../types';
import { formatPKR, getPerKgPrice, getTotalKg } from '../utils/helpers';

interface PriceTransportCalculatorViewProps {
  crops: Crop[];
  prefilledCropId: string | null;
  onClearPrefill: () => void;
}

export const PriceTransportCalculatorView: React.FC<PriceTransportCalculatorViewProps> = ({
  crops,
  prefilledCropId,
  onClearPrefill,
}) => {
  const [quantity, setQuantity] = useState<string | number>(10000);
  const [unit, setUnit] = useState<CropUnit>('kg');
  const [pricePerKg, setPricePerKg] = useState<string | number>(105);
  const [transportCost, setTransportCost] = useState<string | number>(42000);
  const [otherExpenses, setOtherExpenses] = useState<string | number>(14500);
  const [selectedPresetCrop, setSelectedPresetCrop] = useState('');

  const applyCropPreset = (cropId: string) => {
    setSelectedPresetCrop(cropId);
    const crop = crops.find((c) => c.id === cropId);
    if (!crop) return;
    const kgQty = getTotalKg(crop.quantity, crop.unit);
    const perKg = getPerKgPrice(crop.pricePerUnit, crop.unit);
    setUnit('kg');
    setQuantity(kgQty);
    setPricePerKg(Math.round(perKg));
    setTransportCost(Math.round(kgQty * 4.2));
    setOtherExpenses(Math.round(kgQty * 1.1));
  };

  useEffect(() => {
    if (prefilledCropId) {
      applyCropPreset(prefilledCropId);
      onClearPrefill();
    }
  }, [prefilledCropId]);

  const totalKg =
    unit === 'tonnes'
      ? Math.max(0, Number(quantity) || 0) * 1000
      : Math.max(0, Number(quantity) || 0);
  const grossValue = totalKg * Math.max(0, Number(pricePerKg) || 0);
  const transport = Math.max(0, Number(transportCost) || 0);
  const other = Math.max(0, Number(otherExpenses) || 0);
  const totalDeductions = transport + other;
  const netAmount = grossValue - totalDeductions;

  const netPct =
    grossValue > 0 ? Math.max(0, Math.min(100, Math.round((netAmount / grossValue) * 100))) : 0;
  const rawTransportPct =
    grossValue > 0 ? Math.max(0, Math.round((transport / grossValue) * 100)) : 0;
  const transportPct = Math.min(100 - netPct, rawTransportPct);
  const otherPct = grossValue > 0 ? Math.max(0, 100 - netPct - transportPct) : 0;

  const effectiveNetPerKg = totalKg > 0 ? netAmount / totalKg : 0;
  const effectiveNetPerMaund = effectiveNetPerKg * 40;

  const routePresets = [
    { label: 'Multan → Lahore (~340 km)', cost: 48000 },
    { label: 'Sahiwal → Faisalabad (~110 km)', cost: 22000 },
    { label: 'Bahawalpur → Multan (~95 km)', cost: 19500 },
    { label: 'Local Mandi Delivery (<30 km)', cost: 9000 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-up">
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emeraldRich">
            Farm-Gate Financial Tool
          </span>
          <h1 className="font-display font-extrabold text-3xl text-forest mt-1">
            Price &amp; Transport Net Calculator
          </h1>
          <p className="text-sm text-charcoal/70 mt-1">
            Estimate gross crop value, haulage freight, loading/mandi expenses, and your net farm-gate return in PKR.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/85 border border-forest/15 rounded-xl px-3.5 py-2">
          <span className="text-xs font-semibold text-charcoal/65">Pre-fill from Lot:</span>
          <select
            value={selectedPresetCrop}
            onChange={(e) => applyCropPreset(e.target.value)}
            className="bg-transparent text-xs sm:text-sm font-bold text-forest focus:outline-none max-w-[220px]"
          >
            <option value="">Choose marketplace lot...</option>
            {crops.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.city})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 rounded-3xl bg-white/85 border border-forest/10 p-6 sm:p-7 shadow-card space-y-5">
          <h2 className="font-display font-bold text-lg text-forest">
            1. Enter Lot &amp; Logistics Inputs
          </h2>

          <div>
            <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
              Crop Quantity
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                min="0"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="flex-1 px-4 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-emeraldRich"
              />
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as CropUnit)}
                className="px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm font-bold"
              >
                <option value="kg">kg</option>
                <option value="tonnes">tonnes</option>
              </select>
            </div>
            <p className="text-[11px] text-charcoal/60 mt-1 tabular-nums">
              Total Weight: {totalKg.toLocaleString('en-PK')} kg ({(totalKg / 40).toFixed(1)} Maunds)
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
              Price per Kilogram (PKR/kg)
            </label>
            <input
              type="number"
              min="0"
              value={pricePerKg}
              onChange={(e) => setPricePerKg(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-emeraldRich"
            />
            <p className="text-[11px] text-charcoal/60 mt-1 tabular-nums">
              Equivalent to {formatPKR((Number(pricePerKg) || 0) * 40)} per 40kg Maund
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
              Estimated Transport / Freight Cost (PKR)
            </label>
            <input
              type="number"
              min="0"
              value={transportCost}
              onChange={(e) => setTransportCost(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-emeraldRich"
            />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {routePresets.map((rp) => (
                <button
                  key={rp.label}
                  type="button"
                  onClick={() => setTransportCost(rp.cost)}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-sageSoft hover:bg-forest hover:text-limeElectric text-forest font-medium transition"
                >
                  {rp.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
              Other Optional Expenses (Bags, Loading, Weighing — PKR)
            </label>
            <input
              type="number"
              min="0"
              value={otherExpenses}
              onChange={(e) => setOtherExpenses(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-emeraldRich"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white/85 border border-forest/10 p-5 shadow-card">
              <p className="text-xs text-charcoal/65">Gross Crop Value</p>
              <p className="font-display font-extrabold text-2xl text-forest mt-1.5 tabular-nums">
                {formatPKR(grossValue)}
              </p>
            </div>

            <div className="rounded-2xl bg-white/85 border border-forest/10 p-5 shadow-card">
              <p className="text-xs text-charcoal/65">Transport &amp; Expenses</p>
              <p className="font-display font-extrabold text-2xl text-amber-700 mt-1.5 tabular-nums">
                - {formatPKR(totalDeductions)}
              </p>
              <p className="text-[11px] text-charcoal/60 mt-1 tabular-nums">
                Freight: {formatPKR(transport)}
              </p>
            </div>

            <div
              className={`rounded-2xl p-5 shadow-elevated ${
                netAmount >= 0 ? 'bg-forest text-cream' : 'bg-red-950 text-cream'
              }`}
            >
              <p className="text-xs text-sage">Estimated Net Amount</p>
              <p className="font-display font-extrabold text-2xl text-limeElectric mt-1.5 tabular-nums">
                {formatPKR(netAmount)}
              </p>
              <p className="text-[11px] text-cream/80 mt-1 tabular-nums">Net Margin: {netPct}%</p>
            </div>
          </div>

          <div className="rounded-3xl bg-white/85 border border-forest/10 p-6 sm:p-7 shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <h2 className="font-display font-bold text-lg text-forest">
                  Visual Cost &amp; Proceeds Breakdown
                </h2>
                <p className="text-xs text-charcoal/65">
                  Sample calculation based on your entered figures
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-sageSoft text-forest text-xs font-bold tabular-nums">
                Net Rate: PKR {effectiveNetPerKg.toFixed(1)}/kg
              </span>
            </div>

            <div className="h-7 rounded-full overflow-hidden flex bg-sageSoft border border-forest/10 mb-6">
              <div
                style={{ width: `${netPct}%` }}
                className="bg-emeraldRich h-full transition-all duration-300"
                title={`Net Proceeds: ${netPct}%`}
              />
              <div
                style={{ width: `${transportPct}%` }}
                className="bg-limeElectric h-full transition-all duration-300"
                title={`Transport: ${transportPct}%`}
              />
              <div
                style={{ width: `${otherPct}%` }}
                className="bg-forest h-full transition-all duration-300"
                title={`Other Expenses: ${otherPct}%`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="relative flex items-center justify-center">
                <svg viewBox="0 0 160 160" className="w-44 h-44 -rotate-90">
                  <circle cx="80" cy="80" r="60" fill="none" stroke="#E7ECE3" strokeWidth="20" />
                  <circle
                    cx="80"
                    cy="80"
                    r="60"
                    fill="none"
                    stroke="#176B45"
                    strokeWidth="20"
                    strokeDasharray={`${(netPct / 100) * 377} 377`}
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="60"
                    fill="none"
                    stroke="#C5F36A"
                    strokeWidth="20"
                    strokeDasharray={`${(transportPct / 100) * 377} 377`}
                    strokeDashoffset={`-${(netPct / 100) * 377}`}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                  <p className="text-[11px] font-semibold text-charcoal/60">Net Share</p>
                  <p className="font-display font-extrabold text-2xl text-forest tabular-nums">
                    {netPct}%
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between p-3 rounded-xl bg-cream">
                  <span className="flex items-center gap-2 font-medium">
                    <span className="w-3 h-3 rounded-full bg-emeraldRich" />
                    Net Farmer Proceeds
                  </span>
                  <span className="font-bold text-forest tabular-nums">{formatPKR(netAmount)}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-cream">
                  <span className="flex items-center gap-2 font-medium">
                    <span className="w-3 h-3 rounded-full bg-limeElectric border border-forest/20" />
                    Transport Expense
                  </span>
                  <span className="font-bold text-forest tabular-nums">{formatPKR(transport)}</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-cream">
                  <span className="flex items-center gap-2 font-medium">
                    <span className="w-3 h-3 rounded-full bg-forest" />
                    Other Expenses
                  </span>
                  <span className="font-bold text-forest tabular-nums">{formatPKR(other)}</span>
                </div>
                <div className="pt-2 border-t border-forest/10 flex justify-between text-xs text-charcoal/75">
                  <span>Effective Net per 40kg Maund:</span>
                  <strong className="text-emeraldRich tabular-nums">
                    {formatPKR(effectiveNetPerMaund)}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
