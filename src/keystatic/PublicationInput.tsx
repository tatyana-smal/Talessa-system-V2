"use client";

import { Radio, RadioGroup } from "@keystar/ui/radio";
import { Flex } from "@keystar/ui/layout";
import { fields, type FormFieldInputProps } from "@keystatic/core";
import { statusOptions, type Publication, type Status } from "./publicationField";

const dateLabel = "Publication date";

const optionalDate = fields.date({
  label: dateLabel,
  description: "The day the post was or will be published. Required only for Scheduled.",
});

const requiredDate = fields.date({
  label: dateLabel,
  description: "The post is planned to appear on the site on this day.",
  validation: { isRequired: true },
});

export function PublicationInput({
  label,
  description,
  value,
  onChange,
  autoFocus,
  forceValidation,
}: FormFieldInputProps<Publication> & { label: string; description: string }) {
  const DateInput = (value.status === "scheduled" ? requiredDate : optionalDate).Input;
  return (
    <Flex direction="column" gap="xlarge">
      <RadioGroup
        label={label}
        description={description}
        value={value.status}
        onChange={(status) => onChange({ status: status as Status, date: value.date })}
      >
        {statusOptions.map((option) => (
          <Radio key={option.value} value={option.value}>
            {option.label}
          </Radio>
        ))}
      </RadioGroup>
      <DateInput
        value={value.date}
        onChange={(date) => onChange({ status: value.status, date })}
        autoFocus={autoFocus}
        forceValidation={forceValidation}
      />
    </Flex>
  );
}
