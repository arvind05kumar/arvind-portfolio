import { ImageResponse } from 'next/og';
import { PORTFOLIO_CONTENT } from '@/data/content';

export const alt = `${PORTFOLIO_CONTENT.meta.name} — ${PORTFOLIO_CONTENT.meta.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#FFFFFF',
          padding: '64px',
          border: '12px solid #111827',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              padding: '10px 24px',
              borderRadius: '9999px',
              fontSize: 22,
              fontWeight: 700,
              border: '3px solid #111827',
            }}
          >
            {PORTFOLIO_CONTENT.meta.title.toUpperCase()}
          </div>
          <div
            style={{
              backgroundColor: '#F3F4F6',
              color: '#111827',
              padding: '10px 24px',
              borderRadius: '9999px',
              fontSize: 22,
              fontWeight: 600,
              border: '2px solid #111827',
            }}
          >
            {PORTFOLIO_CONTENT.hero.floatingTagTitle}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: 84, fontWeight: 800, color: '#111827', lineHeight: 1.05 }}>
            {PORTFOLIO_CONTENT.meta.name}
          </div>
          <div style={{ fontSize: 32, color: '#374151', maxWidth: '920px' }}>
            {PORTFOLIO_CONTENT.meta.tagline}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '3px solid #E5E7EB',
            paddingTop: '24px',
            fontSize: 24,
            color: '#2563EB',
            fontWeight: 700,
          }}
        >
          <span>{PORTFOLIO_CONTENT.meta.wordmark}</span>
          <span style={{ color: '#4B5563', fontWeight: 500 }}>
            {PORTFOLIO_CONTENT.meta.email}
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
