import { reelPoster, reelPreview } from '@/data/media';
import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/data/site';
import { serviceDetails } from '@/data/service-details';
import { filmDetails, durationSeconds } from '@/data/reel-details';

export const dynamic = 'force-static';

// Date of the last real content change. Update it only when page content changes.
const updated = '2026-12-05';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['/', '/services', '/work'].map(path => ({ url: absoluteUrl(path), ...(path !== '/work' ? { lastModified: updated } : {}) })),
    ...serviceDetails.map(service => ({ url: absoluteUrl(`/services/${service.slug}`), lastModified: updated })),
    ...filmDetails.map(film => ({
      url: absoluteUrl(`/work/${film.slug}`), lastModified: updated,
      videos: [{
        title: film.watchTitle, description: film.description,
        thumbnail_loc: absoluteUrl(reelPoster(film.slug)),
        content_loc: absoluteUrl(reelPreview(film.slug)),
        duration: durationSeconds(film.duration),
      }],
    })),
  ];
}
