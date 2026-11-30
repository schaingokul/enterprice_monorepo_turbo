import React, { useState } from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  View,
  Modal,
} from 'react-native';
import DateTimePicker, { DateTimePickerChangeEvent } from '@react-native-community/datetimepicker';
import Icon from 'react-native-vector-icons/Feather';
import { BaseFieldWrapper } from './BaseFieldWrapper';

export const FormDatePicker: React.FC<any> = ({
  value,
  onChange,
  placeholder = 'Select Date',
  error,
}) => {
  const [showPicker, setShowPicker] = useState(false);
  const [tempDate, setTempDate] = useState<Date>(value ? new Date(value) : new Date());

  const selectedDate = value ? new Date(value) : new Date();

  // Exactly matches: (event: DateTimePickerChangeEvent, date: Date) => void
  const handleValueChange = (_event: DateTimePickerChangeEvent, date: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
      if (date) {
        const formattedDate = date.toISOString().split('T')[0];
        onChange(formattedDate);
      }
    } else {
      if (date) {
        setTempDate(date);
      }
    }
  };

  const handleDismiss = () => {
    setShowPicker(false);
  };

  const handleIOSDone = () => {
    const formattedDate = tempDate.toISOString().split('T')[0];
    onChange(formattedDate);
    setShowPicker(false);
  };

  return (
    <BaseFieldWrapper error={error}>
      <TouchableOpacity
        style={styles.inputField}
        activeOpacity={0.7}
        onPress={() => {
          setTempDate(selectedDate);
          setShowPicker(true);
        }}
      >
        <Text style={[styles.inputText, !value && styles.placeholderText]}>
          {value || placeholder}
        </Text>
        <Icon name="calendar" size={18} color="#0d0d0d" />
      </TouchableOpacity>

      {/* Android Dialog */}
      {showPicker && Platform.OS === 'android' && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display="default"
          onValueChange={handleValueChange}
          onDismiss={handleDismiss}
        />
      )}

      {/* iOS Modal Spinner */}
      {showPicker && Platform.OS === 'ios' && (
        <Modal transparent animationType="slide" visible={showPicker}>
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPress={handleDismiss}
          >
            <View style={styles.modalContent}>
              <View style={styles.toolbar}>
                <TouchableOpacity onPress={handleDismiss}>
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleIOSDone}>
                  <Text style={styles.doneText}>Done</Text>
                </TouchableOpacity>
              </View>

              <DateTimePicker
                value={tempDate}
                mode="date"
                display="spinner"
                onValueChange={handleValueChange}
                onDismiss={handleDismiss}
                textColor="#0d0d0d"
                style={styles.iosPicker}
              />
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </BaseFieldWrapper>
  );
};

const styles = StyleSheet.create({
  inputField: {
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(58, 53, 53, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  inputText: { color: '#0d0d0d', fontSize: 16 },
  placeholderText: { color: '#0d0d0d' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#0d0d0d',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 20,
  },
  toolbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  cancelText: { color: '#FF5252', fontSize: 16 },
  doneText: { color: '#4CD964', fontSize: 16, fontWeight: '600' },
  iosPicker: {
    height: 200,
    width: '100%',
  },
});