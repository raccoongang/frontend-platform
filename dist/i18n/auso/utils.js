import { createIntl } from 'react-intl';
import { getLocale, getMessages } from '../lib';

/**
 * Formats a message in the user's preferred locale, or in the provided one.
 *
 * Use it in code that runs outside React (constants, redux thunks, plain utilities) and so has no
 * `intl` from `useIntl` or `injectIntl`. Inside components prefer `intl.formatMessage`, which
 * re-renders when the locale changes.
 *
 * Falls back to the descriptor's default message, formatted in English, if i18n has not been
 * configured yet (e.g. at module load time or in tests).
 *
 * @param {Object} descriptor A message descriptor, as returned by `defineMessages`.
 * @param {Object} [values] Values for the message's placeholders.
 * @param {string} [locale] The locale to format in. Defaults to the user's preferred locale.
 * @returns {string}
 */
// eslint-disable-next-line import/prefer-default-export
export function formatMessageWithoutIntl(descriptor, values, locale) {
  var intl;
  try {
    var resolvedLocale = getLocale(locale);
    intl = createIntl({
      locale: resolvedLocale,
      messages: getMessages(resolvedLocale)
    });
  } catch (e) {
    intl = createIntl({
      locale: 'en',
      messages: {}
    });
  }
  return intl.formatMessage(descriptor, values);
}
//# sourceMappingURL=utils.js.map