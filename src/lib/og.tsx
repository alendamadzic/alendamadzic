import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const ogSize = { width: 1200, height: 630 };

/** Shared preview card used for the site and for each essay. */
export async function renderOgImage({
  title,
  description,
  eyebrow,
}: {
  title: string;
  description: string;
  eyebrow: string;
}) {
  const avatar = await readFile(join(process.cwd(), 'public/avatar.jpg'));
  const avatarSrc = `data:image/jpeg;base64,${avatar.toString('base64')}`;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#0a0a0a',
        color: '#fafafa',
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, color: '#a1a1aa' }}>{eyebrow}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ display: 'flex', fontSize: title.length > 60 ? 58 : 68, fontWeight: 700, lineHeight: 1.1 }}>
          {title}
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#a1a1aa', lineHeight: 1.4 }}>{description}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 28 }}>
        {/* biome-ignore lint/performance/noImgElement: next/og renders plain img elements */}
        <img src={avatarSrc} width={64} height={64} style={{ borderRadius: 9999 }} alt="" />
        <div style={{ display: 'flex' }}>Alen Damadzic</div>
        <div style={{ display: 'flex', color: '#71717a' }}>· alen.world</div>
      </div>
    </div>,
    ogSize,
  );
}
