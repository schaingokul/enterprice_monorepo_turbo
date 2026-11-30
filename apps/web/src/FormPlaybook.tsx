import React, { useState } from 'react';
import { 
  FileText, 
  Trash2, 
  Plus, 
  ChevronDown,  
  ChevronLeft,
  User, 
  Mail, 
  Lock, 
  Phone, 
  Calendar, 
  FileText as FileIcon, 
  CreditCard,
  Upload as UploadIcon,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Zap
} from 'lucide-react';
import { personalInfoSchema } from '@repo/form-engine';
import './FormPlaybook.css';

// Safe icon map configuration bypassing strict type mismatches
const ICON_MAP: Record<string, any> = {
  user: User,
  mail: Mail,
  lock: Lock,
  phone: Phone,
  calendar: Calendar,
  'file-text': FileIcon,
  'credit-card': CreditCard,
  upload: UploadIcon,
};

type NavMenuId = 'welcome' | 'personal' | 'education' | 'experience' | 'documents';

const MENU_ITEMS = [
  { id: 'welcome', label: '1. Welcome', icon: FileText },
  { id: 'personal', label: '2. Personal Information', icon: User },
  { id: 'education', label: '3. Education', icon: GraduationCap },
  { id: 'experience', label: '4. Experience', icon: Briefcase },
  { id: 'documents', label: '5. Upload Documents', icon: UploadIcon },
];

