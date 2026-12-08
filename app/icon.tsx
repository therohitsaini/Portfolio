import { ImageResponse } from 'next/og';
import { profile } from '@/data/profile';

// Edge runtime: avoids a next/og font-loading bug in the Node runtime on Windows.
export const runtime = 'edge';
export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#171916',
          color: '#F4F0E8',
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        {profile.initials}
      </div>
    ),
    size,
  );
}
