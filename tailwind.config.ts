/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ['class'],
    content: [
        './pages/**/*.{ts,tsx}',
        './components/**/*.{ts,tsx}',
        './app/**/*.{ts,tsx}',
        './layout/**/*.{ts,tsx}',
    ],
    theme: {
        container: {
            center: true,
            padding: '2rem',
            screens: {
                '2xl': '1400px',
            },
        },
        extend: {
            fontFamily: {
                sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
            },
            colors: {
                // Pasok palette: see DESIGN.md. Gray steps are named by role.
                canvas: '#F5F6F8',
                ink: {
                    DEFAULT: '#101828',
                    2: '#344054',
                    muted: '#475467',
                    subtle: '#667085',
                    faint: '#98A2B3',
                },
                line: {
                    DEFAULT: '#E4E7EC',
                    strong: '#D0D5DD',
                    soft: '#F2F4F7',
                },
                brand: {
                    DEFAULT: '#1D5FD1',
                    dark: '#1849A9',
                    tint: '#EAF1FD',
                    ring: '#CFE0FB',
                    edge: '#B2CCF6',
                },
                status: {
                    'applied-bg': '#EAF1FD',
                    'applied-fg': '#1849A9',
                    'interview-bg': '#FEF0C7',
                    'interview-fg': '#93370D',
                    'interview-dot': '#F79009',
                    'hired-bg': '#DCFAE6',
                    'hired-fg': '#085D3A',
                    'hired-dot': '#17B26A',
                    'rejected-bg': '#FEE4E2',
                    'rejected-fg': '#912018',
                    'rejected-dot': '#F04438',
                },
                danger: {
                    DEFAULT: '#B42318',
                    edge: '#F04438',
                    tint: '#FEE4E2',
                },
            },
            fontSize: {
                // Display sizes from the comps, with their tracking.
                'title-lg': ['1.75rem', { lineHeight: '2.125rem', letterSpacing: '-0.02em' }],
                'title-md': ['1.5rem', { lineHeight: '1.875rem', letterSpacing: '-0.02em' }],
                'title-sm': ['1.375rem', { lineHeight: '1.75rem', letterSpacing: '-0.02em' }],
            },
            boxShadow: {
                xs: '0 1px 2px rgba(16, 24, 40, 0.05)',
                card: '0 4px 12px rgba(16, 24, 40, 0.08)',
                sheet: '0 -4px 12px rgba(16, 24, 40, 0.06)',
                pop: '0 12px 32px -4px rgba(16, 24, 40, 0.16), 0 4px 8px -2px rgba(16, 24, 40, 0.06)',
            },
            borderRadius: {
                card: '12px',
                tile: '10px',
            },
            keyframes: {
                'accordion-down': {
                    from: { height: 0 },
                    to: { height: 'var(--radix-accordion-content-height)' },
                },
                'accordion-up': {
                    from: { height: 'var(--radix-accordion-content-height)' },
                    to: { height: 0 },
                },
            },
            animation: {
                'accordion-down': 'accordion-down 0.2s ease-out',
                'accordion-up': 'accordion-up 0.2s ease-out',
            },
        },
    },
    plugins: [
        require('tailwindcss-animate'),
        require('tailwind-scrollbar-hide'),
        require('@tailwindcss/typography'),
    ],
};
