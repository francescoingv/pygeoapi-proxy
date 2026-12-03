import { useState } from 'react';

import { ContentTransition } from '@/components/content-transition';
import {
    OgcFieldError,
    OgcFieldWarning,
    OgcValidationControl,
    ogcValidationControlClassName,
    ogcValidationDataState,
    ogcValidationFieldClassName,
} from '@/components/ogc/field-validation-feedback';
import ReadOnlyFieldValue from '@/components/ogc/read-only-field-value';
import SectionFieldSet from '@/components/ogc/section-field-set';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { useTranslation } from '@/hooks/use-translation';
import { runUiTransition } from '@/lib/motion';
import {
    expectedFileExtensions,
    fieldDisplayLabel,
    fileInputAccept,
    hasExpectedFileExtension,
    isRequiredField,
    referenceDisplayLabel,
} from '@/lib/ogc-fields';
import { errorIdForPath, fieldError } from '@/lib/ogc-form-errors';
import type { OgcFieldValidationController } from '@/lib/ogc-form-validation';
import { cn } from '@/lib/utils';
import type { OgcNormalizedField } from '@/types';

type InputMode = 'inline' | 'reference' | 'upload';

export default function DataInputField({
    field,
    value,
    onChange,
    path,
    validation,
    readOnly = false,
    allowReference = true,
}: {
    field: OgcNormalizedField;
    value: unknown;
    onChange: (value: unknown) => void;
    path: string;
    validation: OgcFieldValidationController;
    readOnly?: boolean;
    /** OGC links describe a whole input, so nested data inputs offer no URL mode. */
    allowReference?: boolean;
}) {
    const { t } = useTranslation();
    const [mode, setMode] = useState<InputMode>(() =>
        initialMode(value, field, allowReference),
    );
    const selectedReference = isHrefValue(value) ? value.href : '';
    const error = fieldError(validation.errors, path);
    const errorId = errorIdForPath(path);
    const uploadedFileName = uploadedInputFileName(value);
    const fileWarning =
        uploadedFileName !== null &&
        !hasExpectedFileExtension(uploadedFileName, field.mediaType)
            ? t('ogc.unexpectedFileExtension', {
                  file: uploadedFileName,
                  extensions: expectedFileExtensions(field.mediaType).join(
                      ', ',
                  ),
              })
            : undefined;
    const fileWarningId = `${errorId}-file-type`;
    const state = validation.stateFor(path, error);

    if (readOnly) {
        const reference = field.references?.find(
            (item) => item.href === selectedReference,
        );
        const binary =
            typeof value === 'object' &&
            value !== null &&
            'encoding' in value &&
            value.encoding === 'base64';

        return (
            <ReadOnlyFieldValue
                field={field}
                path={path}
                value={
                    isHrefValue(value)
                        ? reference
                            ? referenceDisplayLabel(reference)
                            : value.href
                        : binary
                          ? t('jobs.inputBinaryContent')
                          : inlineValue(value)
                }
            />
        );
    }

    function changeMode(nextMode: string) {
        if (
            nextMode === 'inline' ||
            nextMode === 'reference' ||
            nextMode === 'upload'
        ) {
            runUiTransition(() => {
                validation.resetPathPrefix(path);
                setMode(nextMode);
            });
        }
    }

    function setReference(href: string) {
        const reference = field.references?.find(
            (option) => option.href === href,
        );

        onChange({
            href,
            type: reference?.mediaType ?? field.mediaType ?? undefined,
        });
    }

    function selectReference(href: string) {
        setReference(href);
        validation.valuesReplaced(path);
    }

    function readFile(file: File | null) {
        if (!file) {
            return;
        }

        const reader = new FileReader();

        reader.onload = () => {
            const result = String(reader.result ?? '');
            const content = result.slice(result.indexOf(',') + 1);
            const metadata = {
                __inputFileName: file.name,
                __inputFileContent: content,
                __inputFileEncoding: 'base64',
            };

            if (isBinaryInput(field, file)) {
                onChange({
                    value: content,
                    mediaType: file.type || field.mediaType || undefined,
                    encoding: 'base64',
                    ...metadata,
                });

                return;
            }

            const text = new TextDecoder().decode(
                Uint8Array.from(atob(content), (character) =>
                    character.charCodeAt(0),
                ),
            );
            onChange({ ...qualifiedValue(field, text), ...metadata });
        };

        reader.readAsDataURL(file);
    }

    return (
        <ContentTransition default="none" update="content-change">
            <SectionFieldSet
                label={fieldDisplayLabel(field)}
                required={isRequiredField(field)}
                supportReference={field.name}
                description={field.description}
                validationState={state}
            >
                <ToggleGroup
                    type="single"
                    value={mode}
                    onValueChange={changeMode}
                    className="flex-wrap justify-start"
                >
                    <ToggleGroupItem value="inline">
                        {t('ogc.inline')}
                    </ToggleGroupItem>
                    {allowReference ? (
                        <ToggleGroupItem value="reference">URL</ToggleGroupItem>
                    ) : null}
                    <ToggleGroupItem value="upload">
                        {t('ogc.upload')}
                    </ToggleGroupItem>
                </ToggleGroup>

                <FieldGroup className="min-w-0">
                    {mode === 'inline' ? (
                        <Field
                            className={cn(
                                'min-w-0',
                                ogcValidationFieldClassName(state),
                            )}
                            data-invalid={
                                state === 'invalid' ? true : undefined
                            }
                        >
                            <FieldLabel>{t('ogc.value')}</FieldLabel>
                            <OgcValidationControl
                                state={state}
                                validLabel={validation.validLabel}
                            >
                                <Textarea
                                    className={cn(
                                        'min-w-0',
                                        ogcValidationControlClassName(state),
                                    )}
                                    data-field-path={path}
                                    data-validation-state={ogcValidationDataState(
                                        state,
                                    )}
                                    aria-invalid={
                                        state === 'invalid' ? true : undefined
                                    }
                                    aria-describedby={
                                        error ? errorId : undefined
                                    }
                                    value={inlineValue(value)}
                                    onChange={(event) =>
                                        onChange(
                                            qualifiedValue(
                                                field,
                                                event.target.value,
                                            ),
                                        )
                                    }
                                />
                            </OgcValidationControl>
                        </Field>
                    ) : null}

                    {mode === 'reference' ? (
                        <Field
                            className={cn(
                                'min-w-0',
                                ogcValidationFieldClassName(state),
                            )}
                            data-invalid={
                                state === 'invalid' ? true : undefined
                            }
                        >
                            <FieldLabel>{t('ogc.referenceUrl')}</FieldLabel>
                            {field.references && field.references.length > 0 ? (
                                <OgcValidationControl
                                    state={state}
                                    validLabel={validation.validLabel}
                                    hasBuiltInEndIcon
                                >
                                    <Select
                                        value={selectedReference || undefined}
                                        onValueChange={selectReference}
                                    >
                                        <SelectTrigger
                                            className={cn(
                                                'w-full min-w-0',
                                                ogcValidationControlClassName(
                                                    state,
                                                    true,
                                                ),
                                            )}
                                            data-field-path={path}
                                            data-validation-state={ogcValidationDataState(
                                                state,
                                            )}
                                            aria-invalid={
                                                state === 'invalid'
                                                    ? true
                                                    : undefined
                                            }
                                            aria-describedby={
                                                error ? errorId : undefined
                                            }
                                        >
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                {field.references.map(
                                                    (reference) => (
                                                        <SelectItem
                                                            key={reference.href}
                                                            value={
                                                                reference.href
                                                            }
                                                        >
                                                            {referenceDisplayLabel(
                                                                reference,
                                                            )}
                                                        </SelectItem>
                                                    ),
                                                )}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </OgcValidationControl>
                            ) : null}
                            <OgcValidationControl
                                state={state}
                                validLabel={validation.validLabel}
                            >
                                <Input
                                    type="url"
                                    className={cn(
                                        'min-w-0',
                                        ogcValidationControlClassName(state),
                                    )}
                                    data-field-path={path}
                                    data-validation-state={ogcValidationDataState(
                                        state,
                                    )}
                                    aria-invalid={
                                        state === 'invalid' ? true : undefined
                                    }
                                    aria-describedby={
                                        error ? errorId : undefined
                                    }
                                    value={selectedReference}
                                    onChange={(event) =>
                                        setReference(event.target.value)
                                    }
                                />
                            </OgcValidationControl>
                        </Field>
                    ) : null}

                    {mode === 'upload' ? (
                        <Field
                            className={cn(
                                'min-w-0',
                                ogcValidationFieldClassName(state),
                            )}
                            data-invalid={
                                state === 'invalid' ? true : undefined
                            }
                        >
                            <FieldLabel>{t('ogc.file')}</FieldLabel>
                            <OgcValidationControl
                                state={state}
                                validLabel={validation.validLabel}
                            >
                                <Input
                                    type="file"
                                    className={cn(
                                        'min-w-0',
                                        ogcValidationControlClassName(state),
                                    )}
                                    data-field-path={path}
                                    data-validation-state={ogcValidationDataState(
                                        state,
                                    )}
                                    aria-invalid={
                                        state === 'invalid' ? true : undefined
                                    }
                                    aria-describedby={
                                        [
                                            error ? errorId : null,
                                            fileWarning ? fileWarningId : null,
                                        ]
                                            .filter(Boolean)
                                            .join(' ') || undefined
                                    }
                                    accept={fileInputAccept(field.mediaType)}
                                    onChange={(event) =>
                                        readFile(
                                            event.target.files?.item(0) ?? null,
                                        )
                                    }
                                />
                            </OgcValidationControl>
                            <OgcFieldWarning
                                id={fileWarningId}
                                message={fileWarning}
                            />
                        </Field>
                    ) : null}
                </FieldGroup>
                <OgcFieldError id={errorId} message={error} />
            </SectionFieldSet>
        </ContentTransition>
    );
}

