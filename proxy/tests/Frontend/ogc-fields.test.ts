import { describe, expect, test } from 'bun:test';

import {
    columnDisplayLabel,
    fieldDisplayLabel,
    expectedFileExtensions,
    fileInputAccept,
    hasExpectedFileExtension,
    optionDisplayLabel,
    referenceDisplayLabel,
    variantDisplayLabel,
} from '../../resources/js/lib/ogc-fields';
import type { OgcNormalizedField } from '../../resources/js/types';

describe('OGC field display helpers', () => {
    test('localizes persisted fallback labels and preserves descriptive labels', () => {
        const column = { key: '0', label: 'Column 1' };
        expect(columnDisplayLabel(column, 'it')).toBe('Colonna 1');
        expect(columnDisplayLabel(column, 'en')).toBe('Column 1');
        expect(
            columnDisplayLabel({ ...column, label: 'Temperature' }, 'it'),
        ).toBe('Temperature');
        expect(variantDisplayLabel('Variant', 'it')).toBe('Variante');
        expect(variantDisplayLabel('Variant', 'en')).toBe('Variant');
        expect(variantDisplayLabel('Temperature', 'it')).toBe('Temperature');
    });

    test('shows the descriptive title without the support reference', () => {
        expect(
            fieldDisplayLabel({
                name: 'sw.data',
                title: 'User data',
            } as OgcNormalizedField),
        ).toBe('User data');
    });

    test('shows only the key when the title falls back to the field name', () => {
        expect(
            fieldDisplayLabel({
                name: 'sw.data',
                title: 'sw.data',
            } as OgcNormalizedField),
        ).toBe('sw.data');
    });

    test.each(['', '   ', undefined])(
        'keeps a usable label when the descriptive title is missing',
        (title) => {
            expect(
                fieldDisplayLabel({
                    name: 'sw.data',
                    title,
                } as OgcNormalizedField),
            ).toBe('sw.data');
        },
    );

    test('shows enum options once', () => {
        expect(optionDisplayLabel('conduit')).toBe('conduit');
        expect(optionDisplayLabel(1)).toBe('1');
        expect(optionDisplayLabel(true)).toBe('true');
    });

    test('shows reference options as label href pairs', () => {
        expect(
            referenceDisplayLabel({
                label: 'Example CSV',
                href: 'https://example.test/input.csv',
            }),
        ).toBe('Example CSV: https://example.test/input.csv');
    });
});

describe('OGC file picker filter', () => {
    test('adds the usual extensions to the declared media type', () => {
        expect(fileInputAccept('application/zip')).toBe('application/zip,.zip');
        expect(fileInputAccept('application/vnd.shp')).toBe(
            'application/vnd.shp,.shp',
        );
        expect(fileInputAccept('image/tiff; application=geotiff')).toBe(
            'image/tiff,.tif,.tiff,.geotiff',
        );
        expect(fileInputAccept('application/vnd.example')).toBe(
            'application/vnd.example',
        );
    });

    test('does not filter files when any file can match the media type', () => {
        expect(fileInputAccept('text/plain')).toBeUndefined();
        expect(fileInputAccept('application/octet-stream')).toBeUndefined();
        expect(fileInputAccept('*/*')).toBeUndefined();
        expect(fileInputAccept('application/json')).toBeUndefined();
        expect(fileInputAccept('text/xml; subtype=gml/3.1.1')).toBeUndefined();
        expect(fileInputAccept('not a media type')).toBeUndefined();
        expect(fileInputAccept(null)).toBeUndefined();
    });
});

describe('OGC uploaded file extension check', () => {
    test('flags a file whose extension the declared media type does not usually have', () => {
        expect(
            hasExpectedFileExtension('sfdem.tif', 'application/vnd.shx'),
        ).toBe(false);
        expect(
            hasExpectedFileExtension(
                'TASMANIA_CITIES.SHX',
                'application/vnd.shx',
            ),
        ).toBe(true);
        expect(
            hasExpectedFileExtension(
                'job-1_result.geotiff',
                'image/tiff; application=geotiff',
            ),
        ).toBe(true);
        expect(expectedFileExtensions('application/vnd.shx')).toEqual(['.shx']);
    });

    test('accepts any file when the media type has no usual extension', () => {
        expect(
            hasExpectedFileExtension('tasmania_cities.prj', 'text/plain'),
        ).toBe(true);
        expect(
            hasExpectedFileExtension('data.bin', 'application/vnd.example'),
        ).toBe(true);
        expect(hasExpectedFileExtension('data.bin', null)).toBe(true);
        expect(
            hasExpectedFileExtension('area.geojson', 'application/json'),
        ).toBe(true);
        expect(
            hasExpectedFileExtension(
                'layer.gml',
                'text/xml; subtype=gml/3.1.1',
            ),
        ).toBe(true);
        expect(expectedFileExtensions('text/plain')).toEqual([]);
    });
});
