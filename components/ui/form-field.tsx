'use client';

import { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  label?: string;
  error?: string;
  required?: boolean;
  container?: string;
}

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement>, FormFieldProps {}

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FormFieldProps {}

export function InputField({ label, error, required, container, ...props }: InputFieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', container)}>
      {label && (
        <label className="text-sm font-medium text-foreground">
          {label}
          {required && <span className="text-primary ml-1">*</span>}
        </label>
      )}
      <input
        {...props}
        className={cn(
          'px-4 py-3 rounded-lg bg-input border border-border text-foreground',
          'placeholder:text-muted-foreground transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          error && 'border-destructive focus:ring-destructive',
          props.className
        )}
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </div>
  );
}

export function TextAreaField({
  label,
  error,
  required,
  container,
  ...props
}: TextAreaFieldProps) {
  return (
    <div className={cn('flex flex-col gap-2', container)}>
      {label && (
        <label className="text-sm font-medium text-foreground">
          {label}
          {required && <span className="text-primary ml-1">*</span>}
        </label>
      )}
      <textarea
        {...props}
        className={cn(
          'px-4 py-3 rounded-lg bg-input border border-border text-foreground',
          'placeholder:text-muted-foreground transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent',
          'disabled:opacity-50 disabled:cursor-not-allowed resize-none',
          error && 'border-destructive focus:ring-destructive',
          props.className
        )}
      />
      {error && <span className="text-xs text-destructive">{error}</span>}
    </div>
  );
}
