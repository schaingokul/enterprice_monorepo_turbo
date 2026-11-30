export type FieldType =
  | 'text'
  | 'textarea'
  | 'password'
  | 'number'
  | 'dropdown'
  | 'date'
  | 'upload'
  | 'radio'
  | 'switch'
  | 'header';

export interface FieldCondition {
  field: string;
  equals?: any;
  in?: any[];
}

export interface ValidationRules {
  required?: boolean;
  min?: number;
  max?: number;
  message?: string;
}

export interface OptionItem {
  label: string;
  value: any;
}

export interface FormFieldSchema {
  id: string;
  type: FieldType | string;
  label: string;
  placeholder?: string;
  subtitle?: string;
  defaultValue?: any;
  icon?: string; // <--- ADD THIS LINE (Feather icon string, e.g., 'mail', 'lock', 'user')
  multiple?: boolean; // Also add this if using multi-select dropdowns
  options?: OptionItem[];
  visibleIf?: FieldCondition;
  validation?: ValidationRules;
}

export interface FormSchema {
  formId: string;
  title?: string;
  fields: FormFieldSchema[];
}