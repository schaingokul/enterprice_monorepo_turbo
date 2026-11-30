
import React from 'react';

import { FormInput } from './fields/FormInput.web';
import { FormDropdown } from './fields/FormDropdown.web';
import { FormRadioGroup } from './fields/FormRadioGroup.web';
import { FormSwitch } from './fields/FormSwitch.web';
import { FormHeader } from './fields/FormHeader.web';

import { FormDatePicker } from './fields/FormDatePicker.web';
import { FormUpload } from './fields/FormUpload.web';

const PasswordInput: React.FC<any> = (props) => (
  <FormInput {...props} secureTextEntry />
);

const NumberInput: React.FC<any> = (props) => (
  <FormInput {...props} keyboardType="numeric" />
);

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
    return this.components[type] ?? null;
  }
}

export const componentRegistry = new Registry();
