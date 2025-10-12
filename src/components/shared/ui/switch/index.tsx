'use client';
import clsx from 'clsx';
import { ReactNode, useState } from 'react';

interface ISwitch {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string | ReactNode;
  labelClassName?: string;
}

export const Switch = ({
  checked = false,
  label,
  onChange,
  disabled = false,
  labelClassName,
}: ISwitch) => {
  const [isOn, setIsOn] = useState(checked);

  const toggle = () => {
    const newValue = !isOn;
    if (disabled) return;
    setIsOn(newValue);
    onChange?.(newValue);
  };

  return (
    <>
      {label ? (
        <div className={clsx('flex justify-between rtl:flex-row-reverse items-center col-span-2 gap-3 pt-4', labelClassName)}>
          {typeof label === 'string' ? (
            <p className=' dark:!text-white text-gray-title cursor-pointer'>
              {label}
            </p>
          ) : (
            label
          )}
          <button
            type='button'
            onClick={toggle}
            className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${
              isOn ? 'bg-primary' : 'bg-light-gray dark:bg-dark-gray'
            }`}
            disabled={disabled}
          >
            <span
              className={`absolute flex left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow-md transition-all duration-300 ${
                isOn ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      ) : (
        <button
          type='button'
          onClick={toggle}
          className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${
            isOn ? 'bg-primary' : 'bg-light-gray dark:bg-dark-gray'
          }`}
          disabled={disabled}
        >
          <span
            className={`absolute flex left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow-md transition-all duration-300 ${
              isOn ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      )}
    </>
  );
};
