import { BankOutlined } from '@ant-design/icons';
import { components } from 'react-select';

// Custom styles for react-select with icons
export const customSelectStyles = {
  control: (provided, state) => ({
    ...provided,
    borderRadius: '0.75rem',
    borderColor: state.isFocused ? '#2563eb' : '#d1d5db',
    borderWidth: '1.5px',
    boxShadow: state.isFocused ? '0 0 0 3px rgba(37, 99, 235, 0.1)' : 'none',
    minHeight: '50px',
    fontSize: '1rem',
    background: '#fff',
    transition: 'all 0.2s ease-in-out',
    paddingLeft: '8px',
    '&:hover': {
      borderColor: state.isFocused ? '#2563eb' : '#9ca3af',
    },
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected
      ? '#2563eb'
      : state.isFocused
      ? '#eff6ff'
      : '#fff',
    color: state.isSelected ? '#fff' : '#1e293b',
    fontWeight: state.isSelected ? 600 : 400,
    fontSize: '1rem',
    padding: '12px 16px',
    cursor: 'pointer',
    borderBottom: '1px solid #f1f5f9',
    transition: 'all 0.2s ease-in-out',
    display: 'flex',
    alignItems: 'center',
    '&:hover': {
      backgroundColor: state.isSelected ? '#2563eb' : '#f8fafc',
      transform: 'translateX(2px)',
    },
  }),
  menu: (provided) => ({
    ...provided,
    borderRadius: '0.75rem',
    boxShadow: '0 10px 40px 0 rgba(30, 58, 138, 0.15)',
    marginTop: '8px',
    padding: 0,
    zIndex: 20,
    overflow: 'hidden',
    border: '1px solid #e2e8f0',
  }),
  menuList: (provided) => ({
    ...provided,
    padding: 0,
    maxHeight: '280px',
    overflowY: 'auto',
    '&::-webkit-scrollbar': {
      width: '8px',
    },
    '&::-webkit-scrollbar-track': {
      background: '#f1f5f9',
      borderRadius: '4px',
    },
    '&::-webkit-scrollbar-thumb': {
      background: '#cbd5e1',
      borderRadius: '4px',
    },
    '&::-webkit-scrollbar-thumb:hover': {
      background: '#94a3b8',
    },
  }),
  singleValue: (provided) => ({
    ...provided,
    color: '#1e293b',
    fontWeight: 500,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  }),
  placeholder: (provided) => ({
    ...provided,
    color: '#94a3b8',
    fontSize: '1rem',
    fontWeight: 400,
  }),
  dropdownIndicator: (provided, state) => ({
    ...provided,
    color: state.isFocused ? '#2563eb' : '#94a3b8',
    transition: 'color 0.2s, transform 0.2s',
    padding: '0 12px',
    '&:hover': {
      color: '#2563eb',
    },
  }),
  indicatorSeparator: () => ({ 
    display: 'none' 
  }),
  clearIndicator: (provided) => ({
    ...provided,
    color: '#94a3b8',
    padding: '0 8px',
    '&:hover': { 
      color: '#ef4444' 
    },
  }),
  input: (provided) => ({
    ...provided,
    color: '#1e293b',
    margin: 0,
    padding: 0,
  }),
  valueContainer: (provided) => ({
    ...provided,
    padding: '0 12px',
  }),
};

// Custom option component with icons
export const CustomOption = ({ innerProps, label, isSelected, isFocused }) => (
  <div
    {...innerProps}
    className={`flex items-center px-4 py-3 cursor-pointer transition-all duration-200 ${
      isSelected
        ? 'bg-blue-600 text-white'
        : isFocused
        ? 'bg-blue-50 text-gray-800'
        : 'bg-white text-gray-700'
    } hover:bg-blue-50 hover:text-gray-800`}
  >
    <BankOutlined className={`mr-3 text-lg ${isSelected ? 'text-white' : 'text-blue-500'}`} />
    <span className="text-sm font-medium">{label}</span>
  </div>
);

export const CustomSingleValue = (props) => (
  <components.SingleValue {...props}>
    <div className="flex items-center">
      <BankOutlined className="mr-2 text-blue-500 text-lg" />
      <span className="text-gray-800 font-normal">{props.data.label}</span>
    </div>
  </components.SingleValue>
);

// Custom dropdown indicator
export const CustomDropdownIndicator = (props) => (
  <div {...props.innerProps} className="px-3">
    <svg
      className={`w-4 h-4 transition-transform ${props.selectProps.menuIsOpen ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
    </svg>
  </div>
);
