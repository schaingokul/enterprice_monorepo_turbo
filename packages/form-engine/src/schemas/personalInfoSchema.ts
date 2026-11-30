import type { FormSchema } from '../types';

export const personalInfoSchema: FormSchema = {
  "formId": "master_registration_form_v1",
  "title": "Comprehensive Registration & Profile Setup",
  "fields": [
    {
      "id": "header_basic_info",
      "type": "header",
      "label": "Personal Details",
      "subtitle": "Please fill out your identity and login details"
    },
    {
      "id": "fullName",
      "type": "text",
      "label": "Full Name",
      "placeholder": "John Doe",
      "icon": "user",
      "validation": {
        "required": true,
        "min": 2,
        "message": "Full name is required"
      }
    },
    {
      "id": "email",
      "type": "text",
      "label": "Email Address",
      "placeholder": "name@example.com",
      "icon": "mail",
      "validation": {
        "required": true,
        "message": "Valid email address is required"
      }
    },
    {
      "id": "password",
      "type": "password",
      "label": "Account Password",
      "placeholder": "••••••••",
      "icon": "lock",
      "validation": {
        "required": true,
        "min": 6,
        "message": "Password must be at least 6 characters"
      }
    },
    {
      "id": "phoneNumber",
      "type": "number",
      "label": "Phone Number",
      "placeholder": "+1 (555) 000-0000",
      "icon": "phone",
      "validation": {
        "required": true,
        "min": 10
      }
    },
    {
      "id": "dateOfBirth",
      "type": "date",
      "label": "Date of Birth",
      "placeholder": "Select Date of Birth",
      "icon": "calendar",
      "validation": {
        "required": true,
        "message": "Please select your date of birth"
      }
    },
    {
      "id": "gender",
      "type": "radio",
      "label": "Gender",
      "defaultValue": "male",
      "options": [
        { "label": "Male", "value": "male" },
        { "label": "Female", "value": "female" },
        { "label": "Other", "value": "other" }
      ]
    },
    {
      "id": "maritalStatus",
      "type": "dropdown",
      "label": "Marital Status",
      "placeholder": "Select Marital Status",
      "multiple": false,
      "options": [
        { "label": "Single", "value": "single" },
        { "label": "Married", "value": "married" },
        { "label": "Divorced", "value": "divorced" },
        { "label": "Widowed", "value": "widowed" }
      ],
      "validation": {
        "required": false
      }
    },
    {
      "id": "skills",
      "type": "dropdown",
      "label": "Technical Skills",
      "placeholder": "Select one or more skills",
      "multiple": true,
      "options": [
        { "label": "React Native", "value": "react_native" },
        { "label": "TypeScript", "value": "typescript" },
        { "label": "Node.js", "value": "nodejs" },
        { "label": "GraphQL", "value": "graphql" },
        { "label": "UI/UX Design", "value": "design" }
      ],
      "validation": {
        "required": true
      }
    },
    {
      "id": "header_kyc",
      "type": "header",
      "label": "Verification & Documents",
      "subtitle": "Conditional fields will appear based on document type"
    },
    {
      "id": "documentType",
      "type": "radio",
      "label": "Identity Document Type",
      "defaultValue": "passport",
      "options": [
        { "label": "Passport", "value": "passport" },
        { "label": "Driving License", "value": "license" }
      ]
    },
    {
      "id": "passportNumber",
      "type": "text",
      "label": "Passport Number",
      "placeholder": "A12345678",
      "icon": "file-text",
      "visibleIf": {
        "field": "documentType",
        "equals": "passport"
      },
      "validation": {
        "required": true,
        "message": "Passport number is required"
      }
    },
    {
      "id": "licenseNumber",
      "type": "text",
      "label": "Driving License Number",
      "placeholder": "DL-987654321",
      "icon": "credit-card",
      "visibleIf": {
        "field": "documentType",
        "equals": "license"
      },
      "validation": {
        "required": true,
        "message": "License number is required"
      }
    },
    {
      "id": "idDocumentFile",
      "type": "upload",
      "label": "Upload ID Document Copy",
      "placeholder": "Select ID document file",
      "validation": {
        "required": true
      }
    },
    {
      "id": "header_emergency",
      "type": "header",
      "label": "Emergency Contact Toggle"
    },
    {
      "id": "hasEmergencyContact",
      "type": "switch",
      "label": "Add an emergency contact person",
      "defaultValue": false
    },
    {
      "id": "emergencyContactName",
      "type": "text",
      "label": "Emergency Contact Name",
      "placeholder": "e.g. Jane Doe",
      "icon": "user",
      "visibleIf": {
        "field": "hasEmergencyContact",
        "equals": true
      },
      "validation": {
        "required": true,
        "message": "Contact name is required"
      }
    },
    {
      "id": "emergencyContactPhone",
      "type": "number",
      "label": "Emergency Contact Phone",
      "placeholder": "+1 (555) 999-9999",
      "icon": "phone",
      "visibleIf": {
        "field": "hasEmergencyContact",
        "equals": true
      },
      "validation": {
        "required": true,
        "min": 10
      }
    },
    {
      "id": "acceptTerms",
      "type": "switch",
      "label": "I agree to the Terms of Service & Privacy Policy",
      "defaultValue": false,
      "validation": {
        "required": true,
        "message": "You must accept the terms to proceed"
      }
    }
  ]
}