import React from 'react';
import { cn } from '@/utils/cn';

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: '1' | '2' | '3' | '4' | '5' | '6';
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      className,
      level = '2',
      as,
      children,
      ...props
    },
    ref
  ) => {
    const Component = as || (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6');

    const levelStyles = {
      '1': 'text-2xl font-bold leading-tight',       
      '2': 'text-xl font-semibold leading-normal',   
      '3': 'text-lg font-semibold leading-normal',   
      '4': 'text-base font-medium leading-normal',   
      '5': 'text-sm font-medium leading-normal',     
      '6': 'text-sm font-medium leading-normal',     
    };

    return (
      <Component
        ref={ref}
        className={cn(
          'text-gray-900',
          levelStyles[level],
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Heading.displayName = 'Heading';

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: 'xs' | 'sm' | 'base' | 'lg';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  muted?: boolean;
  as?: 'p' | 'span' | 'div';
}

export const Text = React.forwardRef<HTMLParagraphElement, TextProps>(
  (
    {
      className,
      size = 'base',
      weight = 'normal',
      muted = false,
      as = 'p',
      children,
      ...props
    },
    ref
  ) => {
    const Component = as;

    const sizeStyles = {
      xs: 'text-xs',       
      sm: 'text-sm',       
      base: 'text-base',   
      lg: 'text-lg',       
    };

    const weightStyles = {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    };

    const colorStyles = muted ? 'text-gray-600' : 'text-gray-900';

    return (
      <Component
        ref={ref as any}
        className={cn(
          sizeStyles[size],
          weightStyles[weight],
          colorStyles,
          'leading-normal',
          className
        )}
        {...props}
      >
        {children}
      </Component>
    );
  }
);

Text.displayName = 'Text';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  (
    {
      className,
      required = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <label
        ref={ref}
        className={cn(
          'block text-sm font-medium text-gray-700 mb-1.5',
          className
        )}
        {...props}
      >
        {children}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    );
  }
);

Label.displayName = 'Label';
