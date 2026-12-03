<?php

namespace App\Services\Ogc;

use App\Support\Ogc\DataInputValue;

class ProcessInputPayloadBuilder
{
    /**
     * @param  array<string, mixed>  $fields
     * @param  array<string, mixed>  $inputs
     * @return array<string, mixed>
     */
    public function build(array $fields, array $inputs): array
    {
        $payload = [];

        foreach ($inputs as $name => $value) {
            $field = $fields[$name] ?? null;

            if (! is_array($field)) {
                $payload[$name] = $value;

                continue;
            }

            $kind = $field['kind'] ?? null;
            $isWrapped = is_array($value) && array_key_exists('value', $value);

            if ($kind === 'oneOf' && $isWrapped) {
                $payload[$name] = [
                    'value' => is_array($value['value'])
                        ? $this->propertiesContent(
                            $this->selectedVariantFields($field, $value['variant'] ?? null),
                            $value['value'],
                        )
                        : $value['value'],
                ];

                continue;
            }

            if ($kind === 'object' && $isWrapped && is_array($value['value'])) {
                $payload[$name] = [
                    ...$value,
                    'value' => $this->propertiesContent($field['fields'] ?? [], $value['value']),
                ];

                continue;
            }

            $payload[$name] = $this->structuredContent($field, $value);
        }

        return $payload;
    }

    /**
     * The OGC qualified value wrapper is valid only for a whole input, so file
     * content nested in a structured value is sent as the encoded content itself.
     *
     * @param  array<string, mixed>  $field
     */
    private function nestedContent(array $field, mixed $value): mixed
    {
        if (DataInputValue::appliesTo($field) && DataInputValue::isQualifiedValue($value)) {
            return $value['value'];
        }

        return $this->structuredContent($field, $value);
    }

    /**
     * @param  array<string, mixed>  $field
     */
    private function structuredContent(array $field, mixed $value): mixed
    {
        $kind = $field['kind'] ?? null;

        if ($kind === 'object' && is_array($value) && ! array_is_list($value)) {
            return $this->propertiesContent($field['fields'] ?? [], $value);
        }

        if ($kind === 'array_object' && is_array($value) && array_is_list($value)) {
            return array_map(
                fn (mixed $item): mixed => is_array($item) && ! array_is_list($item)
                    ? $this->propertiesContent($field['fields'] ?? [], $item)
                    : $item,
                $value,
            );
        }

        return $value;
    }

    /**
     * @param  array<int|string, mixed>  $values
     * @return array<int|string, mixed>
     */
    private function propertiesContent(mixed $fields, array $values): array
    {
        $fields = is_array($fields) ? $fields : [];
        $content = [];

        foreach ($values as $name => $value) {
            $field = $fields[$name] ?? null;
            $content[$name] = is_array($field)
                ? $this->nestedContent($field, $value)
                : $value;
        }

        return $content;
    }

    /**
     * @param  array<string, mixed>  $field
     * @return array<string, mixed>
     */
    private function selectedVariantFields(array $field, mixed $variantId): array
    {
        if (! is_string($variantId) && ! is_int($variantId)) {
            return [];
        }

        foreach ($field['variants'] ?? [] as $variant) {
            if (is_array($variant) && (string) ($variant['id'] ?? '') === (string) $variantId) {
                return is_array($variant['fields'] ?? null) ? $variant['fields'] : [];
            }
        }

        return [];
    }
}
