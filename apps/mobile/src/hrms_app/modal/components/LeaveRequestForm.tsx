
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

// =====================================================
// TYPES
// =====================================================

export interface LeaveRequestData {
  readonly employeeName: string;
  readonly leaveType: string;
  readonly fromDate: string;
  readonly toDate: string;
  readonly reason: string;
}

interface LeaveRequestFormProps {
  readonly onSubmit: (
    data: LeaveRequestData,
  ) => void | Promise<void>;

  readonly onClose?: () => void;
  readonly isSubmitting?: boolean;
}

// =====================================================
// CONSTANTS
// =====================================================

const LEAVE_TYPES = [
  'Casual Leave',
  'Sick Leave',
  'Earned Leave',
  'Privilege Leave',
  'Unpaid Leave',
];

// =====================================================
// COMPONENT
// =====================================================

export const LeaveRequestForm: React.FC<
  LeaveRequestFormProps
> = ({
  onSubmit,
  onClose,
  isSubmitting = false,
}) => {
  const insets = useSafeAreaInsets();

  // ===================================================
  // FORM STATE
  // ===================================================

  const [employeeName, setEmployeeName] = useState('');
  const [leaveType, setLeaveType] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');

  const [showLeaveTypes, setShowLeaveTypes] =
    useState(false);

  const [errors, setErrors] = useState<
    Partial<Record<keyof LeaveRequestData, string>>
  >({});

  // ===================================================
  // DATE VALIDATION
  // ===================================================

  const parseDate = (value: string): number | null => {
    const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(
      value,
    );

    if (!match) {
      return null;
    }

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);

    const date = new Date(year, month - 1, day);

    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month - 1 ||
      date.getDate() !== day
    ) {
      return null;
    }

    return date.getTime();
  };

  // ===================================================
  // FORM VALIDATION
  // ===================================================

  const validateForm = (): boolean => {
    const nextErrors: Partial<
      Record<keyof LeaveRequestData, string>
    > = {};

    if (!employeeName.trim()) {
      nextErrors.employeeName =
        'Employee name is required';
    }

    if (!leaveType) {
      nextErrors.leaveType =
        'Please select leave type';
    }

    const start = parseDate(fromDate);
    const end = parseDate(toDate);

    if (!fromDate.trim()) {
      nextErrors.fromDate = 'From date is required';
    } else if (start === null) {
      nextErrors.fromDate =
        'Use DD/MM/YYYY format';
    }

    if (!toDate.trim()) {
      nextErrors.toDate = 'To date is required';
    } else if (end === null) {
      nextErrors.toDate =
        'Use DD/MM/YYYY format';
    }

    if (
      start !== null &&
      end !== null &&
      end < start
    ) {
      nextErrors.toDate =
        'To date must be after from date';
    }

    if (!reason.trim()) {
      nextErrors.reason =
        'Please enter the reason';
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  // ===================================================
  // SUBMIT
  // ===================================================

  const handleSubmit = async () => {
    if (isSubmitting || !validateForm()) {
      return;
    }

    const data: LeaveRequestData = {
      employeeName: employeeName.trim(),
      leaveType,
      fromDate,
      toDate,
      reason: reason.trim(),
    };

    await onSubmit(data);
  };

  // ===================================================
  // FIELD COMPONENT
  // ===================================================

  const renderError = (
    field: keyof LeaveRequestData,
  ) => {
    if (!errors[field]) {
      return null;
    }

    return (
      <Text style={styles.errorText}>
        {errors[field]}
      </Text>
    );
  };

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : undefined
      }
    >
      <View
        style={[
          styles.content,
          {
            paddingBottom: Math.max(insets.bottom, 12),
          },
        ]}
      >

        {/* HEADER */}

        <View style={styles.header}>
          <View>
            <Text style={styles.title}>
              Leave Request
            </Text>

            <Text style={styles.subtitle}>
              Fill in the details to apply for leave
            </Text>
          </View>

          <Pressable
            style={styles.closeButton}
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel="Close form"
          >
            <Text style={styles.closeText}>×</Text>
          </Pressable>
        </View>

        {/* FORM */}

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >

          {/* EMPLOYEE NAME */}

          <View style={styles.field}>
            <Text style={styles.label}>
              Employee Name *
            </Text>

            <TextInput
              style={styles.input}
              value={employeeName}
              onChangeText={setEmployeeName}
              placeholder="Enter employee name"
              placeholderTextColor="#9AA4B2"
              autoCapitalize="words"
            />

            {renderError('employeeName')}
          </View>

          {/* LEAVE TYPE */}

          <View style={styles.field}>
            <Text style={styles.label}>
              Leave Type *
            </Text>

            <Pressable
              style={styles.dropdown}
              onPress={() =>
                setShowLeaveTypes(!showLeaveTypes)
              }
            >
              <Text
                style={[
                  styles.dropdownText,
                  !leaveType && styles.placeholder,
                ]}
              >
                {leaveType || 'Select leave type'}
              </Text>

              <Text style={styles.dropdownIcon}>
                {showLeaveTypes ? '⌃' : '⌄'}
              </Text>
            </Pressable>

            {showLeaveTypes && (
              <View style={styles.dropdownOptions}>
                {LEAVE_TYPES.map(type => (
                  <Pressable
                    key={type}
                    style={styles.dropdownOption}
                    onPress={() => {
                      setLeaveType(type);
                      setShowLeaveTypes(false);

                      setErrors(previous => ({
                        ...previous,
                        leaveType: undefined,
                      }));
                    }}
                  >
                    <Text
                      style={[
                        styles.dropdownOptionText,
                        leaveType === type &&
                          styles.selectedOption,
                      ]}
                    >
                      {type}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}

            {renderError('leaveType')}
          </View>

          {/* FROM AND TO DATE */}

          <View style={styles.dateRow}>

            <View style={[styles.field, styles.dateField]}>
              <Text style={styles.label}>
                From Date *
              </Text>

              <TextInput
                style={styles.input}
                value={fromDate}
                onChangeText={setFromDate}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#9AA4B2"
                keyboardType="numeric"
                maxLength={10}
              />

              {renderError('fromDate')}
            </View>

            <View style={[styles.field, styles.dateField]}>
              <Text style={styles.label}>
                To Date *
              </Text>

              <TextInput
                style={styles.input}
                value={toDate}
                onChangeText={setToDate}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#9AA4B2"
                keyboardType="numeric"
                maxLength={10}
              />

              {renderError('toDate')}
            </View>

          </View>

          {/* REASON */}

          <View style={styles.field}>
            <Text style={styles.label}>
              Reason *
            </Text>

            <TextInput
              style={styles.textArea}
              value={reason}
              onChangeText={setReason}
              placeholder="Enter reason for leave..."
              placeholderTextColor="#9AA4B2"
              multiline
              textAlignVertical="top"
              maxLength={500}
            />

            {renderError('reason')}

            <Text style={styles.characterCount}>
              {reason.length}/500
            </Text>
          </View>

        </ScrollView>

        {/* FOOTER */}

        <View style={styles.footer}>
          <Pressable
            style={styles.cancelButton}
            onPress={onClose}
            disabled={isSubmitting}
          >
            <Text style={styles.cancelText}>
              Cancel
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.submitButton,
              isSubmitting && styles.disabledButton,
            ]}
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            <Text style={styles.submitText}>
              {isSubmitting
                ? 'Submitting...'
                : 'Submit Request'}
            </Text>
          </Pressable>
        </View>

      </View>
    </KeyboardAvoidingView>
  );
};

// =====================================================
// STYLES
// =====================================================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    width: '100%',
    minHeight: 0,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    overflow: 'hidden',
  },

  content: {
    flex: 1,
    minHeight: 0,
    paddingHorizontal: 20,
    paddingTop: 24,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 24,
  },

  title: {
    fontSize: 21,
    fontWeight: '700',
    color: '#172B4D',
  },

  subtitle: {
    fontSize: 13,
    color: '#788497',
    marginTop: 5,
  },

  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F2F4F7',
    alignItems: 'center',
    justifyContent: 'center',
  },

  closeText: {
    fontSize: 25,
    color: '#687385',
    lineHeight: 29,
  },

  scroll: {
    flex: 1,
    minHeight: 0,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  field: {
    width: '100%',
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#344054',
    marginBottom: 8,
  },

  input: {
    width: '100%',
    height: 48,
    borderWidth: 1,
    borderColor: '#DCE2E9',
    borderRadius: 10,
    paddingHorizontal: 13,
    fontSize: 14,
    color: '#26364A',
    backgroundColor: '#FFFFFF',
  },

  dropdown: {
    height: 48,
    borderWidth: 1,
    borderColor: '#DCE2E9',
    borderRadius: 10,
    paddingHorizontal: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  dropdownText: {
    fontSize: 14,
    color: '#26364A',
  },

  placeholder: {
    color: '#9AA4B2',
  },

  dropdownIcon: {
    fontSize: 20,
    color: '#687385',
  },

  dropdownOptions: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: '#E8EDF2',
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },

  dropdownOption: {
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E8EDF2',
  },

  dropdownOptionText: {
    fontSize: 14,
    color: '#344054',
  },

  selectedOption: {
    color: '#20A45B',
    fontWeight: '700',
  },

  dateRow: {
    flexDirection: 'row',
    gap: 12,
  },

  dateField: {
    flex: 1,
  },

  textArea: {
    width: '100%',
    minHeight: 110,
    borderWidth: 1,
    borderColor: '#DCE2E9',
    borderRadius: 10,
    padding: 13,
    fontSize: 14,
    color: '#26364A',
    backgroundColor: '#FFFFFF',
  },

  characterCount: {
    textAlign: 'right',
    color: '#98A2B3',
    fontSize: 11,
    marginTop: 5,
  },

  errorText: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 5,
  },

  footer: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#EDF0F3',
  },

  cancelButton: {
    flex: 1,
    height: 50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DCE2E9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475467',
  },

  submitButton: {
    flex: 1.5,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#20A45B',
    alignItems: 'center',
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.6,
  },

  submitText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

});
