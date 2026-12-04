import { useEffect } from 'react'
import Icon from './Icon'

export default function ThankYouPopup({
  open,
  onClose,
  title = 'Thank You!',
  message = 'Our cybersecurity and audit team has received your inquiry and will contact you within 24 business hours.',
}) {
  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') onClose?.()
    }
    document.addEventListener('keydown', onKey)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="thankyou-overlay" role="dialog" aria-modal="true" aria-labelledby="thankyou-title" onClick={onClose}>
      <div className="thankyou-modal" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="thankyou-close" aria-label="Close" onClick={onClose}>
          &times;
        </button>
        <span className="thankyou-icon"><Icon name="check" /></span>
        <h3 id="thankyou-title">{title}</h3>
        <p>{message}</p>
        <button type="button" className="btn btn-orange thankyou-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}
