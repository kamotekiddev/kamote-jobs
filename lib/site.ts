import type { Metadata } from 'next';

/** The one domain search engines should index, whatever host served the page. */
export const SITE_URL = 'https://pasok.kamote.dev';
export const SITE_NAME = 'Pasok';
export const SITE_DESCRIPTION =
    'Find work in the Philippines and see where every application stands.';

type PageMetadataInput = {
    title: string;
    description: string;
    /** Path from the site root, such as `/sign-in`. */
    path: string;
};

/** Metadata for a page anyone can open: its own description and a canonical URL. */
export const publicPageMetadata = ({
    title,
    description,
    path,
}: PageMetadataInput): Metadata => ({
    title,
    description,
    alternates: { canonical: path },
});
