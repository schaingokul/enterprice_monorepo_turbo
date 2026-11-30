import React, { useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import type { FormSchema } from '@repo/form-engine/core';
import {
isFieldVisible,
buildValidationSchema,
} from '@repo/form-engine/core';

import { componentRegistry } from './componentRegistry';
import './DynamicFormEngine.web.css';

interface Props {
schema: FormSchema;
onSubmit: (data: Record<string, any>) => void;
submitButtonText?: string;
customComponents?: Record<string, React.ComponentType<any>>;
}

export const DynamicFormEngine: React.FC<Props> = ({
schema,
onSubmit,
submitButtonText = 'Submit',
customComponents,
}) => {
const {
control,
handleSubmit,
watch,
formState: { errors, isSubmitting },
} = useForm<Record<string, any>>({
resolver: async (values, context, options) => {
const dynamicYupSchema = buildValidationSchema(
schema.fields,
values,
);

  return yupResolver(dynamicYupSchema)(values, context, options);
},

});

// Register custom components when they change.
useEffect(() => {
if (!customComponents) return;

Object.entries(customComponents).forEach(([type, component]) => {
  componentRegistry.register(type, component);
});

}, [customComponents]);

const formValues = watch();

return (
<form
   className="dynamic-form"
   onSubmit={handleSubmit(onSubmit)}
   noValidate
 >
<div className="dynamic-form__grid">
{schema.fields.map((fieldSchema) => {
if (!isFieldVisible(fieldSchema.visibleIf, formValues)) {
return null;
}

      const Component = componentRegistry.get(fieldSchema.type);

      if (!Component) {
        console.warn(
          `[Form Engine] Unregistered field type: "${fieldSchema.type}"`,
        );
        return null;
      }

      return (
        <div
          className="dynamic-form__field"
          key={fieldSchema.id}
        >
          <Controller
            control={control}
            name={fieldSchema.id}
            defaultValue={
              fieldSchema.defaultValue ??
              (fieldSchema.multiple ? [] : '')
            }
            render={({ field: { onChange, onBlur, value, ref } }) => (
              <Component
                {...fieldSchema}
                value={value}
                onChange={onChange}
                onBlur={onBlur}
                inputRef={ref}
                error={
                  errors[fieldSchema.id]?.message as
                    | string
                    | undefined
                }
              />
            )}
          />
        </div>
      );
    })}
  </div>

  <div className="dynamic-form__actions">
    <button
      type="submit"
      className="dynamic-form__submit"
      disabled={isSubmitting}
    >
      {isSubmitting ? 'Saving...' : submitButtonText}
    </button>
  </div>
</form>

);
};

export default DynamicFormEngine;