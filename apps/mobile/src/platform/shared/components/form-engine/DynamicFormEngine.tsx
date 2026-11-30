import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import type { FormSchema, } from '@repo/form-engine';
import { componentRegistry } from './componentRegistry';
import { isFieldVisible, buildValidationSchema } from '@repo/form-engine';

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
  if (customComponents) {
    Object.entries(customComponents).forEach(([type, comp]) => {
      componentRegistry.register(type, comp);
    });
  }

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: async (values, context, options) => {
      const dynamicYupSchema = buildValidationSchema(schema.fields, values);
      return yupResolver(dynamicYupSchema)(values, context, options);
    },
  });

  const formValues = watch();

  return (
    <View style={styles.container}>
      {schema.fields.map((fieldSchema) => {
        if (!isFieldVisible(fieldSchema.visibleIf, formValues)) {
          return null;
        }

        const Component = componentRegistry.get(fieldSchema.type);

        if (!Component) {
          console.warn(`[Form Engine] Unregistered field type: "${fieldSchema.type}"`);
          return null;
        }

        return (
          <Controller
            key={fieldSchema.id}
            control={control}
            name={fieldSchema.id}
            defaultValue={fieldSchema.defaultValue ?? ''}
            render={({ field: { onChange, value } }) => (
              <Component
                {...fieldSchema}
                value={value}
                onChange={onChange}
                error={errors[fieldSchema.id]?.message}
              />
            )}
          />
        );
      })}

      <TouchableOpacity
        style={styles.submitBtn}
        onPress={handleSubmit(onSubmit)}
        activeOpacity={0.8}
      >
        <Text style={styles.submitBtnText}>{submitButtonText}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: '100%'},
  submitBtn: {
    height: 40,
    backgroundColor: '#000000',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  submitBtnText: { color:  '#FFFFFF',fontSize: 16, fontWeight: '600' },
});