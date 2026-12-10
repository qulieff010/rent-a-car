import { useEffect, useMemo, useState } from 'react'
import {
  addDays,
  cars,
  categories,
  dayCount,
  defaultSearch,
  faqs,
  locations,
  money,
  perks,
  prettyDate,
  quote,
  reviews,
  routes,
  steps,
} from './data'

const emptyCustomer = { name: '', phone: '', email: '', note: '' }

function App() {
  const [search, setSearch] = useState(defaultSearch)
  const [category, setCategory] = useState('Hamısı')
  const [menuOpen, setMenuOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [activeCarId, setActiveCarId] = useState(cars[0].id)
  const [customer, setCustomer] = useState(emptyCustomer)
  const [errors, setErrors] = useState({})
  const [confirmation, setConfirmation] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)

  const visibleCars = useMemo(
    () => (category === 'Hamısı' ? cars : cars.filter((car) => car.category === category)),
    [category],
  )

  const activeCar = cars.find((car) => car.id === activeCarId) ?? cars[0]
  const days = dayCount(search.from, search.to)
  const datesValid = days > 0
  const summary = quote(activeCar.price, datesValid ? days : 0)

  useEffect(() => {
    document.body.style.overflow = modalOpen ? 'hidden' : ''
    if (!modalOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setModalOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [modalOpen])

  function updateSearch(field, value) {
    setSearch((current) => ({ ...current, [field]: value }))
  }

  function showFleet(event) {
    event.preventDefault()
    if (!datesValid) return
    setCategory(search.category)
    document.getElementById('park')?.scrollIntoView({ behavior: 'smooth' })
  }

  function openBooking(carId) {
    setActiveCarId(carId)
    setConfirmation(null)
    setErrors({})
    setModalOpen(true)
    setMenuOpen(false)
  }

  function openRoute(route) {
    setSearch((current) => ({
      ...current,
      to: addDays(current.from, route.days),
      category: cars.find((car) => car.id === route.carId)?.category ?? current.category,
    }))
    openBooking(route.carId)
  }

  function updateCustomer(field, value) {
    setCustomer((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  function submitBooking(event) {
    event.preventDefault()
    const nextErrors = {}
    if (customer.name.trim().length < 2) nextErrors.name = 'Adı ən azı 2 hərflə yazın.'
    const digits = customer.phone.replace(/\D/g, '')
    if (digits.length < 9) nextErrors.phone = 'Əlaqə nömrəsini tam yazın.'
    if (customer.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
      nextErrors.email = 'E-poçt ünvanı düzgün deyil.'
    }
    if (!datesValid) nextErrors.dates = 'Qaytarma tarixi götürmə tarixindən sonra olmalıdır.'
    if (!activeCar) nextErrors.car = 'Avtomobil seçin.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const code = `QULIYEV-${String(Math.floor(1000 + Math.random() * 9000))}`
    setConfirmation({
      code,
      name: customer.name.trim(),
      car: activeCar.name,
      city: search.city,
      from: search.from,
      to: search.to,
      days: summary.days,
      pay: summary.pay,
    })
    setCustomer(emptyCustomer)
  }

  return (
    <>
      <div className="promo">3+ gün icarədə 5%, həftəlik sifarişdə 15% endirim.</div>

      <header className="nav">
        <a className="logo" href="#ust">
          <img className="logo-img" src="/logo.png" width={168} height={112} alt="Quliyev Rent a Car" />
        </a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Əsas">
          <a href="#park" onClick={() => setMenuOpen(false)}>
            Park
          </a>
          <a href="#ustunlukler" onClick={() => setMenuOpen(false)}>
            Üstünlüklər
          </a>
          <a href="#marsrutlar" onClick={() => setMenuOpen(false)}>
            Marşrutlar
          </a>
          <a href="#reyler" onClick={() => setMenuOpen(false)}>
            Rəylər
          </a>
          <a href="#suallar" onClick={() => setMenuOpen(false)}>
            Suallar
          </a>
        </nav>
        <div className="nav-actions">
          <button className="btn btn-gold" type="button" onClick={() => openBooking(activeCarId)}>
            Sifariş et
          </button>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Menyunu bağla' : 'Menyunu aç'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="ust">
        <section className="hero">
          <div className="hero-bg" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Bakı · Quliyev Rent</p>
              <h1>
                İcarə. <em>Yola çıx.</em>
              </h1>
              <p className="lede">Sığorta daxil, şəffaf qiymət, hava limanında təhvil.</p>
              <div className="hero-actions">
                <a className="btn btn-gold" href="#park">
                  Parka bax
                </a>
              </div>
              <dl className="stats">
                <div>
                  <dt>Park</dt>
                  <dd>48 maşın</dd>
                </div>
                <div>
                  <dt>Təhvil</dt>
                  <dd>15 dəq</dd>
                </div>
                <div>
                  <dt>Reytinq</dt>
                  <dd>4.9</dd>
                </div>
              </dl>
            </div>

            <form className="search" onSubmit={showFleet}>
            <label>
              <span>Götürmə</span>
              <select value={search.city} onChange={(event) => updateSearch('city', event.target.value)}>
                {locations.map((city) => (
                  <option key={city}>{city}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Başlanğıc</span>
              <input
                type="date"
                value={search.from}
                min={isoToday()}
                onChange={(event) => updateSearch('from', event.target.value)}
              />
            </label>
            <label>
              <span>Qaytarma</span>
              <input
                type="date"
                value={search.to}
                min={search.from}
                onChange={(event) => updateSearch('to', event.target.value)}
              />
            </label>
            <label>
              <span>Sinif</span>
              <select
                value={search.category}
                onChange={(event) => updateSearch('category', event.target.value)}
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <button className="btn btn-gold search-btn" type="submit">
              Maşınları göstər
            </button>
            {!datesValid && (
              <p className="form-error search-error" role="alert">
                Qaytarma tarixi götürmə tarixindən sonra olmalıdır.
              </p>
            )}
            </form>
          </div>
        </section>

        <section className="brands" aria-label="Markalar">
          {['Toyota', 'Hyundai', 'Volkswagen', 'Kia', 'Tesla', 'BMW', 'Mercedes', 'Range Rover'].map(
            (brand) => (
              <span key={brand}>{brand}</span>
            ),
          )}
        </section>

        <section className="section" id="park">
          <div className="section-head">
            <div>
              <p className="eyebrow">Park</p>
              <h2>Hazır avtomobillər</h2>
            </div>
            <p>{datesValid ? `${days} gün · endirim avtomatik` : 'Tarix seçin'}</p>
          </div>

          <div className="filters" role="tablist" aria-label="Sinif">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                className={item === category ? 'chip active' : 'chip'}
                aria-pressed={item === category}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          {visibleCars.length === 0 ? (
            <p className="empty">Bu sinifdə hazırda maşın yoxdur.</p>
          ) : (
            <div className="fleet">
              {visibleCars.map((car) => {
                const carQuote = quote(car.price, datesValid ? days : 1)
                return (
                  <article className="car" key={car.id}>
                    <div className="car-photo">
                      <img src={car.image} alt={car.name} />
                      <span>{car.category}</span>
                    </div>
                    <div className="car-body">
                      <div className="car-title">
                        <h3>
                          {car.name}
                          <span className="car-year">{car.year}</span>
                        </h3>
                        <p>{car.available} ədəd boşdur</p>
                      </div>
                      <ul className="specs">
                        <li>{car.seats} yer</li>
                        <li>{car.gear}</li>
                        <li>{car.fuel}</li>
                      </ul>
                      <div className="car-foot">
                        <div>
                          <strong>{money(car.price)}</strong>
                          <small>/ gün · depozit {money(car.deposit)}</small>
                          {datesValid && (
                            <small className="total-hint">
                              {carQuote.days} gün: {money(carQuote.pay)}
                              {carQuote.rate > 0 ? ` · -${carQuote.rate * 100}%` : ''}
                            </small>
                          )}
                        </div>
                        <button className="btn btn-line" type="button" onClick={() => openBooking(car.id)}>
                          Sifariş
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          )}
        </section>

        <section className="section" id="ustunlukler">
          <div className="section-head">
            <div>
              <p className="eyebrow">Üstünlüklər</p>
              <h2>Üstünlüklər</h2>
            </div>
          </div>
          <div className="perks">
            {perks.map((perk, index) => (
              <article key={perk.title}>
                <span>0{index + 1}</span>
                <h3>{perk.title}</h3>
                <p>{perk.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="proses">
          <div className="section-head">
            <div>
              <p className="eyebrow">Proses</p>
              <h2>3 addım</h2>
            </div>
          </div>
          <div className="steps">
            {steps.map((step) => (
              <article key={step.n}>
                <span>{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="marsrutlar">
          <div className="section-head">
            <div>
              <p className="eyebrow">Marşrutlar</p>
              <h2>Populyar marşrutlar</h2>
            </div>
          </div>
          <div className="routes">
            {routes.map((route) => {
              const car = cars.find((item) => item.id === route.carId)
              const routeQuote = quote(car.price, route.days)
              return (
                <article key={route.id}>
                  <p className="eyebrow">
                    {route.from} → {route.to}
                  </p>
                  <h3>
                    {route.days} gün · {car.name} · {car.year}
                  </h3>
                  <p>{route.text}</p>
                  <div className="route-foot">
                    <strong>{money(routeQuote.pay)}</strong>
                    <button className="btn btn-line" type="button" onClick={() => openRoute(route)}>
                      Bu marşrutu seç
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="section" id="reyler">
          <div className="section-head">
            <div>
              <p className="eyebrow">Rəylər</p>
              <h2>Rəylər</h2>
            </div>
          </div>
          <div className="reviews">
            <blockquote className="review featured">
              <p>{reviews[0].quote}</p>
              <footer>
                <strong>{reviews[0].name}</strong>
                <span>{reviews[0].trip}</span>
              </footer>
            </blockquote>
            <div className="review-side">
              {reviews.slice(1, 2).map((review) => (
                <blockquote className="review" key={review.name}>
                  <p>{review.quote}</p>
                  <footer>
                    <strong>{review.name}</strong>
                    <span>{review.trip}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="suallar">
          <div className="section-head">
            <div>
              <p className="eyebrow">Suallar</p>
              <h2>Sifarişdən əvvəl</h2>
            </div>
          </div>
          <div className="faqs">
            {faqs.map((item, index) => {
              const open = openFaq === index
              return (
                <article key={item.q} className={open ? 'open' : ''}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    {item.q}
                    <span aria-hidden="true">{open ? '–' : '+'}</span>
                  </button>
                  {open && <p>{item.a}</p>}
                </article>
              )
            })}
          </div>
        </section>

        <section className="band">
          <div>
            <p className="eyebrow">Hazırsan?</p>
            <h2>Sifariş ver.</h2>
            <p>Təsdiq bir neçə dəqiqəyə.</p>
          </div>
          <button className="btn btn-ink" type="button" onClick={() => openBooking(activeCarId)}>
            Sifarişə başla
          </button>
        </section>
      </main>

      <footer className="footer" id="elaqe">
        <div>
          <a className="logo" href="#ust">
            <img className="logo-img" src="/logo.png" width={168} height={112} alt="Quliyev Rent a Car" />
          </a>
          <p>Quliyev — Bakıda avtomobil icarəsi.</p>
        </div>
        <div>
          <h3>Əlaqə</h3>
          <p>
            <a href="tel:+994125550101">+994 12 555 01 01</a>
          </p>
          <p>
            <a href="mailto:info@quliyev.az">info@quliyev.az</a>
          </p>
          <p>Flame Towers yanı, Bakı</p>
        </div>
        <div>
          <h3>Saatlar</h3>
          <p>Hava limanı 24/7 · Ofis 09:00–21:00</p>
        </div>
      </footer>

      {modalOpen && (
        <div className="modal-root">
          <button className="modal-backdrop" type="button" aria-label="Bağla" onClick={() => setModalOpen(false)} />
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
            {confirmation ? (
              <div className="success">
                <p className="eyebrow">Sifariş qəbul olundu</p>
                <h3 id="booking-title">Təşəkkür, {confirmation.name}.</h3>
                <p>
                  Nömrə <strong>{confirmation.code}</strong>. Operator{' '}
                  {confirmation.city} üzrə {confirmation.car} üçün yazacaq.
                </p>
                <ul>
                  <li>
                    {prettyDate(confirmation.from)} — {prettyDate(confirmation.to)}
                  </li>
                  <li>
                    {confirmation.days} gün · {money(confirmation.pay)}
                  </li>
                </ul>
                <button className="btn btn-gold" type="button" onClick={() => setModalOpen(false)}>
                  Bağla
                </button>
              </div>
            ) : (
              <form onSubmit={submitBooking}>
                <div className="modal-head">
                  <div>
                    <p className="eyebrow">Sifariş</p>
                    <h3 id="booking-title">
                      {activeCar.name} · {activeCar.year}
                    </h3>
                  </div>
                  <button className="icon-btn" type="button" onClick={() => setModalOpen(false)} aria-label="Bağla">
                    ×
                  </button>
                </div>

                <label>
                  <span>Avtomobil</span>
                  <select value={activeCarId} onChange={(event) => setActiveCarId(event.target.value)}>
                    {cars.map((car) => (
                      <option key={car.id} value={car.id}>
                        {car.name} ({car.year}) — {money(car.price)} / gün
                      </option>
                    ))}
                  </select>
                </label>

                <div className="modal-grid">
                  <label>
                    <span>Ad</span>
                    <input
                      value={customer.name}
                      autoComplete="name"
                      onChange={(event) => updateCustomer('name', event.target.value)}
                    />
                    {errors.name && (
                      <small className="form-error" role="alert">
                        {errors.name}
                      </small>
                    )}
                  </label>
                  <label>
                    <span>Telefon</span>
                    <input
                      value={customer.phone}
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+994 50 000 00 00"
                      onChange={(event) => updateCustomer('phone', event.target.value)}
                    />
                    {errors.phone && (
                      <small className="form-error" role="alert">
                        {errors.phone}
                      </small>
                    )}
                  </label>
                </div>

                <label>
                  <span>E-poçt (istəyə bağlı)</span>
                  <input
                    type="email"
                    value={customer.email}
                    autoComplete="email"
                    onChange={(event) => updateCustomer('email', event.target.value)}
                  />
                  {errors.email && (
                    <small className="form-error" role="alert">
                      {errors.email}
                    </small>
                  )}
                </label>

                <label>
                  <span>Məntəqə</span>
                  <select value={search.city} onChange={(event) => updateSearch('city', event.target.value)}>
                    {locations.map((city) => (
                      <option key={city}>{city}</option>
                    ))}
                  </select>
                </label>

                <div className="modal-grid">
                  <label>
                    <span>Başlanğıc</span>
                    <input
                      type="date"
                      value={search.from}
                      min={isoToday()}
                      onChange={(event) => updateSearch('from', event.target.value)}
                    />
                  </label>
                  <label>
                    <span>Qaytarma</span>
                    <input
                      type="date"
                      value={search.to}
                      min={search.from}
                      onChange={(event) => updateSearch('to', event.target.value)}
                    />
                  </label>
                </div>
                {errors.dates && (
                  <p className="form-error" role="alert">
                    {errors.dates}
                  </p>
                )}

                <label>
                  <span>Qeyd</span>
                  <textarea
                    rows="3"
                    value={customer.note}
                    onChange={(event) => updateCustomer('note', event.target.value)}
                    placeholder="Uçuş nömrəsi, uşaq oturacağı..."
                  />
                </label>

                <div className="summary">
                  <div>
                    <span>Gündəlik</span>
                    <strong>{money(activeCar.price)}</strong>
                  </div>
                  <div>
                    <span>Müddət</span>
                    <strong>{datesValid ? `${summary.days} gün` : '—'}</strong>
                  </div>
                  <div>
                    <span>Endirim</span>
                    <strong>{summary.rate ? `${summary.rate * 100}%` : '0%'}</strong>
                  </div>
                  <div>
                    <span>Yekun</span>
                    <strong>{datesValid ? money(summary.pay) : '—'}</strong>
                  </div>
                </div>
                <p className="fine">Depozit {money(activeCar.deposit)} ayrıca bloklanır və qaytarılır.</p>

                <button className="btn btn-gold modal-submit" type="submit">
                  Sifarişi təsdiqlə
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}

function isoToday() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export default App
