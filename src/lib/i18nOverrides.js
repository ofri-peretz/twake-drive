import { applyOverrides, initTranslation } from 'twake-i18n'

/** The flag that holds the texts of the deployment. */
export const I18N_OVERRIDES_FLAG = 'drive.i18n-overrides'

/**
 * Texts of the deployment by language (`{ fr: { 'some.key': 'Text' } }`),
 * from the `drive.i18n-overrides` flag the stack writes in the `data-cozy`
 * of the page: read as the page loads, with no request.
 *
 * @returns {Record<string, Record<string, unknown>> | null}
 */
export const getI18nOverrides = () => {
  try {
    const node = document.querySelector('[data-cozy]')
    const overrides = JSON.parse(node?.dataset.cozy)?.flags?.[
      I18N_OVERRIDES_FLAG
    ]
    return overrides && typeof overrides === 'object' ? overrides : null
  } catch {
    return null
  }
}

/**
 * Makes the Polyglot instance of a language, with the texts of the deployment
 * in place of the ones of the dictionaries.
 *
 * @param {string} lang - The language of the texts
 * @param {Function} dictRequire - Returns the dictionary of a language
 * @returns {object} The Polyglot instance
 */
export const makePolyglot = (lang, dictRequire) =>
  applyOverrides(initTranslation(lang, dictRequire), getI18nOverrides()?.[lang])
