import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, ActivityIndicator } from 'react-native';
import DocumentPicker, { DocumentPickerResponse, types } from 'react-native-document-picker';
import Icon from 'react-native-vector-icons/Feather';
import { BaseFieldWrapper } from './BaseFieldWrapper';

export const FormUpload: React.FC<any> = ({
  value, // Expects file object or file name string
  onChange,
  placeholder = 'Upload Document',
  error,
}) => {
  const [loading, setLoading] = React.useState(false);

  const handleDocumentPick = async () => {
    try {
      setLoading(true);
      const res: DocumentPickerResponse[] = await DocumentPicker.pick({
        type: [types.pdf, types.images, types.docx],
      });

      if (res && res[0]) {
        const file = res[0];
        // Pass complete file payload (uri, name, type) to parent form handler
        onChange({
          uri: file.uri,
          name: file.name,
          type: file.type,
          size: file.size,
        });
      }
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        console.error('DocumentPicker Error: ', err);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClear = (e: any) => {
    e.stopPropagation();
    onChange(null);
  };

  // Extract display name whether value is a raw string or an object { name, uri }
  const fileName = typeof value === 'object' && value !== null ? value.name : value;

  return (
    <BaseFieldWrapper error={error}>
      <TouchableOpacity
        style={styles.inputField}
        activeOpacity={0.7}
        onPress={handleDocumentPick}
        disabled={loading}
      >
        <View style={styles.fileRow}>
          <Icon
            name={fileName ? 'file-text' : 'paperclip'}
            size={18}
            color={fileName ? '#000' : '#0d0d0d'}
            style={styles.leftIcon}
          />
          <Text
            style={[styles.inputText, !fileName && styles.placeholderText]}
            numberOfLines={1}
            ellipsizeMode="middle"
          >
            {fileName || placeholder}
          </Text>
        </View>

        {loading ? (
          <ActivityIndicator size="small" color="#000" />
        ) : fileName ? (
          <TouchableOpacity
            onPress={handleClear}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Icon name="x-circle" size={18} color="#000" />
          </TouchableOpacity>
        ) : (
          <Icon name="upload" size={18} color="#000" />
        )}
      </TouchableOpacity>
    </BaseFieldWrapper>
  );
};

const styles = StyleSheet.create({
  inputField: {
    minHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(47, 40, 40, 0.2)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    width: '100%',
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  leftIcon: {
    marginRight: 8,
  },
  inputText: {
    color: '#0d0d0d',
    fontSize: 16,
    flex: 1,
  },
  placeholderText: {
    color: '#000',
  },
});