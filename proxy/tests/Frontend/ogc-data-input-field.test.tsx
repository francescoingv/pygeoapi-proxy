import { expect, test } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';

import SchemaFieldRenderer from '../../resources/js/components/ogc/schema-field-renderer';
import type { OgcFieldValidationController } from '../../resources/js/lib/ogc-form-validation';
import type { OgcNormalizedField } from '../../resources/js/types';

const validation: OgcFieldValidationController = {
    errors: {},
    validLabel: '',
    stateFor: () => 'neutral',
    fieldChanged: () => undefined,
    resetPathPrefix: () => undefined,
    valuesReplaced: () => undefined,
};

const fileField = (name: string): OgcNormalizedField => ({
    name,
    title: name,
    kind: 'scalar',
    type: 'string',
    mediaType: 'application/zip',
    contentEncoding: 'binary',
});

function inputModes(field: OgcNormalizedField): string[] {
    const html = renderToStaticMarkup(
        <SchemaFieldRenderer
            field={field}
            value={undefined}
            path={'inputs.' + field.name}
            validation={validation}
            onChange={() => undefined}
            topLevel
        />,
    );

    return Array.from(
        html.matchAll(/<button\b[^>]*role="radio"[^>]*>([\s\S]*?)<\/button>/g),
        ([, label]) => label.replace(/<[^>]+>/g, '').trim(),
    );
}

test('offers a reference URL only for top-level file inputs', () => {
    expect(inputModes(fileField('zipFile'))).toEqual([
        'Inline',
        'URL',
        'Upload',
    ]);
    expect(
        inputModes({
            name: 'set_of_shapeFile',
            title: 'Shapefile',
            kind: 'object',
            fields: { shp: { ...fileField('shp'), required: true } },
        }),
    ).toEqual(['Inline', 'Upload']);
});
