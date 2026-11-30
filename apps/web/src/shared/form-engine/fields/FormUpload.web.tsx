
import React, { useRef, useState } from 'react';
import { FileText, Paperclip, Upload, XCircle } from 'lucide-react';
import { BaseFieldWrapper } from './BaseFieldWrapper.web';
import './FormUpload.web.css';

export interface WebUploadFile {
  uri: string;
  name: string;
  type: string;
  size: number;
  file: File;
}

interface FormUploadProps {
  value?: WebUploadFile | { name?: string; uri?: string } | string | null;
  onChange: (value: WebUploadFile | null) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

export const FormUpload: React.FC<FormUploadProps> = ({
  value,
  onChange,
  placeholder = 'Upload Document',
  error,
  disabled = false,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fileName =
    typeof value === 'string'
      ? value
      : value?.name ?? '';

  const handleDocumentPick = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      return;
    }

    setLoading(true);

    try {
      // Release the previous browser preview URL owned by this component.
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }

      const uri = URL.createObjectURL(selectedFile);
      objectUrlRef.current = uri;

      onChange({
        uri,
        name: selectedFile.name,
        type: selectedFile.type,
        size: selectedFile.size,
        file: selectedFile,
      });
    } finally {
      setLoading(false);

      // Allow selecting the same file again.
      event.target.value = '';
    }
  };

  const handleClear = () => {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    onChange(null);
  };

  return (
    <BaseFieldWrapper error={error}>
      <div className="form-upload">
        <button
          type="button"
          className="form-upload__pick"
          onClick={() => inputRef.current?.click()}
          disabled={disabled || loading}
          aria-label={placeholder}
        >
          <span className="form-upload__file-row">
            {fileName ? (
              <FileText size={18} className="form-upload__left-icon" />
            ) : (
              <Paperclip size={18} className="form-upload__left-icon" />
            )}

            <span
              className={`form-upload__name ${
                fileName ? '' : 'form-upload__placeholder'
              }`}
              title={fileName || placeholder}
            >
              {fileName || placeholder}
            </span>
          </span>

          {loading ? (
            <span className="form-upload__status">Loading...</span>
          ) : fileName ? (
            <span
              role="button"
              tabIndex={disabled ? -1 : 0}
              className="form-upload__clear"
              aria-label="Remove selected file"
              onClick={(event) => {
                event.stopPropagation();
                if (!disabled) handleClear();
              }}
              onKeyDown={(event) => {
                if (
                  !disabled &&
                  (event.key === 'Enter' || event.key === ' ')
                ) {
                  event.preventDefault();
                  event.stopPropagation();
                  handleClear();
                }
              }}
            >
              <XCircle size={18} />
            </span>
          ) : (
            <Upload size={18} className="form-upload__right-icon" />
          )}
        </button>

        <input
          ref={inputRef}
          type="file"
          className="form-upload__native-input"
          accept=".pdf,.docx,image/*"
          onChange={handleDocumentPick}
          disabled={disabled || loading}
          aria-label={placeholder}
        />
      </div>
    </BaseFieldWrapper>
  );
};

export default FormUpload;
