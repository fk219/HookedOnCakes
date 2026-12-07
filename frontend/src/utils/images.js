const CLOUDINARY_UPLOAD = '/image/upload/';

export const optimizeImage = (url, width = 1200) => {
  if (!url || typeof url !== 'string') return url;

  if (url.includes('res.cloudinary.com') && url.includes(CLOUDINARY_UPLOAD)) {
    const [base, rest] = url.split(CLOUDINARY_UPLOAD);
    return `${base}${CLOUDINARY_UPLOAD}f_auto,q_auto,c_limit,w_${width}/${rest}`;
  }

  if (url.includes('images.unsplash.com')) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set('auto', 'format');
      parsed.searchParams.set('fit', 'crop');
      parsed.searchParams.set('q', '75');
      parsed.searchParams.set('w', String(width));
      return parsed.toString();
    } catch {
      return url;
    }
  }

  if (url.includes('images.pexels.com')) {
    try {
      const parsed = new URL(url);
      parsed.searchParams.set('auto', 'compress');
      parsed.searchParams.set('cs', 'tinysrgb');
      parsed.searchParams.set('w', String(width));
      return parsed.toString();
    } catch {
      return url;
    }
  }

  return url;
};
