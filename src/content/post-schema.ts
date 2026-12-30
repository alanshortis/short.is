import { z } from 'astro/zod';

export const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.string(),
  icon: z.enum([
    'ai',
    'css-env',
    'dark-mode',
    'ethics',
    'favicon',
    'holga',
    'hopper',
    'imposter',
    // 'internet',
    'new-york',
    'observer',
    'responsive',
    'scanning',
    'share',
    'sketch',
    'sprites',
    'website',
    'z-index',
  ]),
  relatedPostSlug: z.string().optional(),
  isFeatured: z.boolean().optional(),
  showAgeWarning: z.boolean().optional(),
  hasPhotoGallery: z.boolean().optional(),
});

export type PostData = z.infer<typeof postSchema>;
