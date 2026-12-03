<?php

use App\Services\Ogc\ProcessInputValidator;
use App\Services\Ogc\ProcessSchemaNormalizer;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

uses(TestCase::class, RefreshDatabase::class);

function normalizedOgcFields(string $fixture): array
{
    return app(ProcessSchemaNormalizer::class)->normalize(ogcFixture($fixture))['fields'];
}

test('it requires inputs with min occurs greater than zero', function () {
    $errors = app(ProcessInputValidator::class)->errors(
        normalizedOgcFields('process-conduit'),
        ['melt_composition' => ['value' => ['sio2' => 0.7]]],
    );

    expect($errors)->toHaveKey('inputs.volatiles');
});

test('it validates exclusive numeric bounds', function () {
    $fields = normalizedOgcFields('process-conduit');

    $tooLow = app(ProcessInputValidator::class)->errors($fields, [
        'melt_composition' => ['value' => ['sio2' => 0]],
    ]);
    $tooHigh = app(ProcessInputValidator::class)->errors($fields, [
        'melt_composition' => ['value' => ['sio2' => 1]],
    ]);

    expect($tooLow)->toHaveKey('inputs.melt_composition.value.sio2')
        ->and($tooHigh)->toHaveKey('inputs.melt_composition.value.sio2');
});

test('it validates array item counts', function () {
    $fields = normalizedOgcFields('process-pybox');

    $tooFew = app(ProcessInputValidator::class)->errors($fields, [
        'multiple_values' => [],
    ]);
    $tooMany = app(ProcessInputValidator::class)->errors($fields, [
        'multiple_values' => array_fill(0, 22, ['eps0' => 0.01, 'rhos' => 1000, 'ds' => 0.0001]),
    ]);

    expect($tooFew)->toHaveKey('inputs.multiple_values')
        ->and($tooMany)->toHaveKey('inputs.multiple_values');
});

test('it validates array table cell patterns', function () {
    $fields = normalizedOgcFields('process-solwcad');

    $errors = app(ProcessInputValidator::class)->errors($fields, [
        'sw.data' => [
            ['not-a-number', '1273.', '.0400', '.0200', '.7653', '.0032', '.1201', '.0027', '.0246', '.0006', '.0018', '.0132', '.0378', '.0306'],
        ],
    ]);

    expect($errors)->toHaveKey('inputs.sw.data.0.0');
});

test('it validates only the explicitly selected one of variant', function () {
    $errors = app(ProcessInputValidator::class)->errors(
        normalizedOgcFields('process-solwcad'),
        [
            'swinput.data' => [
                'variant' => '1',
                'value' => [
                    'ndat1' => 1,
                    'kl' => 1,
                ],
            ],
        ],
    );

    expect($errors)
        ->toHaveKey('inputs.swinput.data.value.iopen')
        ->not->toHaveKey('inputs.swinput.data.value.ndat2');
});

test('it requires the value wrapper for an explicitly selected one of variant', function () {
    $errors = app(ProcessInputValidator::class)->errors(
        normalizedOgcFields('process-solwcad'),
        [
            'swinput.data' => [
                'variant' => '1',
                'ndat1' => 1,
                'kl' => 1,
                'iopen' => 0,
            ],
        ],
    );

    expect($errors)->toHaveKey('inputs.swinput.data.value');
});

test('it rejects unknown one of variant identifiers at the selector path', function () {
    $errors = app(ProcessInputValidator::class)->errors(
        normalizedOgcFields('process-solwcad'),
        [
            'swinput.data' => [
                'variant' => '99',
                'value' => [
                    'ndat1' => 1,
                    'kl' => 1,
                    'iopen' => 0,
                ],
            ],
        ],
    );

    expect($errors)->toHaveKey('inputs.swinput.data.variant');
});

test('it accepts legacy one of input only when one fully valid variant matches', function () {
    $fields = normalizedOgcFields('process-solwcad');
    $variantZero = app(ProcessInputValidator::class)->errors($fields, [
        'swinput.data' => [
            'value' => [
                'ndat1' => 1,
                'ndat2' => 1,
                'kl' => 0,
            ],
        ],
    ]);
    $variantNegativeOne = app(ProcessInputValidator::class)->errors($fields, [
        'swinput.data' => [
            'value' => [
                'ndat1' => 1,
                'ndat2' => 1,
                'kl' => -1,
            ],
        ],
    ]);
    $ambiguous = app(ProcessInputValidator::class)->errors([
        'choice' => [
            'kind' => 'oneOf',
            'variants' => [
                [
                    'id' => '0',
                    'required' => ['name'],
                    'fields' => [
                        'name' => [
                            'kind' => 'scalar',
                            'type' => 'string',
                            'required' => true,
                        ],
                    ],
                ],
                [
                    'id' => '1',
                    'required' => ['name'],
                    'fields' => [
                        'name' => [
                            'kind' => 'scalar',
                            'type' => 'string',
                            'required' => true,
                        ],
                    ],
                ],
            ],
        ],
    ], [
        'choice' => [
            'value' => [
                'name' => 'same',
            ],
        ],
    ]);

    expect($variantZero)->not->toHaveKey('inputs.swinput.data')
        ->and($variantNegativeOne)->not->toHaveKey('inputs.swinput.data')
        ->and($ambiguous)->toHaveKey('inputs.choice');
});