function initialMode(
    value: unknown,
    field: OgcNormalizedField,
    allowReference: boolean,
): InputMode {
    if (!allowReference) {
        return 'inline';
    }

    if (isHrefValue(value)) {
        return 'reference';
    }

    return field.references?.length ? 'reference' : 'inline';
}

function qualifiedValue(
    field: OgcNormalizedField,
    rawValue: string,
): Record<string, unknown> {
    return {
        value: parseJsonIfNeeded(field, rawValue),
        mediaType: field.mediaType ?? undefined,
        encoding:
            field.contentEncoding && field.contentEncoding !== 'binary'
                ? field.contentEncoding
                : undefined,
    };
}

function parseJsonIfNeeded(
    field: OgcNormalizedField,
    rawValue: string,
): unknown {
    if (!field.mediaType?.includes('json')) {
        return rawValue;
    }

    try {
        return JSON.parse(rawValue);
    } catch {
        return rawValue;
    }
}

function inlineValue(value: unknown): string {
    if (isQualifiedValue(value)) {
        return typeof value.value === 'string'
            ? value.value
            : JSON.stringify(value.value, null, 2);
    }

    return typeof value === 'string' ? value : '';
}

function isBinaryInput(field: OgcNormalizedField, file: File): boolean {
    return (
        field.contentEncoding === 'binary' ||
        Boolean(
            field.mediaType &&
            !field.mediaType.includes('json') &&
            !field.mediaType.startsWith('text/'),
        ) ||
        Boolean(
            file.type &&
            !file.type.includes('json') &&
            !file.type.startsWith('text/'),
        )
    );
}

function uploadedInputFileName(value: unknown): string | null {
    return typeof value === 'object' &&
        value !== null &&
        '__inputFileName' in value &&
        typeof value.__inputFileName === 'string'
        ? value.__inputFileName
        : null;
}

function isHrefValue(value: unknown): value is { href: string; type?: string } {
    return (
        typeof value === 'object' &&
        value !== null &&
        'href' in value &&
        typeof value.href === 'string'
    );
}

function isQualifiedValue(value: unknown): value is { value: unknown } {
    return typeof value === 'object' && value !== null && 'value' in value;
}
