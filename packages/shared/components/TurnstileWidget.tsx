/**
 * Turnstile Widget Component
 *
 * A reusable Cloudflare Turnstile widget component for React applications
 */

import { Turnstile, type TurnstileInstance } from '@marsidev/react-turnstile';
import { useRef, forwardRef, useImperativeHandle } from 'react';

export interface TurnstileWidgetProps {
  siteKey: string;
  action?: string;
  theme?: 'light' | 'dark' | 'auto';
  size?: 'normal' | 'compact';
  onSuccess?: (token: string) => void;
  onError?: (error: string) => void;
  onExpire?: () => void;
  className?: string;
}

export interface TurnstileWidgetRef {
  reset: () => void;
  remove: () => void;
  render: () => void;
  getResponse: () => string | undefined;
}

/**
 * TurnstileWidget - A wrapper component for Cloudflare Turnstile
 *
 * Usage:
 * ```tsx
 * import { TurnstileWidget } from '@hole/shared/components/TurnstileWidget';
 *
 * function MyForm() {
 *   const turnstileRef = useRef<TurnstileWidgetRef>(null);
 *
 *   const handleSubmit = async () => {
 *     const token = turnstileRef.current?.getResponse();
 *     // Use token for validation
 *   };
 *
 *   return (
 *     <form onSubmit={handleSubmit}>
 *       <TurnstileWidget
 *         ref={turnstileRef}
 *         siteKey="your-site-key"
 *         action="contact"
 *       />
 *     </form>
 *   );
 * }
 * ```
 */
export const TurnstileWidget = forwardRef<TurnstileWidgetRef, TurnstileWidgetProps>(
  (
    {
      siteKey,
      action = 'submit',
      theme = 'auto',
      size = 'normal',
      onSuccess,
      onError,
      onExpire,
      className,
    },
    ref
  ) => {
    const turnstileRef = useRef<TurnstileInstance>(null);

    // Expose methods to parent component
    useImperativeHandle(ref, () => ({
      reset: () => turnstileRef.current?.reset(),
      remove: () => turnstileRef.current?.remove(),
      render: () => turnstileRef.current?.render(),
      getResponse: () => turnstileRef.current?.getResponse(),
    }));

    return (
      <Turnstile
        ref={turnstileRef}
        siteKey={siteKey}
        className={className}
        options={{
          action,
          theme,
          size,
          refreshExpired: 'auto',
        }}
        onSuccess={onSuccess}
        onError={() => {
          console.error('Turnstile verification failed');
          onError?.('Verification failed');
        }}
        onExpire={() => {
          console.warn('Turnstile token expired');
          onExpire?.();
          // Auto-reset on expiration
          turnstileRef.current?.reset();
        }}
      />
    );
  }
);

TurnstileWidget.displayName = 'TurnstileWidget';
