import { configure, getCookies } from '../lib';
import { formatMessageWithoutIntl } from './utils';

jest.mock('universal-cookie');

const message = {
  id: 'test.greeting',
  defaultMessage: 'Hello, {name}',
};

describe('formatMessageWithoutIntl', () => {
  it('falls back to the default message before i18n is configured', () => {
    expect(formatMessageWithoutIntl(message, { name: 'Ann' })).toEqual('Hello, Ann');
  });

  describe('when i18n is configured', () => {
    beforeEach(() => {
      configure({
        loggingService: { logError: jest.fn() },
        config: {
          ENVIRONMENT: 'production',
          LANGUAGE_PREFERENCE_COOKIE_NAME: 'yum',
        },
        messages: {
          uk: { 'test.greeting': 'Привіт, {name}' },
          'es-419': {},
        },
      });
      getCookies().get = jest.fn(() => 'uk');
    });

    it('formats the message in the user\'s preferred locale', () => {
      expect(formatMessageWithoutIntl(message, { name: 'Ann' })).toEqual('Привіт, Ann');
    });

    it('formats the message in the provided locale', () => {
      expect(formatMessageWithoutIntl(message, { name: 'Ann' }, 'es-419')).toEqual('Hello, Ann');
    });
  });
});
