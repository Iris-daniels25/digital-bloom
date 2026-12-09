import { submitInquiry } from './submitInquiry.js'

const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT
const signupLists = new Set(['community', 'skinsense'])

export function signupAvailable(list) {
  return signupLists.has(list) && /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(endpoint || '')
}

export function submitSignup(form, { list, formType, source, consentType }) {
  if (!signupAvailable(list)) throw new Error('Signup submissions are unavailable.')

  const data = new FormData(form)
  data.delete('consentGiven')
  data.delete('website')
  data.set('_gotcha', '')
  data.set('consent', 'Yes')
  data.set('formType', formType)
  data.set('source', source)
  data.set('consentType', consentType)
  return submitInquiry(data, endpoint)
}
