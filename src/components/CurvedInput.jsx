import React, { useState } from 'react';
import './CurvedInput.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Email field + send button.
 * - noValidate: our own validation/message is shown (no native browser bubble)
 * - onSubmit(value) may return `true` to clear the field after a valid send
 */
export default function CurvedInput({
  value, defaultValue = '', onChange, onSubmit,
  placeholder = 'Enter your email', buttonText = 'Send', type = 'email',
  width = '100%', height = 62, backgroundColor = '#fff',
  textColor = '#252936', placeholderColor = '#777e8c',
  borderColor = '#d4d8e0', buttonColor, buttonTextColor,
  showButton = true, showIcon = true
}) {
  const [inner, setInner] = useState(defaultValue);
  const [invalid, setInvalid] = useState(false);
  const current = value === undefined ? inner : value;

  const update = (event) => {
    const next = event.target.value;
    if (value === undefined) setInner(next);
    if (invalid) setInvalid(false);
    onChange?.(next);
  };

  const submit = (event) => {
    event.preventDefault();
    const trimmed = String(current || '').trim();
    if (type === 'email' && !EMAIL_RE.test(trimmed)) {
      setInvalid(false);
      requestAnimationFrame(() => setInvalid(true)); // retrigger shake
    } else {
      setInvalid(false);
    }
    const ok = onSubmit?.(trimmed);
    if (ok === true && value === undefined) setInner('');
  };

  return (
    <form
      className={`curved-input${invalid ? ' is-invalid' : ''}`}
      noValidate
      onSubmit={submit}
      style={{
        width,
        '--ci-height': `${height}px`,
        '--ci-bg': backgroundColor,
        '--ci-text': textColor,
        '--ci-placeholder': placeholderColor,
        '--ci-border': borderColor
      }}
    >
      {showIcon && <span className="curved-input__icon" aria-hidden="true">✉</span>}
      <input
        type={type}
        inputMode="email"
        autoComplete="email"
        autoCapitalize="off"
        spellCheck={false}
        value={current}
        onChange={update}
        placeholder={placeholder}
        aria-label={placeholder}
        aria-invalid={invalid}
      />
      {showButton && (
        <button type="submit">
          {buttonText}
          <span aria-hidden="true">↗</span>
        </button>
      )}
    </form>
  );
}
