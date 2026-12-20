import { useState, useEffect } from 'react'
import { X, CheckCircle2, Loader2 } from 'lucide-react'

export default function OrderModal({ isOpen, onClose }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState('idle') // 'idle' | 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  // Закриття по клавіші Escape
  useEffect(() => {
    const handleKeyDown = e => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    try {
      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error('Помилка відправки замовлення')
      }

      setStatus('success')
      setName('')
      setPhone('')
    } catch {
      setStatus('error')
      setErrorMsg('Не вдалося надіслати заявку. Спробуйте ще раз.')
    }
  }

  const handleClose = () => {
    setStatus('idle')
    setErrorMsg('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-sapphire/70 px-4 backdrop-blur-sm"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-milk p-8 text-sapphire shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Кнопка закриття */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Закрити"
          className="absolute top-5 right-5 cursor-pointer text-sapphire/60 transition hover:text-sapphire"
        >
          <X className="h-6 w-6" />
        </button>

        {status === 'success' ? (
          <div className="flex flex-col items-center py-6 text-center">
            <CheckCircle2 className="h-14 w-14 text-gold" />
            <h3 className="mt-4 font-heading text-2xl font-extrabold uppercase">
              Дякуємо за замовлення!
            </h3>
            <p className="mt-2 text-base text-sapphire/80">
              Ми отримали вашу заявку і скоро зателефонуємо для уточнення деталей.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 cursor-pointer rounded-full bg-gold px-8 py-3 font-heading text-lg font-extrabold text-sapphire transition hover:brightness-105"
            >
              Чудово
            </button>
          </div>
        ) : (
          <>
            <h3 className="font-heading text-2xl font-extrabold uppercase md:text-3xl">
              Замовити Зірку
            </h3>
            <p className="mt-2 text-sm text-sapphire/80">
              Залиште контакти, і ми зв'яжемося з вами для підтвердження замовлення.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="order-name" className="mb-1.5 block text-sm font-semibold">
                  Ім'я
                </label>
                <input
                  id="order-name"
                  type="text"
                  required
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Ваше ім'я"
                  className="w-full rounded-2xl border border-sapphire/20 bg-white px-4 py-3 text-sapphire outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40"
                />
              </div>

              <div>
                <label htmlFor="order-phone" className="mb-1.5 block text-sm font-semibold">
                  Номер телефону
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+38 (0XX) XXX-XX-XX"
                  className="w-full rounded-2xl border border-sapphire/20 bg-white px-4 py-3 text-sapphire outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/40"
                />
              </div>

              {status === 'error' && <p className="text-sm font-medium text-crimson">{errorMsg}</p>}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 font-heading text-lg font-extrabold text-sapphire shadow-md transition hover:scale-[1.01] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Надсилаємо...
                  </>
                ) : (
                  'Замовити'
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
