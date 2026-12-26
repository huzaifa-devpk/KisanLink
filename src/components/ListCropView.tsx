import React, { useEffect, useState } from 'react';
import { CATEGORIES, CITIES, CROP_GALLERY_PRESETS, GRADES } from '../data/demoData';
import type { Crop, CropUnit, Farmer } from '../types';
import { compressImageFile, formatPKR } from '../utils/helpers';
import { Icon } from './Icon';
import { SmartImage } from './SharedUI';

interface CropFormState {
  name: string;
  category: string;
  farmerId: string;
  quantity: string | number;
  unit: CropUnit;
  pricePerUnit: string | number;
  city: string;
  harvestDate: string;
  quality: string;
  description: string;
  image: string;
}

interface ListCropViewProps {
  farmers: Farmer[];
  activeFarmerId: string;
  editingCrop: Crop | null;
  onCancelEdit: () => void;
  onSubmitCrop: (payload: Omit<Crop, 'id'>) => void;
  onNotify: (title: string, message?: string, type?: 'success' | 'error') => void;
}

export const ListCropView: React.FC<ListCropViewProps> = ({
  farmers,
  activeFarmerId,
  editingCrop,
  onCancelEdit,
  onSubmitCrop,
  onNotify,
}) => {
  const getBlankForm = (): CropFormState => ({
    name: '',
    category: 'Wheat',
    farmerId: activeFarmerId,
    quantity: '',
    unit: 'tonnes',
    pricePerUnit: '',
    city: 'Multan',
    harvestDate: new Date().toISOString().slice(0, 10),
    quality: 'Grade A+',
    description: '',
    image: CROP_GALLERY_PRESETS.Wheat,
  });

  const [form, setForm] = useState<CropFormState>(() =>
    editingCrop
      ? {
          name: editingCrop.name,
          category: editingCrop.category,
          farmerId: editingCrop.farmerId,
          quantity: editingCrop.quantity,
          unit: editingCrop.unit,
          pricePerUnit: editingCrop.pricePerUnit,
          city: editingCrop.city,
          harvestDate: editingCrop.harvestDate,
          quality: editingCrop.quality,
          description: editingCrop.description,
          image: editingCrop.image,
        }
      : getBlankForm()
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (editingCrop) {
      setForm({
        name: editingCrop.name,
        category: editingCrop.category,
        farmerId: editingCrop.farmerId,
        quantity: editingCrop.quantity,
        unit: editingCrop.unit,
        pricePerUnit: editingCrop.pricePerUnit,
        city: editingCrop.city,
        harvestDate: editingCrop.harvestDate,
        quality: editingCrop.quality,
        description: editingCrop.description,
        image: editingCrop.image,
      });
    } else {
      setForm(getBlankForm());
    }
    setErrors({});
  }, [editingCrop, activeFarmerId]);

  const handleCategoryChange = (newCat: string) => {
    setForm((prev) => ({
      ...prev,
      category: newCat,
      image: Object.values(CROP_GALLERY_PRESETS).includes(prev.image)
        ? CROP_GALLERY_PRESETS[newCat]
        : prev.image,
    }));
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('Invalid File', 'Please select a valid JPG or PNG crop image.', 'error');
      return;
    }
    setUploading(true);
    try {
      const compressed = await compressImageFile(file);
      setForm((prev) => ({ ...prev, image: compressed }));
      onNotify(
        'Photo Attached',
        'Your crop image has been optimized and added to the listing preview.'
      );
    } catch {
      onNotify('Upload Failed', 'Could not process image file.', 'error');
    } finally {
      setUploading(false);
    }
  };

  const draftDescriptionHelper = () => {
    const farmer = farmers.find((f) => f.id === form.farmerId) || farmers[0];
    const cropLabel = form.name.trim() || `${form.category} Harvest Lot`;
    const draft = `Clean, single-variety ${cropLabel} (${form.quality}) harvested on ${form.harvestDate} in ${form.city}. Sorted and packed cleanly by ${farmer.farmName}, dry-stored on elevated pallets and ready for buyer inspection or direct dispatch.`;
    setForm((prev) => ({ ...prev, description: draft }));
    onNotify(
      'Description Drafted',
      'Structured template filled—please verify details match your actual lot.'
    );
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim() || form.name.trim().length < 3) {
      errs.name = 'Enter a clear crop name & variety (min 3 characters).';
    }
    if (!form.quantity || Number(form.quantity) <= 0) {
      errs.quantity = 'Quantity must be greater than 0.';
    }
    if (!form.pricePerUnit || Number(form.pricePerUnit) <= 0) {
      errs.pricePerUnit = 'Enter asking price in PKR.';
    }
    if (!form.harvestDate) errs.harvestDate = 'Select harvest date.';
    if (!form.description.trim() || form.description.trim().length < 15) {
      errs.description = 'Add a helpful crop description (min 15 characters).';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      onNotify('Check Required Fields', 'Please fix the highlighted form inputs.', 'error');
      return;
    }
    onSubmitCrop({
      ...form,
      name: form.name.trim(),
      quantity: Number(form.quantity),
      pricePerUnit: Number(form.pricePerUnit),
      description: form.description.trim(),
    });
  };

  const selectedFarmer = farmers.find((f) => f.id === form.farmerId) || farmers[0];
  const totalEstimatedVal = (Number(form.quantity) || 0) * (Number(form.pricePerUnit) || 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-up">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emeraldRich">
            {editingCrop ? 'Update Existing Listing' : 'Farmer Publishing Studio'}
          </span>
          <h1 className="font-display font-extrabold text-3xl text-forest mt-1">
            {editingCrop ? 'Edit Crop Listing' : 'List Your Crop on KisanLink'}
          </h1>
          <p className="text-sm text-charcoal/70 mt-1">
            New listings publish immediately to the Marketplace and sync with your Farmer Dashboard.
          </p>
        </div>
        {editingCrop && (
          <button
            onClick={onCancelEdit}
            className="px-4 py-2.5 rounded-xl bg-sageSoft text-forest text-sm font-semibold self-start"
          >
            Cancel Edit
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 rounded-3xl bg-white/85 border border-forest/10 p-6 sm:p-8 shadow-card space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
                Demo Farmer Account
              </label>
              <select
                value={form.farmerId}
                onChange={(e) => setForm({ ...form, farmerId: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emeraldRich"
              >
                {farmers.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} — {f.city}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
                Crop Name &amp; Variety *
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Super Kernel Basmati 515 or Akbar-19 Wheat"
                className="w-full px-4 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
              />
              {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
                City / District *
              </label>
              <select
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
                Available Quantity *
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  step="any"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  placeholder="e.g., 15"
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
                />
                <select
                  value={form.unit}
                  onChange={(e) => setForm({ ...form, unit: e.target.value as CropUnit })}
                  className="px-3 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emeraldRich"
                >
                  <option value="tonnes">tonnes</option>
                  <option value="kg">kg</option>
                </select>
              </div>
              {errors.quantity && <p className="text-xs text-red-600 mt-1">{errors.quantity}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
                Price per {form.unit === 'tonnes' ? 'tonne' : 'kg'} (PKR) *
              </label>
              <input
                type="number"
                min="1"
                step="any"
                value={form.pricePerUnit}
                onChange={(e) => setForm({ ...form, pricePerUnit: e.target.value })}
                placeholder={form.unit === 'tonnes' ? 'e.g., 105000' : 'e.g., 115'}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
              />
              {errors.pricePerUnit && (
                <p className="text-xs text-red-600 mt-1">{errors.pricePerUnit}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
                Harvest Date *
              </label>
              <input
                type="date"
                value={form.harvestDate}
                onChange={(e) => setForm({ ...form, harvestDate: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
              />
              {errors.harvestDate && (
                <p className="text-xs text-red-600 mt-1">{errors.harvestDate}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
                Crop Quality Grade *
              </label>
              <select
                value={form.quality}
                onChange={(e) => setForm({ ...form, quality: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-forest uppercase tracking-wider">
                  Crop Description *
                </label>
                <button
                  type="button"
                  onClick={draftDescriptionHelper}
                  className="inline-flex items-center gap-1 text-xs font-bold text-emeraldRich hover:text-forest"
                >
                  <Icon name="sparkles" className="w-3.5 h-3.5" />
                  <span>Auto-Draft Structured Description</span>
                </button>
              </div>
              <textarea
                rows={4}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe grain cleanliness, storage conditions, bag weight, and loading availability..."
                className="w-full px-4 py-3 rounded-xl bg-cream border border-forest/15 text-sm focus:outline-none focus:ring-2 focus:ring-emeraldRich"
              />
              {errors.description && (
                <p className="text-xs text-red-600 mt-1">{errors.description}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-forest uppercase tracking-wider mb-1.5">
                Crop Photo Upload (or Use Category Stock Photo)
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sageSoft hover:bg-sage/40 text-forest text-xs font-bold cursor-pointer transition">
                  <Icon name="upload" className="w-4 h-4" />
                  <span>{uploading ? 'Optimizing Image...' : 'Upload Photo from Device'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setForm((prev) => ({ ...prev, image: CROP_GALLERY_PRESETS[prev.category] }))
                  }
                  className="px-3.5 py-2.5 rounded-xl border border-forest/15 text-xs font-semibold text-charcoal/75 hover:bg-cream"
                >
                  Use Default {form.category} Photo
                </button>
              </div>
            </div>
          </div>

          <div className="pt-3 flex items-center gap-3">
            <button
              type="submit"
              className="flex-1 py-3.5 px-6 rounded-xl bg-forest text-limeElectric font-display font-bold text-sm hover:bg-emeraldRich transition shadow-card"
            >
              {editingCrop ? 'Save Listing Changes' : 'Publish Crop Listing'}
            </button>
          </div>
        </form>

        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <div className="rounded-2xl bg-forest text-cream p-5 shadow-card">
            <p className="text-xs font-bold uppercase tracking-wider text-limeElectric">
              Live Marketplace Card Preview
            </p>
            <p className="text-xs text-sage mt-1">
              Estimated Lot Gross Value:{' '}
              <strong className="text-cream tabular-nums">{formatPKR(totalEstimatedVal)}</strong>
            </p>
          </div>

          <div className="rounded-2xl bg-white/90 border border-forest/10 overflow-hidden shadow-card">
            <div className="relative h-52 bg-forest/10">
              <SmartImage
                src={form.image}
                alt={form.name || form.category}
                fallbackLabel={form.category}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-forest text-limeElectric text-[11px] font-bold">
                  {form.category}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-cream text-forest text-[11px] font-semibold">
                  {form.quality}
                </span>
              </div>
            </div>
            <div className="p-5">
              <h3 className="font-display font-bold text-lg text-forest">
                {form.name || 'Your Crop Name Will Appear Here'}
              </h3>
              <p className="text-xs text-charcoal/65 mt-1">
                {selectedFarmer.name} • {form.city} • Harvest: {form.harvestDate}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 p-3 rounded-xl bg-cream border border-forest/10">
                <div>
                  <p className="text-[11px] text-charcoal/60">Quantity</p>
                  <p className="font-bold text-sm text-forest tabular-nums">
                    {form.quantity
                      ? `${Number(form.quantity).toLocaleString('en-PK')} ${form.unit}`
                      : `0 ${form.unit}`}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-charcoal/60">Asking Price</p>
                  <p className="font-bold text-sm text-emeraldRich tabular-nums">
                    {formatPKR(form.pricePerUnit || 0)}/{form.unit === 'tonnes' ? 't' : 'kg'}
                  </p>
                </div>
              </div>
              <p className="text-xs text-charcoal/75 mt-3 leading-relaxed">
                {form.description ||
                  'Your listing description will appear here to help commercial buyers evaluate quality and storage.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
