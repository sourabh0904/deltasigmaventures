export const fields = [
  { 
    name: 'firstName', 
    label: 'First Name', 
    type: 'text', 
    required: true,
    placeholder: 'e.g. John'
  },
  { 
    name: 'lastName', 
    label: 'Last Name', 
    type: 'text', 
    required: true,
    placeholder: 'e.g. Doe'
  },
  { 
    name: 'email', 
    label: 'Email', 
    type: 'email', 
    required: true,
    pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    errorMessage: 'Please enter a valid email address',
    placeholder: 'john.doe@example.com'
  },
  { 
    name: 'phone', 
    label: 'Phone Number', 
    type: 'tel', 
    required: true,
    pattern: /^[1-9]\d{2}-\d{3}-\d{4}$/,
    errorMessage: 'Format: 123-456-7890 (No leading zero)',
    placeholder: '123-456-7890'
  }
];
