const APPS_SCRIPT_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbyd3Pd-vtvaTD7xmO_15urxw_VbFuspdP0abvOzQIKavsTR-b6bEcD8VmkdXGptGEZi/exec'

export function getGclid() {
  if (typeof window === 'undefined') return ''
  try {
    const params = new URLSearchParams(window.location.search)
    const fromUrl =
      params.get('gclid') || params.get('wbraid') || params.get('gbraid')
    if (fromUrl) {
      window.sessionStorage.setItem('gclid', fromUrl)
      return fromUrl
    }
    return window.sessionStorage.getItem('gclid') || ''
  } catch {
    return ''
  }
}

export function trackContactClick(channel) {
  if (typeof window === 'undefined') return
  const gclid = getGclid()
  const page = window.location.href
  const payload = new URLSearchParams({
    event: 'contact_click',
    channel: channel || 'Contact Button',
    gclid,
    page,
    referrer: document.referrer || '',
    fullName: 'Contact Click Tracker',
    email: 'tracker@itcindia.org',
    phone: '0000000000',
    organization: 'Website',
    inquiryType: channel || 'Contact Button',
    message: `Contact button clicked. Channel: ${channel || 'Contact Button'}. GCLID: ${gclid || 'Not provided'}. Page: ${page}.`,
    formSource: `Contact Click - ${channel || 'Contact Button'}`,
  })

  try {
    fetch(APPS_SCRIPT_WEB_APP_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: payload.toString(),
      keepalive: true,
    }).catch(() => {})
  } catch {
    // ignore
  }
}
