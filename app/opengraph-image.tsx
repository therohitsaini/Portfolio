import { ImageResponse } from 'next/og';
import { profile } from '@/data/profile';

export const alt = `${profile.name} — ${profile.title}`;
// Edge runtime: avoids a next/og font-loading bug in the Node runtime on Windows.
export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          color: '#171916',
          backgroundColor: '#F4F0E8',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 24,
            letterSpacing: 6,
            textTransform: 'uppercase',
          }}
        >
          <div>{profile.name}</div>
          <div style={{ color: '#78816A' }}>{profile.location}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ width: 96, height: 8, backgroundColor: '#C16B45', marginBottom: 40 }} />
          <div style={{ fontSize: 84, letterSpacing: -3, lineHeight: 1.02, maxWidth: 980 }}>
            {profile.headline}
          </div>
          <div
            style={{
              marginTop: 36,
              paddingTop: 28,
              borderTop: '2px solid #D7C8AE',
              fontSize: 30,
              color: '#22241F',
            }}
          >
            {profile.title} · {profile.specialty}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
