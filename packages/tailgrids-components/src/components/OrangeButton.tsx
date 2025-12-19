import React, { ButtonHTMLAttributes } from 'react';

export interface OrangeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Button variant/state
   * @default "default"
   */
  variant?: 'default' | 'hover' | 'disabled' | 'pressed';
  /**
   * Button label text
   */
  children: React.ReactNode;
}

/**
 * OrangeButton component - AI Orange themed button with multiple states
 *
 * Implements the TailGrids 2.0 design system button component.
 * Perfect for call-to-action buttons like login, sign up, submit.
 *
 * @example
 * ```tsx
 * <OrangeButton>Login</OrangeButton>
 * <OrangeButton disabled>Processing...</OrangeButton>
 * ```
 */
export const OrangeButton: React.FC<OrangeButtonProps> = ({
  variant = 'default',
  children,
  disabled,
  className = '',
  ...props
}) => {
  // Override variant if disabled prop is set
  const effectiveVariant = disabled ? 'disabled' : variant;

  const baseStyles = `
    inline-flex items-center justify-center gap-2.5
    px-6 py-3 rounded-lg
    font-['AgencyFB'] font-bold text-xl leading-6
    transition-all duration-200 ease-in-out
    whitespace-nowrap
  `;

  const variantStyles = {
    default: `
      bg-[#f95316] border border-[#ecedff]
      text-[#ecedff]
      hover:bg-[#f95316] hover:border-[#1e3a8a] hover:text-[#2a2727]
      active:bg-[#f95316] active:border-[#2a2727] active:text-[#2a2727] active:shadow-[inset_0px_4px_4px_0px_rgba(0,0,0,0.25)]
    `,
    hover: `
      bg-[#f95316] border border-[#1e3a8a]
      text-[#2a2727]
    `,
    pressed: `
      bg-[#f95316] border border-[#2a2727]
      text-[#2a2727]
      shadow-[inset_0px_4px_4px_0px_rgba(0,0,0,0.25)]
    `,
    disabled: `
      bg-[#c8c4c4]
      text-[#7f83af]
      cursor-not-allowed
      pointer-events-none
    `,
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[effectiveVariant]} ${className}`.trim()}
      disabled={disabled}
      {...props}
    >
      <span className="flex flex-col justify-center leading-none">
        {children}
      </span>
    </button>
  );
};

export default OrangeButton;
