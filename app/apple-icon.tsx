import { ImageResponse } from 'next/og';

/**
 * Apple touch icon (180×180). iOS runder hjørnene selv, så motivet tegnes
 * helflatt på kraftpapir uten egen avrunding. Samme kolbe som app/icon.svg.
 */
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f6f1e7',
        }}
      >
        <svg width="132" height="132" viewBox="96 48 320 436" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M158 330 H354 L398 400 A56 56 0 0 1 350 468 H162 A56 56 0 0 1 114 400 Z"
            fill="#c2552f"
          />
          <path
            d="M206 64 H306 V104 H290 V204 L398 400 A56 56 0 0 1 350 468 H162 A56 56 0 0 1 114 400 L222 204 V104 H206 Z"
            fill="none"
            stroke="#2b231d"
            stroke-width="36"
            stroke-linejoin="round"
          />
          <circle cx="226" cy="392" r="20" fill="#f6f1e7" />
          <circle cx="290" cy="420" r="14" fill="#f6f1e7" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
