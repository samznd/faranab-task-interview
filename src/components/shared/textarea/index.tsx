import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * Label text for the textarea
   */
  label?: string;
  /**
   * Error message to display below the textarea
   */
  error?: string;
  /**
   * Whether the field is required (shows asterisk)
   */
  required?: boolean;
  /**
   * Helper text to display below the textarea
   */
  helperText?: string;
  /**
   * Number of visible rows
   * @default 4
   */
  rows?: number;
}

/**
 * Reusable Textarea component with label and error message support
 * 
 * @example
 * ```tsx
 * <Textarea
 *   label="توضیحات"
 *   name="description"
 *   value={value}
 *   onChange={onChange}
 *   required
 *   error={errors.description}
 *   rows={5}
 *   placeholder="توضیحات کامل محصول را وارد کنید"
 * />
 * ```
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      required = false,
      helperText,
      className,
      id,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const textareaId = id || props.name || `textarea-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = !!error;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={twMerge(
            clsx(
              'w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-colors resize-none',
              {
                'border-red-500 focus:ring-red-500': hasError,
                'border-gray-300 focus:ring-secondary focus:border-secondary': !hasError,
              },
              className
            )
          )}
          aria-invalid={hasError}
          aria-describedby={
            error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined
          }
          {...props}
        />

        {error && (
          <p
            id={`${textareaId}-error`}
            className="mt-1 text-sm text-red-500"
            role="alert"
          >
            {error}
          </p>
        )}

        {!error && helperText && (
          <p
            id={`${textareaId}-helper`}
            className="mt-1 text-sm text-gray-500"
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;

