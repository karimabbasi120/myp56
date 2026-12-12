// Anonymous visit counting with GoatCounter (no cookies, no personal data).
//
// Runs only on the public website. The iOS app loads the same code from a
// local scheme, and local development runs on localhost; checking the
// hostname keeps both out, so the App Store privacy answers stay "no data
// collected" and test visits don't pollute the numbers.
//
// The site uses hash routes (#/practice, #/mocks ...). GoatCounter's default
// counts location.pathname only, which would log every screen as the home
// page, so each route change is counted explicitly with the hash included.

// The github.io address now redirects to the custom domain, but it stays in
// the list so nothing is lost if that redirect is ever removed.
const SITE_HOSTS = ['myp56.org', 'www.myp56.org', 'karimabbasi120.github.io']
const ENDPOINT = 'https://myp56.goatcounter.com/count'

export function initAnalytics() {
  if (typeof window === 'undefined') return
  if (!SITE_HOSTS.includes(window.location.hostname)) return

  // Counting is done manually below, so disable the automatic page view.
  window.goatcounter = { no_onload: true }

  const count = () => {
    const path = window.location.hash.replace(/^#/, '') || '/'
    window.goatcounter?.count?.({ path })
  }

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://gc.zgo.at/count.js'
  script.dataset.goatcounter = ENDPOINT
  script.addEventListener('load', () => {
    count()
    window.addEventListener('hashchange', count)
  })
  document.head.appendChild(script)
}