test('it rejects legacy one of input when no complete variant matches', function () {
    $errors = app(ProcessInputValidator::class)->errors(
        normalizedOgcFields('process-solwcad'),
        [
            'swinput.data' => [
                'value' => [
                    'ndat1' => 1,
                    'kl' => 1,
                ],
            ],
        ],
    );

    expect($errors)->toHaveKey('inputs.swinput.data');
});

test('it rejects blank required array table cells', function () {
    $fields = normalizedOgcFields('process-solwcad');
    $row = array_fill(0, 14, null);

    $errors = app(ProcessInputValidator::class)->errors($fields, [
        'sw.data' => [$row],
    ]);

    expect($errors)->toHaveKey('inputs.sw.data.0.0');
});

test('it rejects undeclared top level inputs', function () {
    $errors = app(ProcessInputValidator::class)->errors([
        'known' => [
            'kind' => 'scalar',
            'type' => 'string',
        ],
    ], [
        'known' => 'value',
        'unknown' => 'value',
    ]);

    expect($errors)->toHaveKey('inputs.unknown');
});

test('it rejects values whose json type does not match the schema', function (
    string $type,
    mixed $value,
) {
    $errors = app(ProcessInputValidator::class)->errors([
        'value' => [
            'kind' => 'scalar',
            'type' => $type,
            'minOccurs' => 1,
        ],
    ], ['value' => $value]);

    expect($errors)->toHaveKey('inputs.value');
})->with([
    'numeric string for number' => ['number', '1.25'],
    'numeric string for integer' => ['integer', '1'],
    'fractional number for integer' => ['integer', 1.5],
    'number for string' => ['string', 123],
]);

test('it accepts json numbers that satisfy numeric schema types', function () {
    $validator = app(ProcessInputValidator::class);

    expect($validator->errors([
        'value' => [
            'kind' => 'scalar',
            'type' => 'number',
        ],
    ], ['value' => 1]))->toBe([])
        ->and($validator->errors([
            'value' => [
                'kind' => 'scalar',
                'type' => 'integer',
            ],
        ], ['value' => 1.0]))->toBe([]);
});

test('it compares enum numbers using json schema equality', function () {
    $validator = app(ProcessInputValidator::class);
    $fields = [
        'value' => [
            'kind' => 'enum',
            'options' => [0],
        ],
    ];

    expect($validator->errors($fields, ['value' => 0.0]))->toBe([])
        ->and($validator->errors($fields, ['value' => false]))
        ->toHaveKey('inputs.value');
});

test('it validates explicitly submitted blank optional values', function () {
    $validator = app(ProcessInputValidator::class);
    $fields = [
        'optional_number' => [
            'kind' => 'scalar',
            'type' => 'number',
        ],
        'optional_pattern' => [
            'kind' => 'scalar',
            'type' => 'string',
            'pattern' => '^value$',
        ],
    ];

    expect($validator->errors($fields, [
        'optional_number' => null,
        'optional_pattern' => '',
    ]))
        ->toHaveKey('inputs.optional_number')
        ->toHaveKey('inputs.optional_pattern');
});

test('it distinguishes json arrays from json objects', function () {
    $validator = app(ProcessInputValidator::class);
    $objectErrors = $validator->errors([
        'value' => [
            'kind' => 'object',
            'fields' => [],
        ],
    ], [
        'value' => [['unexpected-list-item']],
    ]);
    $arrayErrors = $validator->errors([
        'value' => [
            'kind' => 'array_object',
            'fields' => [],
        ],
    ], [
        'value' => ['unexpected' => []],
    ]);

    expect($objectErrors)->toHaveKey('inputs.value')
        ->and($arrayErrors)->toHaveKey('inputs.value');
});

test('it rejects additional object properties only when the schema forbids them', function () {
    $strictField = [
        'kind' => 'object',
        'additionalProperties' => false,
        'fields' => [
            'known' => [
                'kind' => 'scalar',
                'type' => 'string',
            ],
        ],
    ];
    $openField = [
        ...$strictField,
        'additionalProperties' => null,
    ];
    $inputs = [
        'value' => [
            'value' => [
                'known' => 'value',
                'unknown' => 'value',
            ],
        ],
    ];
    $validator = app(ProcessInputValidator::class);

    expect($validator->errors(['value' => $strictField], $inputs))
        ->toHaveKey('inputs.value.value.unknown')
        ->and($validator->errors(['value' => $openField], $inputs))
        ->toBe([]);
});

