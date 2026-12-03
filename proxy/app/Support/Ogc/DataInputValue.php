<?php

namespace App\Support\Ogc;

/**
 * Values of inputs the form collects as inline content, an upload or a URL.
 *
 * Such inputs are submitted as an OGC qualified value (`{value, mediaType, encoding}`)
 * or link (`{href, type}`), while the process schema describes only the content.
 */
final class DataInputValue
{
    /**
     * @var list<string>
     */
    private const StructuredKinds = ['object', 'oneOf', 'array_object', 'array_table'];

    /**
     * @param  array<string, mixed>  $field
     */
    public static function appliesTo(array $field): bool
    {
        if (in_array($field['kind'] ?? 'scalar', self::StructuredKinds, true)) {
            return false;
        }

        return (is_string($field['mediaType'] ?? null) && $field['mediaType'] !== '')
            || ($field['contentEncoding'] ?? null) === 'binary'
            || ! empty($field['references']);
    }

    public static function isLink(mixed $value): bool
    {
        return is_array($value) && array_key_exists('href', $value);
    }

    public static function isQualifiedValue(mixed $value): bool
    {
        return is_array($value) && array_key_exists('value', $value);
    }

    public static function isBlank(mixed $value): bool
    {
        if (self::isLink($value)) {
            return self::isBlankScalar($value['href']);
        }

        if (self::isQualifiedValue($value)) {
            return self::isBlankScalar($value['value']);
        }

        return false;
    }

    public static function isBlankScalar(mixed $value): bool
    {
        return $value === null
            || (is_string($value) && trim($value) === '');
    }
}
