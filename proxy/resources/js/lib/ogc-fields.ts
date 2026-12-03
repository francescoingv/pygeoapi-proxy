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