test('it rejects additional properties in pybox rows', function () {
    $errors = app(ProcessInputValidator::class)->errors(
        normalizedOgcFields('process-pybox'),
        [
            'multiple_values' => [[
                'eps0' => 0.01,
                'rhos' => 1000,
                'ds' => 0.0001,
                'unknown' => true,
            ]],
        ],
    );

    expect($errors)->toHaveKey('inputs.multiple_values.0.unknown');
});

test('it rejects solwcad rows that do not contain exactly fourteen cells', function () {
    $fields = normalizedOgcFields('process-solwcad');
    $validator = app(ProcessInputValidator::class);

    $tooShort = $validator->errors($fields, [
        'sw.data' => [array_fill(0, 13, '1.')],
    ]);
    $tooLong = $validator->errors($fields, [
        'sw.data' => [array_fill(0, 15, '1.')],
    ]);

    expect($tooShort)->toHaveKey('inputs.sw.data.0')
        ->and($tooLong)->toHaveKey('inputs.sw.data.0');
});

test('it requires the sum of pybox particle fractions to be below one', function () {
    $fields = normalizedOgcFields('process-pybox');
    $row = ['eps0' => 0.1, 'rhos' => 1000, 'ds' => 0.0001];
    $validator = app(ProcessInputValidator::class);

    $atLimit = $validator->errors($fields, [
        'multiple_values' => array_fill(0, 10, $row),
    ]);
    $belowLimit = $validator->errors($fields, [
        'multiple_values' => array_fill(0, 9, $row),
    ]);

    expect($atLimit)->toHaveKey('inputs.multiple_values')
        ->and($belowLimit)->not->toHaveKey('inputs.multiple_values');
});

test('it validates file inputs by their uploaded, inline or referenced content', function (array $inputs) {
    $errors = app(ProcessInputValidator::class)->errors(
        normalizedOgcFields('process-echo-file'),
        $inputs,
    );

    expect($errors)->toBe([]);
})->with([
    'uploaded zip' => [[
        'zipFile' => ['value' => 'UEsDBA==', 'mediaType' => 'application/zip', 'encoding' => 'base64'],
    ]],
    'inline zip' => [[
        'zipFile' => ['value' => 'UEsDBA==', 'mediaType' => 'application/zip'],
    ]],
    'referenced zip' => [[
        'zipFile' => ['href' => 'https://example.test/input.zip', 'type' => 'application/zip'],
    ]],
    'uploaded and inline shapefile parts' => [[
        'set_of_shapeFile' => ['value' => [
            'shp' => ['value' => 'c2hw', 'mediaType' => 'application/vnd.shp', 'encoding' => 'base64'],
            'shx' => ['value' => 'c2h4', 'mediaType' => 'application/vnd.shx'],
            'dbf' => ['value' => 'ZGJm', 'mediaType' => 'application/vnd.dbf', 'encoding' => 'base64'],
        ]],
    ]],
]);

test('it reports invalid file input content at the file input path', function (array $inputs, string $path, string $message) {
    $errors = app(ProcessInputValidator::class)->errors(
        normalizedOgcFields('process-echo-file'),
        $inputs,
    );

    expect($errors)->toBe([$path => $message]);
})->with([
    'non string content' => [
        ['zipFile' => ['value' => 42, 'encoding' => 'base64']],
        'inputs.zipFile',
        'This input must be a string.',
    ],
    'reference without an address' => [
        ['zipFile' => ['href' => null]],
        'inputs.zipFile',
        'This input is required.',
    ],
    'reference with a non string address' => [
        ['zipFile' => ['href' => ['https://example.test/input.zip']]],
        'inputs.zipFile',
        'This input must be a string.',
    ],
    'reference nested in an object' => [
        ['set_of_shapeFile' => ['value' => [
            'shp' => ['href' => 'https://example.test/input.shp'],
            'shx' => ['value' => 'c2h4'],
            'dbf' => ['value' => 'ZGJm'],
        ]]],
        'inputs.set_of_shapeFile.value.shp',
        'This input must be uploaded or entered inline.',
    ],
    'nested non string content' => [
        ['set_of_shapeFile' => ['value' => [
            'shp' => ['value' => 42],
            'shx' => ['value' => 'c2h4'],
            'dbf' => ['value' => 'ZGJm'],
        ]]],
        'inputs.set_of_shapeFile.value.shp',
        'This input must be a string.',
    ],
]);