export const FormPlaybook: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<NavMenuId>('personal');
  
  // Initialize dynamic form state values from schema defaults
  const [formData, setFormData] = useState<Record<string, any>>(() => {
    const initial: Record<string, any> = {};
    personalInfoSchema.fields.forEach(field => {
      if (field.defaultValue !== undefined) {
        initial[field.id] = field.defaultValue;
      } else if (field.type === 'switch') {
        initial[field.id] = false;
      } else {
        initial[field.id] = field.multiple ? [] : '';
      }
    });
    return initial;
  });

  const [objections, setObjections] = useState<string[]>([]);

  // Missing function: Handle form value changes dynamically
  const handleChange = (id: string, value: any) => {
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  // Missing function: Reset all form fields back to their defaults
  const handleClearAll = () => {
    const resetState: Record<string, any> = {};
    personalInfoSchema.fields.forEach(field => {
      resetState[field.id] = field.defaultValue ?? (field.type === 'switch' ? false : (field.multiple ? [] : ''));
    });
    setFormData(resetState);
  };

  // Missing function: Evaluate visibility conditions (visibleIf)
  const isFieldVisible = (field: any) => {
    if (!field.visibleIf) return true;
    const { field: targetField, equals } = field.visibleIf;
    return formData[targetField] === equals;
  };

  const handleAddObjection = () => {
    setObjections(prev => [...prev, `Requirement Rule ${prev.length + 1}`]);
  };

  return (
    <div className="playbook-container">
      
      {/* TOP HEADER BAR */}
      <header className="playbook-header">
        <div className="header-left">
          <button className="icon-button">
            <ChevronLeft size={22} />
          </button>
          <div className="title-wrapper">
            <h1 className="playbook-title">Onboarding</h1>
          </div>
        </div>

        {/* <div className="header-right">

          <button className="secondary-action-btn">Save As Draft</button>
          
          <button className="primary-cta-btn">
            <Save size={18} />
            <span>Save</span>
          </button>
        </div> */}
      </header>

      {/* MAIN WORKSPACE CONTAINER */}
      <div className="playbook-grid">

        {/* LEFT MENU NAVIGATION */}
        <aside className="sidebar-left">
          <div className="glass-card">
            <span className="card-title-sub">New Playbook Name</span>
            <span className="card-title-main">Documentation</span>
          </div>

          <nav className="nav-menu-container">
            {MENU_ITEMS.map((item) => {
              const isActive = activeMenu === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveMenu(item.id as NavMenuId)}
                  className={`nav-item ${isActive ? 'active' : ''}`}
                >
                  <Icon size={18} className="nav-icon" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="glass-card" style={{ textAlign: 'center' }}>
            <span className="card-title-sub">latest saved: <span className="card-title-main" style={{ fontSize: '0.75rem' }}>28th Oct 2026, 17:11:50</span></span>
          </div>

        </aside>

        {/* MAIN FORM CANVAS */}
        <main className="main-content">
          <div className="main-form-card">
            
            {/* Form Header with Title & Clear All Button */}
            <div className="form-header-row">
              <div className="form-header-title">
                <FileText size={18} />
                <span>Registration</span>
              </div>

              <button 
                type="button"
                onClick={handleClearAll}
                className="clear-all-btn"
                title="Clear all fields in this section"
              >
                <Trash2 size={15} />
                <span>Clean</span>
              </button>
            </div>

            {/* Dynamic Schema Fields Renderer */}
            <div className="space-y-5">
              {personalInfoSchema.fields.map((field) => {
                if (!isFieldVisible(field)) return null;
                const IconComponent = field.icon ? ICON_MAP[field.icon] : null;

                switch (field.type) {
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

                  case 'text':
                  case 'password':
                  case 'number':
                  case 'date':
                    return (
                      <div key={field.id} className="form-grid-row">
                        <label className="form-label" htmlFor={field.id}>{field.label}:</label>
                        <div className="form-input-container">
                          <div className="relative flex items-center">
                            {IconComponent && (
                              <span className="absolute left-4 text-slate-400 pointer-events-none">
                                <IconComponent size={16} />
                              </span>
                            )}
                            <input
                              id={field.id}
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

                  case 'radio':
                    return (
                      <div key={field.id} className="form-grid-row items-center">
                        <label className="form-label">{field.label}:</label>
                        <div className="form-input-container flex items-center space-x-6 py-2">
                          {field.options?.map((opt: any) => (
                            <label key={opt.value} className="flex items-center space-x-2 text-sm font-semibold text-slate-700 cursor-pointer">
                              <input
                                type="radio"
                                name={field.id}
                                value={opt.value}
                                checked={formData[field.id] === opt.value}
                                onChange={() => handleChange(field.id, opt.value)}
                              />
                              <span>{opt.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    );

                  case 'dropdown':
                    const isMulti = !!field.multiple;
                    return (
                      <div key={field.id} className="form-grid-row">
                        <label className="form-label" htmlFor={field.id}>{field.label}:</label>
                        <div className="form-input-container relative">
                          <select
                            id={field.id}
                            multiple={isMulti}
                            value={
                              isMulti 
                                ? (Array.isArray(formData[field.id]) ? formData[field.id] : [])
                                : (formData[field.id] || '')
                            }
                            onChange={(e) => {
                              if (isMulti) {
                                const selectedValues = Array.from(e.target.selectedOptions, option => option.value);
                                handleChange(field.id, selectedValues);
                              } else {
                                handleChange(field.id, e.target.value);
                              }
                            }}
                            className={`custom-select ${isMulti ? 'h-auto py-2' : ''}`}
                          >
                            {!isMulti && (
                              <option value="" disabled>
                                {field.placeholder || 'Select option'}
                              </option>
                            )}
                            {field.options?.map((opt: any) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                          {!isMulti && <ChevronDown size={18} className="select-arrow" />}
                        </div>
                      </div>
                    );

                  case 'switch':
                    const isChecked = !!formData[field.id];
                    return (
                      <div key={field.id} className="toggle-item inline w-full my-2">
                        <button 
                          type="button"
                          onClick={() => handleChange(field.id, !isChecked)}
                          className={`toggle-switch ${isChecked ? 'active' : ''}`}
                          aria-pressed={isChecked}
                        >
                          <div className="toggle-handle" />
                        </button>
                        <span className="toggle-label font-bold text-slate-700 text-sm">
                          {field.label}
                        </span>
                      </div>
                    );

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

          <div className="add-item-card">
            <span className="card-title-main">Add New Item</span>
            <button type="button" className="add-item-btn">
              <span>Add</span>
              <span className="plus-circle-md"><Plus size={16} /></span>
            </button>
          </div>
        </main>

        {/* RIGHT SIDEBAR */}
        <aside className="sidebar-right">
          <div className="form-header-title">
            <Zap size={16} style={{ color: '#F59E0B' }} />
            <span>Objections</span>
          </div>

          <button type="button" onClick={handleAddObjection} className="objection-btn">
            <span>Add New Objection</span>
            <span className="plus-circle-sm" style={{ background: '#F1F5F9', color: '#64748B' }}>
              <Plus size={16} />
            </span>
          </button>

          <div>
            {objections.map((item, idx) => (
              <div key={idx} className="objection-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={15} style={{ color: '#10B981' }} />
                  <span>{item}</span>
                </div>
                <button 
                  type="button"
                  onClick={() => setObjections(objections.filter((_, i) => i !== idx))}
                  className="delete-btn"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </aside>

      </div>
    </div>
  );
};

export default FormPlaybook;