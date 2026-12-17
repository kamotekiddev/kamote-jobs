import type { Metadata } from 'next';

/** The one domain search engines should index, whatever host served the page. */
export const SITE_URL = 'https://pasok.kamote.dev';
export const SITE_NAME = 'Pasok';
export const SITE_DESCRIPTION =
    'Find work in the Philippines and see where every application stands.';

/**
 * The image `app/opengraph-image.tsx` draws. Named here because a page that
 * sets its own `openGraph` replaces the parent's, image included.
 */
const SHARE_IMAGE = {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: `Pasok ka! ${SITE_DESCRIPTION}`,
};

/** Link-preview tags for a page; Next replaces, not merges, these per page. */
export const shareMetadata = ({
    title,
    description,
    path,
}: {
    title: string;
    description: string;
    path: string;
}): Pick<Metadata, 'openGraph' | 'twitter'> => ({
    openGraph: {
        type: 'website',
        siteName: SITE_NAME,
        locale: 'en_PH',
        url: path,
        title,
        description,
        images: [SHARE_IMAGE],
    },
    twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [SHARE_IMAGE],
    },
});

type PageMetadataInput = {
    title: string;
    description: string;
    /** Path from the site root, such as `/sign-in`. */
    path: string;
};

/** Metadata for a page anyone can open: description, canonical URL and link preview. */
export const publicPageMetadata = ({
    title,
    description,
    path,
}: PageMetadataInput): Metadata => ({
    title,
    description,
    alternates: { canonical: path },
    ...shareMetadata({ title: `${title} · ${SITE_NAME}`, description, path }),
});
