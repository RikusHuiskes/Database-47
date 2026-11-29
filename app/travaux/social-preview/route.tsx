import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const runtime = 'nodejs';
export const dynamic = 'force-static';

export async function GET() {
  const photo = await readFile(path.join(process.cwd(), 'public/lot-et-garonne-hero.png'));
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', background: '#132e2c', color: '#fffdf5' }}>
      <img src={`data:image/png;base64,${photo.toString('base64')}`} width={1200} height={330} style={{ objectFit: 'cover' }} alt="" />
      <div style={{ display: 'flex', flexDirection: 'column', padding: '28px 54px', gap: 12 }}>
        <div style={{ display: 'flex', fontSize: 27, color: '#f5d676' }}>CÔTE DE DURAS</div>
        <div style={{ display: 'flex', fontSize: 64, fontWeight: 700 }}>Travaux et artisans</div>
        <div style={{ display: 'flex', fontSize: 32 }}>Déposez gratuitement votre projet autour de Duras</div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
