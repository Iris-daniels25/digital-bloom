import { submitInquiry } from './submitInquiry.js'

const endpoints = {
  community: import.meta.env.VITE_COMMUNITY_SIGNUP_ENDPOINT,
  skinsense: import.meta.env.VITE_SKINSENSE_SIGNUP_ENDPOINT,
}

export function signupAvailable(list) {
  return /^https:\/\/formspree\.io\/f\/[a-z0-9]+$/i.test(endpoints[list] || '')
}

export function submitSignup(form, list, source) {
  const data = new FormData(form)
  data.delete('consentGiven')
  data.delete('website')
  data.set('_gotcha', '')
  data.set('consent', 'Yes')
  data.set('formType', list)
  data.set('source', source)
  return submitInquiry(data, endpoints[list] || '')
}
