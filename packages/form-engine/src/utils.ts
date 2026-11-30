import * as Yup from 'yup';
import type { FieldCondition, FormFieldSchema } from './types';

export const isFieldVisible = (
  condition?: FieldCondition,
  formValues: Record<string, any> = {}
): boolean => {
  if (!condition) return true;
  const targetFieldValue = formValues[condition.field];

  if (condition.equals !== undefined) {
    return targetFieldValue === condition.equals;
  }
  if (condition.in !== undefined) {
    return condition.in.includes(targetFieldValue);
  }

  return true;
};

export const buildValidationSchema = (
  fields: FormFieldSchema[],
  formValues: Record<string, any>
) => {
  const shape: Record<string, Yup.AnySchema> = {};

  fields.forEach((field) => {
    if (!isFieldVisible(field.visibleIf, formValues)) return;

    let validator: Yup.AnySchema = Yup.mixed();

    if (field.type === 'text' || field.type === 'password') {
      validator = Yup.string();
      if (field.validation?.min) {
        validator = (validator as Yup.StringSchema).min(field.validation.min);
      }
    }

    if (field.validation?.required) {
      validator = validator.required(field.validation.message || `${field.label} is required`);
    }

    shape[field.id] = validator;
  });

  return Yup.object().shape(shape);
};