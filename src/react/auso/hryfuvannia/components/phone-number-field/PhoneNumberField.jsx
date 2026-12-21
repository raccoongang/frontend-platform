import React, {
  memo, useCallback, useRef, useState,
} from 'react';

import { useIntl } from '@edx/frontend-platform/i18n';
import { Form } from '@openedx/paragon';
import PropTypes from 'prop-types';

import messages from './PhoneNumberField.messages';

export const UA_PHONE_MASK = '{+38\\0} (00) 000-00-00';

function PhoneNumberField({
  value,
  fieldErrors,
  mask,
  onChange,
  onBlur,
  onClick,
}) {
  const { formatMessage } = useIntl();
  const [unmasked, setUnmasked] = useState(null);
  const maskInputRef = useRef(null);

  const handleMaskValue = useCallback((maskValue) => {
    setUnmasked(maskValue);
    onChange(maskValue);
  }, [onChange]);

  const handleOnBlur = () => {
    if (!maskInputRef.current.maskRef.masked.isComplete) {
      setUnmasked('');
      onChange('');
      onBlur('');
      return;
    }
    onBlur(unmasked);
  };

  return (
    <Form.Group isInvalid={!!fieldErrors.phone_number}>
      <Form.Label>{formatMessage(messages.labelPhoneNumber)}</Form.Label>
      <Form.Control
        ref={maskInputRef}
        name="phone_number"
        value={value}
        aria-invalid={!!fieldErrors.phone_number}
        inputMask={mask}
        unmask
        lazy={false}
        placeholderChar="_"
        onAccept={handleMaskValue}
        onBlur={handleOnBlur}
        onClick={onClick}
      />
      {fieldErrors.phone_number && (
        <Form.Control.Feedback
          id="phone-number-error"
          type="invalid"
          className="form-text-size"
          hasIcon={false}
        >
          {fieldErrors.phone_number}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  );
}

PhoneNumberField.propTypes = {
  value: PropTypes.string.isRequired,
  fieldErrors: PropTypes.shape({
    phone_number: PropTypes.string,
  }).isRequired,
  onChange: PropTypes.func.isRequired,
  onBlur: PropTypes.func,
  onClick: PropTypes.func,
  mask: PropTypes.string,
};

PhoneNumberField.defaultProps = {
  onBlur: () => null,
  onClick: () => null,
  mask: UA_PHONE_MASK,
};

export default memo(PhoneNumberField);
