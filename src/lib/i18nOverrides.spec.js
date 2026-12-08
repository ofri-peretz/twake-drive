import { getI18nOverrides, makePolyglot } from './i18nOverrides'

const dictionaries = {
  en: { Nav: { item_shared_drives: 'Team drives', item_drive: 'Files' } },
  fr: { Nav: { item_shared_drives: "Drives d'équipe", item_drive: 'Fichiers' } }
}
const dictRequire = lang => dictionaries[lang]

const setFlags = flags => {
  document.body.innerHTML = ''
  const node = document.createElement('div')
  node.dataset.cozy = JSON.stringify({ domain: 'cozy.example', flags })
  document.body.appendChild(node)
}

afterEach(() => {
  document.body.innerHTML = ''
})

describe('getI18nOverrides', () => {
  it('reads the drive.i18n-overrides flag of the page', () => {
    const overrides = { fr: { 'Nav.item_shared_drives': "Drives d'unité" } }
    setFlags({ 'drive.i18n-overrides': overrides })

    expect(getI18nOverrides()).toEqual(overrides)
  })

  it('gives nothing without the flag, a page without data or a flag that is not an object', () => {
    setFlags({ 'other.flag': true })
    expect(getI18nOverrides()).toBeNull()

    document.body.innerHTML = ''
    expect(getI18nOverrides()).toBeNull()

    setFlags({ 'drive.i18n-overrides': true })
    expect(getI18nOverrides()).toBeNull()
  })
})

describe('makePolyglot', () => {
  it('shows the texts of the product without overrides', () => {
    const polyglot = makePolyglot('fr', dictRequire)

    expect(polyglot.t('Nav.item_shared_drives')).toBe("Drives d'équipe")
  })

  it('shows the wording of the deployment for the language', () => {
    setFlags({
      'drive.i18n-overrides': {
        en: { 'Nav.item_shared_drives': 'Unit drives' },
        fr: { 'Nav.item_shared_drives': "Drives d'unité" }
      }
    })

    const polyglot = makePolyglot('fr', dictRequire)

    expect(polyglot.t('Nav.item_shared_drives')).toBe("Drives d'unité")
    expect(polyglot.t('Nav.item_drive')).toBe('Fichiers')
  })

  it('keeps the texts of a language without overrides', () => {
    setFlags({
      'drive.i18n-overrides': {
        en: { 'Nav.item_shared_drives': 'Unit drives' }
      }
    })

    const polyglot = makePolyglot('fr', dictRequire)

    expect(polyglot.t('Nav.item_shared_drives')).toBe("Drives d'équipe")
  })
})
