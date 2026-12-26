export const generateFallbackSvg = (label = 'KisanLink Crop'): string => {
  const safeLabel = String(label).replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#102B22"/>
            <stop offset="100%" stop-color="#176B45"/>
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill="url(#g)"/>
        <circle cx="680" cy="110" r="140" fill="#C5F36A" fill-opacity="0.12"/>
        <circle cx="140" cy="400" r="180" fill="#C5F36A" fill-opacity="0.08"/>
        <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#C5F36A" font-family="sans-serif" font-size="28" font-weight="700">${safeLabel}</text>
        <text x="50%" y="57%" dominant-baseline="middle" text-anchor="middle" fill="#F5F1E6" fill-opacity="0.75" font-family="sans-serif" font-size="16">KisanLink Sample Agricultural Media</text>
      </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const formatPKR = (amount: number | string): string => {
  const num = Math.round(Number(amount) || 0);
  return `PKR ${num.toLocaleString('en-PK')}`;
};

export const getPerKgPrice = (pricePerUnit: number | string, unit: string): number => {
  const p = Number(pricePerUnit) || 0;
  return unit === 'tonnes' ? p / 1000 : p;
};

export const getTotalKg = (quantity: number | string, unit: string): number => {
  const q = Number(quantity) || 0;
  return unit === 'tonnes' ? q * 1000 : q;
};

export function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed = JSON.parse(raw);
    if (parsed === null || parsed === undefined) return fallback;
    if (Array.isArray(fallback) && !Array.isArray(parsed)) return fallback;
    if (typeof fallback === 'string' && typeof parsed !== 'string') return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function saveStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn('Storage quota warning:', err);
  }
}

export const compressImageFile = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxW = 900;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Could not initialize canvas context'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = e.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
