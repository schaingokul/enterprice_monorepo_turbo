import React, { useState } from 'react';
import { 
  FileText, 
  Trash2, 
  Plus, 
  ChevronDown, 
  User, 
  Mail, 
  Lock, 
  Phone, 
  Calendar, 
  FileText as FileIcon, 
  CreditCard,
  Upload as UploadIcon
} from 'lucide-react';
import { personalInfoSchema } from '@repo/form-engine/core'; // Adjust path as needed
import './FormPlaybook.css';

// Map icon string names from schema to Lucide components
const ICON_MAP: Record<string, React.ElementType> = {
  user: User,
  mail: Mail,
  lock: Lock,
  phone: Phone,
  calendar: Calendar,
  'file-text': FileIcon,
  'credit-card': CreditCard,
  upload: UploadIcon,
};

export const DynamicFormPlaybook: React.FC = () => {
  // const [activeMenu, setActiveMenu] = useState<string>('personal');
  
  // Initialize dynamic form values from schema defaultValues
  const [formData, setFormData] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    personalInfoSchema.fields.forEach(field => {
      if (field.defaultValue !== undefined) {
        initial[field.id] = field.defaultValue;
      } else if (field.type === 'switch') {
        initial[field.id] = false;
      } else {
        initial[field.id] = '';
      }
    });
    return initial;
  });

  const [objections, setObjections] = useState<string[]>([]);
console.log(objections)
  // Handle generic input changes
  const handleChange = (id: string, value: any) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  // Clear all form data values back to defaults/empty
  const handleClearAll = () => {
    const resetState: Record<string, any> = {};
    personalInfoSchema.fields.forEach(field => {
      resetState[field.id] = field.defaultValue ?? (field.type === 'switch' ? false : '');
    });
    setFormData(resetState);
  };

  // Check visibility conditions (visibleIf)
  const isFieldVisible = (field: any) => {
    if (!field.visibleIf) return true;
    const { field: targetField, equals } = field.visibleIf;
    return formData[targetField] === equals;
  };

  return (
    <main className="main-content">
      <div className="main-form-card">
        
        {/* Header with Title & Clear All Action */}
        <div className="form-header-row">
          <div className="form-header-title">
            <FileText size={18} />
            <span>{personalInfoSchema.title}</span>
          </div>

          <button 
            onClick={handleClearAll}
            className="clear-all-btn"
            title="Clear all fields"
          >
            <Trash2 size={15} />
            <span>Clear All</span>
          </button>
        </div>

        {/* ================= DYNAMIC SCHEMA FIELD MAPPER ================= */}
        <div className="space-y-5">
          {personalInfoSchema.fields.map((field) => {
            // Skip rendering if conditional visibility fails
            if (!isFieldVisible(field)) return null;

            const IconComponent = field.icon ? ICON_MAP[field.icon] : null;

            switch (field.type) {
              
              /* --- 1. SECTION HEADERS --- */
              case 'header':
                return (
                  <div key={field.id} className="pt-4 pb-2 border-b border-slate-100">
                    <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                      {field.label}
                    </h3>
                    {field.subtitle && (
                      <p className="text-xs text-slate-400 mt-0.5">{field.subtitle}</p>
                    )}
                  </div>
                );

              /* --- 2. TEXT / PASSWORD / NUMBER / DATE INPUTS --- */
              case 'text':
              case 'password':
              case 'number':
              case 'date':
                return (
                  <div key={field.id} className="form-grid-row">
                    <label className="form-label">{field.label}:</label>
                    <div className="form-input-container">
                      <div className="relative flex items-center">
                        {IconComponent && (
                          <span className="absolute left-4 text-slate-400">
                            <IconComponent size={16} />
                          </span>
                        )}
                        <input
                          type={field.type}
                          value={formData[field.id] || ''}
                          onChange={(e) => handleChange(field.id, e.target.value)}
                          placeholder={field.placeholder}
                          className={`custom-input ${IconComponent ? 'pl-11' : ''}`}
                        />
                      </div>
                    </div>
                  </div>
                );

              /* --- 3. RADIO BUTTONS --- */
              case 'radio':
                return (
                  <div key={field.id} className="form-grid-row items-center">
                    <label className="form-label">{field.label}:</label>
                    <div className="form-input-container flex items-center space-x-6 py-2">
                      {field.options?.map((opt) => (
                        <label key={opt.value} className="flex items-center space-x-2 text-sm font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="radio"
                            name={field.id}
                            value={opt.value}
                            checked={formData[field.id] === opt.value}
                            onChange={() => handleChange(field.id, opt.value)}
                            className="text-[#FF6B57] focus:ring-[#FF6B57]"
                          />
                          <span>{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                );

              /* --- 4. DROPDOWNS / SELECTS --- */
              case 'dropdown':
                return (
                  <div key={field.id} className="form-grid-row">
                    <label className="form-label">{field.label}:</label>
                    <div className="form-input-container relative">
                      <select
                        value={formData[field.id] || (field.multiple ? [] : '')}
                        onChange={(e) => handleChange(field.id, e.target.value)}
                        className="custom-select"
                      >
                        <option value="" disabled>{field.placeholder || 'Select option'}</option>
                        {field.options?.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown size={18} className="select-arrow" />
                    </div>
                  </div>
                );

              /* --- 5. SWITCH / TOGGLES --- */
              case 'switch':
                const isChecked = !!formData[field.id];
                return (
                  <div key={field.id} className="toggle-item inline w-full my-2">
                    <button 
                      type="button"
                      onClick={() => handleChange(field.id, !isChecked)}
                      className={`toggle-switch ${isChecked ? 'active' : ''}`}
                    >
                      <div className="toggle-handle" />
                    </button>
                    <span className="toggle-label font-bold text-slate-700 text-sm">
                      {field.label}
                    </span>
                  </div>
                );

              /* --- 6. FILE UPLOAD BLOCK --- */
              case 'upload':
                return (
                  <div key={field.id} className="form-grid-row">
                    <label className="form-label">{field.label}:</label>
                    <div className="form-input-container">
                      <label className="flex items-center justify-center px-4 py-3 rounded-2xl bg-white border border-dashed border-slate-300 cursor-pointer hover:border-[#FF6B57] transition-colors">
                        <UploadIcon size={16} className="text-slate-400 mr-2" />
                        <span className="text-xs font-semibold text-slate-600">
                          {formData[field.id]?.name || field.placeholder || 'Choose file to upload'}
                        </span>
                        <input 
                          type="file" 
                          className="hidden" 
                          onChange={(e) => handleChange(field.id, e.target.files?.[0])}
                        />
                      </label>
                    </div>
                  </div>
                );

              default:
                return null;
            }
          })}
        </div>

      </div>

      {/* Dynamic Footer Add Action Card */}
      <div className="add-item-card mt-4">
        <span className="card-title-main">Add Additional Entry</span>
        <button 
          onClick={() => setObjections(prev => [...prev, `Custom Entry Item ${prev.length + 1}`])} 
          className="add-item-btn"
        >
          <span>Add</span>
          <span className="plus-circle-md"><Plus size={16} /></span>
        </button>
      </div>
    </main>
  );
};

export default DynamicFormPlaybook;