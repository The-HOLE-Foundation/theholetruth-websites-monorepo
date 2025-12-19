import React, { ButtonHTMLAttributes } from 'react';

export interface BlueButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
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
 * BlueButton component - Democracy blue themed button with multiple states
 *
 * Implements the TailGrids 2.0 design system button component.
 *
 * @example
 * ```tsx
 * <BlueButton>Click me</BlueButton>
 * <BlueButton disabled>Disabled</BlueButton>
 * ```
 */
export const BlueButton: React.FC<BlueButtonProps> = ({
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
      bg-[#142458] border border-[#eff1ff]
      text-[#eff1ff]
      hover:bg-[#ecedff] hover:border-[#1e3a8a] hover:text-[#2a2727]
      active:bg-[#ecedff] active:border-[#1e3a8a] active:text-[#1e3a8a] active:shadow-[inset_0px_4px_4px_0px_rgba(0,0,0,0.25)]
    `,
    hover: `
      bg-[#ecedff] border border-[#1e3a8a]
      text-[#2a2727]
    `,
    pressed: `
      bg-[#ecedff] border border-[#1e3a8a]
      text-[#1e3a8a]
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

export default BlueButton;
