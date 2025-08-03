import React from 'react';

const ReusableModal = ({
  isOpen,
  onClose,
  title,
  children,
  actions,
  size = 'max-w-4xl',
  overflow = 'overflow-y-auto',
  maxHeight = 'max-h-[90vh]'
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 px-4 py-8">
      <div className={`bg-white p-8 rounded-2xl ${size} w-full shadow-2xl relative ${maxHeight} ${overflow}`}>
        <button
          onClick={onClose}
          className="absolute top-0 right-6 text-gray-400 hover:text-gray-600 text-3xl transition-colors"
          aria-label="Close modal"
        >
          &times;
        </button>

        {title && (
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {title}
          </h2>
        )}

        <div className="space-y-6">
          {children}
        </div>

        {actions && (
          <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-100">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReusableModal;