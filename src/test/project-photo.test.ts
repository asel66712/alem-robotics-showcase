import { describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/site.functions', () => ({ getPublicSite: vi.fn() }));
import { mapSite } from '@/content/site-data';

describe('Persisted project model photo', () => {
  it('uses the saved project_image photo on the public site', () => {
    const savedPhoto = 'https://example.org/model.png';
    const site = mapSite({ settings: { project_image: savedPhoto }, items: [] });
    expect(site.settings.project_image).toBe(savedPhoto);
  });

  it('shows no model photo when nothing has been saved', () => {
    const site = mapSite({ settings: {}, items: [] });
    expect(site.settings.project_image).toBe('');
  });
});
