'use client'
import clsx from 'clsx';

interface ITextarea extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
  className?: string;
  formGroupClassname?: string;
}

export const Textarea: React.FC<ITextarea> = ({
  label,
  error,
  helperText,
  className = '',
  formGroupClassname = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col space-y-1 ${formGroupClassname || ''}`}>
      {label && (
        <label className='text-sm font-medium'>{label}</label>
      )}
      <textarea
        className={clsx(
          'w-full rounded-2xl p-6 placeholder:text-gray-title border border-light-gray-blue dark:border-dark-gray bg-transparent disabled:!bg-white transition-color text-base focus:outline-none', className,
          { '!border-danger': error }
        )}
        rows={5}
        {...props}
      />
      {error ? (
        <span className='text-xs text-danger text-left rtl:text-right'>{error}</span>
      ) : helperText ? (
        <span className='text-xs text-text text-left rtl:text-right'>{helperText}</span>
      ) : null}
    </div>
  );
};

