import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Riverside Ward Sacrament Meeting Planner';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ alignItems: 'center', background: '#f8fafc', color: '#33443b', display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'center', width: '100%' }}>
        <div style={{ color: '#556b4f', fontSize: 36, letterSpacing: 5, textTransform: 'uppercase' }}>Riverside Ward</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 28 }}>Sacrament Meeting Planner</div>
        <div style={{ background: '#556b4f', height: 8, marginTop: 42, width: 220 }} />
      </div>
    ),
    size,
  );
}
