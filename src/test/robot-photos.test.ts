import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/site.functions', () => ({ getPublicSite: vi.fn() }));
import { mapSite } from '@/content/site-data';

describe('Persisted robot photos', () => {
  it.each(['robot_image_1', 'robot_image_2', 'robot_image_3'] as const)(
    'uses the saved %s photo on the public site',
    key => {
      const savedPhoto = `https://example.org/${key}.png`;
      const site = mapSite({ settings: { [key]: savedPhoto }, items: [] });
      expect(site.settings[key]).toBe(savedPhoto);
    },
  );
});