import React from "react";
import { Field, SingleSelect, SingleSelectOption } from "@strapi/design-system";
import { useForm } from "@strapi/strapi/admin";
import { useIntl } from "react-intl";
import { extractSupportCategoryOptions } from "../utils/supportCatalogCategories";

type IntlLike =
  | string
  | {
      id?: string;
      defaultMessage?: string;
    }
  | undefined;

type CustomFieldInputProps = {
  attribute?: { type?: string };
  disabled?: boolean;
  error?: IntlLike;
  intlLabel?: IntlLike;
  label?: IntlLike;
  name: string;
  onChange: (event: {
    target: { name: string; value: unknown; type: string };
  }) => void;
  required?: boolean;
  value?: string;
};

function resolveMessage(
  formatMessage: ReturnType<typeof useIntl>["formatMessage"],
  descriptor: IntlLike,
  fallback: string,
) {
  if (!descriptor) return fallback;
  if (typeof descriptor === "string") return descriptor;

  const id = typeof descriptor.id === "string" ? descriptor.id : undefined;
  const defaultMessage =
    typeof descriptor.defaultMessage === "string"
      ? descriptor.defaultMessage
      : fallback;

  if (!id) return defaultMessage;

  try {
    return formatMessage({ id, defaultMessage });
  } catch {
    return defaultMessage;
  }
}

const SupportCategoryKeyInput = React.forwardRef<
  HTMLButtonElement,
  CustomFieldInputProps
>((props, ref) => {
  const {
    disabled,
    error,
    intlLabel,
    label,
    name,
    onChange,
    required,
    value = "",
  } = props;
  const { formatMessage } = useIntl();
  const formValues = useForm(
    "SupportCategoryKeyInput",
    (state) => (state?.values ?? {}) as Record<string, unknown>,
  );

  const options = React.useMemo(
    () => extractSupportCategoryOptions(formValues, name, value),
    [formValues, name, value],
  );

  const labelText = resolveMessage(
    formatMessage,
    intlLabel ?? label,
    "Category key",
  );
  const placeholderText = options.length
    ? "Select a category tab"
    : "Add tab categories in this catalog block first";
  const hintText = options.length
    ? "Loaded from Categories in this Support catalog block."
    : "Add at least one category row above, then select its Category key here.";
  const errorText = error ? resolveMessage(formatMessage, error, "") : "";

  const handleChange = (nextValue: string | number) => {
    onChange({
      target: {
        name,
        type: "string",
        value: nextValue == null ? "" : String(nextValue),
      },
    });
  };

  return (
    <Field.Root error={errorText || undefined} required={required} name={name}>
      <Field.Label>{labelText}</Field.Label>
      <SingleSelect
        ref={ref}
        disabled={disabled || options.length === 0}
        value={value || undefined}
        placeholder={placeholderText}
        onChange={handleChange}
        onClear={() => handleChange("")}
      >
        {options.map((option) => (
          <SingleSelectOption key={option.value} value={option.value}>
            {option.label}
          </SingleSelectOption>
        ))}
      </SingleSelect>
      <Field.Hint>{hintText}</Field.Hint>
      {errorText ? <Field.Error>{errorText}</Field.Error> : null}
    </Field.Root>
  );
});

SupportCategoryKeyInput.displayName = "SupportCategoryKeyInput";

export default SupportCategoryKeyInput;
