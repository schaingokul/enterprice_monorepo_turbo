import React from 'react';
import { ScrollView, StyleSheet, Alert, View } from 'react-native';
import { DynamicFormEngine } from '../form-engine';
import { personalInfoSchema } from '@repo/form-engine';
import { SafeAreaView } from 'react-native-safe-area-context';

export const PersonalInfoFormScreen = () => {
  const handleSubmit = (formData: Record<string, any>) => {
    console.log('Submitted Personal Info:', formData);
    Alert.alert('Success', 'Personal information saved successfully!');
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formContainer}>
          <DynamicFormEngine
            schema={personalInfoSchema}
            onSubmit={handleSubmit}
            submitButtonText="Save Information"
          />
        </View>
      </ScrollView>
 </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6F9',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexGrow: 1,
    backgroundColor: '#F3F6F9',
    paddingBottom:70
  },
  formContainer: {
    width: '100%',
  },
});