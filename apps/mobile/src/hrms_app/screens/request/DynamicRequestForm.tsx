import React from 'react';
import { View, Text } from 'react-native';

export interface DynamicRequestFormProps {
  formId: string;
}

const DynamicRequestForm: React.FC<DynamicRequestFormProps> = ({
  formId,
}) => {
  return (
    <View>
      <Text>Dynamic Request Form</Text>
      <Text>Form ID: {formId}</Text>
    </View>
  );
};

export default DynamicRequestForm;