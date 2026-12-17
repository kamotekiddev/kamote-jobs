import type { Metadata } from 'next';

/** The one domain search engines should index, whatever host served the page. */
export const SITE_URL = 'https://pasok.kamote.dev';
export const SITE_NAME = 'Pasok';
export const SITE_DESCRIPTION =
    'Find work in the Philippines and see where every application stands.';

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
    },
    twitter: { card: 'summary', title, description },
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
