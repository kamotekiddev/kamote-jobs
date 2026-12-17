import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/server';
import { SITE_DESCRIPTION } from '@/lib/site';

export const runtime = 'nodejs';
export const alt =
    'Pasok ka! Find work in the Philippines and see where every application stands.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BRAND = '#1D5FD1';
const BRAND_SOFT = '#3B77DD';
const BRAND_RING = '#CFE0FB';

const geist = (file: string) =>
    readFile(
        join(process.cwd(), 'node_modules/geist/dist/fonts/geist-sans', file)
    );

/** The share image for every page: "Pasok ka!" ("You're in!") on brand blue. */
export default async function OpengraphImage() {
    const [regular, bold] = await Promise.all([
        geist('Geist-Regular.ttf'),
        geist('Geist-Bold.ttf'),
    ]);

    return new ImageResponse(
        (
            <div
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '72px 80px 58px',
                    background: BRAND,
                    color: '#fff',
                    fontFamily: 'Geist',
                    position: 'relative',
                }}
            >
                <svg
                    width='1200'
                    height='630'
                    viewBox='0 0 1200 630'
                    style={{ position: 'absolute', top: 0, left: 0 }}
                >
                    <path
                        d='M760 315h300M960 195l120 120-120 120'
                        fill='none'
                        stroke={BRAND_SOFT}
                        strokeWidth='70'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                    />
                </svg>

                <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                    <div
                        style={{
                            width: 64,
                            height: 64,
                            borderRadius: 16,
                            background: '#fff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <svg width='34' height='34' viewBox='0 0 24 24'>
                            <path
                                d='M5 12h12M13 6l6 6-6 6'
                                fill='none'
                                stroke={BRAND}
                                strokeWidth='2.6'
                                strokeLinecap='round'
                                strokeLinejoin='round'
                            />
                        </svg>
                    </div>
                    <div
                        style={{
                            fontSize: 40,
                            fontWeight: 700,
                            letterSpacing: -0.8,
                        }}
                    >
                        Pasok
                    </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div
                        style={{
                            fontSize: 112,
                            fontWeight: 700,
                            letterSpacing: -4,
                            lineHeight: 1,
                        }}
                    >
                        Pasok ka!
                    </div>
                    <div
                        style={{
                            marginTop: 28,
                            maxWidth: 620,
                            fontSize: 34,
                            lineHeight: 1.35,
                            color: BRAND_RING,
                        }}
                    >
                        {SITE_DESCRIPTION}
                    </div>
                </div>

                <div style={{ fontSize: 26, color: BRAND_RING }}>
                    pasok.kamote.dev
                </div>
            </div>
        ),
        {
            ...size,
            fonts: [
                { name: 'Geist', data: regular, weight: 400, style: 'normal' },
                { name: 'Geist', data: bold, weight: 700, style: 'normal' },
            ],
        }
    );
}
