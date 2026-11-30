import React from 'react';
import { FormInput } from './fields';
import { FormDropdown } from './fields';
import { FormDatePicker } from './fields/FormDatePicker';
import { FormUpload } from './fields/FormUpload';
import { FormRadioGroup } from './fields';
import { FormSwitch } from './fields';
import { FormHeader } from './fields';

const PasswordInput: React.FC<any> = (props) =>
  React.createElement(FormInput, { ...props, secureTextEntry: true });

const NumberInput: React.FC<any> = (props) =>
  React.createElement(FormInput, { ...props, keyboardType: 'numeric' });

const DEFAULT_REGISTRY: Record<string, React.ComponentType<any>> = {
  text: FormInput,
  password: PasswordInput,
  number: NumberInput,
  dropdown: FormDropdown,
  date: FormDatePicker,
  upload: FormUpload,
  radio: FormRadioGroup,
  switch: FormSwitch,
  header: FormHeader,
};

class Registry {
  private components = { ...DEFAULT_REGISTRY };

  register(type: string, component: React.ComponentType<any>) {
    this.components[type] = component;
  }

  get(type: string): React.ComponentType<any> | null {
    return this.components[type] || null;
  }
}

export const componentRegistry = new Registry();