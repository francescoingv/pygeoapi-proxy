<?php

use App\Services\Ogc\ProcessInputPayloadBuilder;
use App\Services\Ogc\ProcessSchemaNormalizer;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class);

test('it removes only the selected variant marker from one of inputs', function () {
    $fields = [
        'swinput.data' => [
            'kind' => 'oneOf',
        ],
    ];

    $inputs = [
        'swinput.data' => [
            'variant' => '1',
            'value' => [
                'ndat1' => 1,
                'kl' => 1,
                'iopen' => 0,
            ],
        ],
    ];

    expect(app(ProcessInputPayloadBuilder::class)->build($fields, $inputs))
        ->toBe([
            'swinput.data' => [
                'value' => [
                    'ndat1' => 1,
                    'kl' => 1,
                    'iopen' => 0,
                ],
            ],
        ]);
});

test('it preserves non one of OGC input representations', function () {
    $fields = [
        'sw.data' => [
            'kind' => 'array_table',
        ],
        'dataset' => [
            'kind' => 'scalar',
        ],
    ];

    $inputs = [
        'sw.data' => [['1000.', '1273.']],
        'dataset' => [
            'href' => 'https://example.test/data.csv',
            'type' => 'text/csv',
        ],
    ];

    expect(app(ProcessInputPayloadBuilder::class)->build($fields, $inputs))
        ->toBe($inputs);
});

test('it keeps the qualified value of a file input and sends file content nested in an object as the encoded string', function () {
    $fields = app(ProcessSchemaNormalizer::class)->normalize(ogcFixture('process-echo-file'))['fields'];
    $zip = ['value' => 'UEsDBA==', 'mediaType' => 'application/zip', 'encoding' => 'base64'];

    expect(app(ProcessInputPayloadBuilder::class)->build($fields, [
        'zipFile' => $zip,
        'set_of_shapeFile' => ['value' => [
            'shp' => ['value' => 'c2hw', 'mediaType' => 'application/vnd.shp', 'encoding' => 'base64'],
            'shx' => ['value' => 'c2h4', 'mediaType' => 'application/vnd.shx'],
            'dbf' => ['value' => 'ZGJm', 'mediaType' => 'application/vnd.dbf', 'encoding' => 'base64'],
        ]],
    ]))->toBe([
        'zipFile' => $zip,
        'set_of_shapeFile' => ['value' => [
            'shp' => 'c2hw',
            'shx' => 'c2h4',
            'dbf' => 'ZGJm',
        ]],
    ]);
});

test('it sends file content nested in one of variants and object rows as the encoded string', function () {
    $file = ['kind' => 'scalar', 'type' => 'string', 'contentEncoding' => 'binary'];
    $fields = [
        'source' => [
            'kind' => 'oneOf',
            'variants' => [
                ['id' => '0', 'fields' => ['text' => ['kind' => 'scalar', 'type' => 'string']]],
                ['id' => '1', 'fields' => ['raster' => $file]],
            ],
        ],
        'layers' => [
            'kind' => 'array_object',
            'fields' => ['name' => ['kind' => 'scalar', 'type' => 'string'], 'data' => $file],
        ],
    ];

    expect(app(ProcessInputPayloadBuilder::class)->build($fields, [
        'source' => ['variant' => '1', 'value' => ['raster' => ['value' => 'SUkqAA==', 'encoding' => 'base64']]],
        'layers' => [
            ['name' => 'first', 'data' => ['value' => 'Zmlyc3Q=', 'encoding' => 'base64']],
        ],
    ]))->toBe([
        'source' => ['value' => ['raster' => 'SUkqAA==']],
        'layers' => [
            ['name' => 'first', 'data' => 'Zmlyc3Q='],
        ],
    ]);
});
