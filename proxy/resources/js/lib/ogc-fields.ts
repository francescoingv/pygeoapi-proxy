import type { Language } from '@/lib/i18n/languages';
import { translate } from '@/lib/i18n/translation';
import type { OgcNormalizedField } from '@/types';

export function fieldDisplayLabel(
    field: Pick<OgcNormalizedField, 'name' | 'title'>,
): string {
    return field.title?.trim() || field.name;
}

export function isRequiredField(
    field: Pick<OgcNormalizedField, 'required' | 'minOccurs'>,
): boolean {
    return field.required === true || Number(field.minOccurs) > 0;
}

const structuredFieldKinds: ReadonlyArray<OgcNormalizedField['kind']> = [
    'object',
    'oneOf',
    'array_object',
    'array_table',
];

/**
 * Inputs collected as inline content, an upload or a URL. Their form value is an
 * OGC qualified value or link, while the service schema describes the content.
 */
export function isDataInputField(
    field: Pick<
        OgcNormalizedField,
        'kind' | 'mediaType' | 'contentEncoding' | 'references'
    >,
): boolean {
    if (structuredFieldKinds.includes(field.kind)) {
        return false;
    }

    return Boolean(
        field.mediaType ||
        field.contentEncoding === 'binary' ||
        field.references?.length,
    );
}

/**
 * Media types any file can match: plain text and bytes, and the generic JSON and
 * XML syntaxes that formats such as GeoJSON, GML, KML and SLD build on with their
 * own extensions.
 */
const anyFileMediaTypes = new Set([
    'text/plain',
    'application/octet-stream',
    'application/json',
    'application/xml',
    'text/xml',
    '*/*',
]);

const mediaTypeExtensions: Record<string, string[]> = {
    'application/zip': ['.zip'],
    'application/vnd.shp': ['.shp'],
    'application/vnd.shx': ['.shx'],
    'application/vnd.dbf': ['.dbf'],
    'image/tiff': ['.tif', '.tiff', '.geotiff'],
    'application/geo+json': ['.geojson', '.json'],
    'application/geopackage+sqlite3': ['.gpkg'],
    'application/gml+xml': ['.gml', '.xml'],
    'application/vnd.google-earth.kml+xml': ['.kml'],
    'application/vnd.google-earth.kmz': ['.kmz'],
    'application/vnd.ogc.sld+xml': ['.sld', '.xml'],
    'text/csv': ['.csv'],
    'image/png': ['.png'],
    'image/jpeg': ['.jpg', '.jpeg'],
    'image/gif': ['.gif'],
    'image/webp': ['.webp'],
};

/**
 * The file picker filter for a declared media type. Operating systems filter only
 * by the media types they know, so the usual extensions are added; media types any
 * file can match get no filter, so files such as a `.prj` declared as `text/plain`
 * stay selectable.
 */
export function fileInputAccept(
    mediaType: string | null | undefined,
): string | undefined {
    const essence = mediaTypeEssence(mediaType);

    if (!/^[^\s/]+\/[^\s/]+$/.test(essence) || anyFileMediaTypes.has(essence)) {
        return undefined;
    }

    return [essence, ...expectedFileExtensions(essence)].join(',');
}

/**
 * The extensions a file of the declared media type usually has; empty when unknown.
 */
export function expectedFileExtensions(
    mediaType: string | null | undefined,
): string[] {
    return mediaTypeExtensions[mediaTypeEssence(mediaType)] ?? [];
}

/**
 * Whether an uploaded file name fits the declared media type. The check is a hint
 * for the user only: media types without usual extensions accept any file.
 */
export function hasExpectedFileExtension(
    fileName: string,
    mediaType: string | null | undefined,
): boolean {
    const extensions = expectedFileExtensions(mediaType);
    const name = fileName.toLowerCase();

    return (
        extensions.length === 0 ||
        extensions.some((extension) => name.endsWith(extension))
    );
}

function mediaTypeEssence(mediaType: string | null | undefined): string {
    return (mediaType ?? '').split(';')[0].trim().toLowerCase();
}

export function optionDisplayLabel(option: string | number | boolean): string {
    return String(option);
}

export function columnDisplayLabel(
    column: { key: string; label: string },
    language: Language,
): string {
    const number = Number(column.key) + 1;

    return column.label === `Column ${number}`
        ? translate(language, 'ogc.arrayTableColumn', { column: number })
        : column.label;
}

export function variantDisplayLabel(label: string, language: Language): string {
    return label === 'Variant' ? translate(language, 'ogc.variant') : label;
}

export function referenceDisplayLabel(reference: {
    label: string;
    href: string;
}): string {
    return `${reference.label}: ${reference.href}`;
}
