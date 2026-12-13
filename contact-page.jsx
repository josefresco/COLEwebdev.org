/* global React, ReactDOM */

const FORM_ENDPOINT = 'https://formspree.io/f/xnjwgqld';

const INITIAL = {
  name: '', company: '', email: '', phone: '',
  website: '', message: '', newsletter: false,
};

function ContactPage() {
  const [fields, setFields] = React.useState(INITIAL);
  const formRef = React.useRef(null);
  const focusError = React.useRef(false);
  const successRef = React.useRef(null);
  const [errors, setErrors] = React.useState({});
  const [status, setStatus] = React.useState('idle'); /* idle | submitting | success | error */

  React.useEffect(() => {
    if (!focusError.current) return;
    focusError.current = false;
    formRef.current?.querySelector('[aria-invalid="true"]')?.focus();
  }, [errors]);

  React.useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  function set(key, val) {
    setFields(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: undefined }));
  }

  function validate() {
    const e = {};
    if (!fields.name.trim())    e.name    = 'Name is required.';
    if (!fields.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
      e.email = 'A valid email is required.';
    if (!fields.phone.trim())   e.phone   = 'Phone is required.';
    if (!fields.message.trim()) e.message = 'Please include a message.';
    return e;
  }

  async function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) {
      focusError.current = true;
      setErrors(e);
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject:   'Contact — COLEwebdev',
          name:       fields.name,
          company:    fields.company,
          email:      fields.email,
          phone:      fields.phone,
          website:    fields.website,
          message:    fields.message,
          newsletter: fields.newsletter ? 'Yes' : 'No',
        }),
      });
      if (res.ok) {
        setStatus('success');
        setFields(INITIAL);
        if (window.gtag) window.gtag('event', 'form_submit', { event_category: 'lead', form_name: 'contact' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <React.Fragment>
      <Header />

      {/* ── Intro ── */}
      <section className="ct-intro">
        <div className="shell">
          <span className="eyebrow">Get in touch</span>
          <h1 className="ct-intro-hl">Let's talk.</h1>
        </div>
      </section>

      {/* ── Main ── */}
      <section className="ct-main">
        <div className="shell">
          <div className="ct-grid">

            {/* ── Contact info ── */}
            <aside className="ct-info">
              <div className="ct-info-block">
                <div className="ct-info-label">Phone</div>
                <a className="ct-phone" href="tel:5084132043">508.413.2043</a>
              </div>

              <div className="ct-info-block">
                <div className="ct-info-label">Email</div>
                <p className="ct-detail">
                  <a href="mailto:info@colewebdev.com">info@colewebdev.com</a>
                </p>
              </div>

              <div className="ct-info-block">
                <div className="ct-info-label">Studio</div>
                <p className="ct-detail">
                  3960 State Hwy, Unit 4<br />Eastham, MA 02642
                </p>
              </div>

              <div className="ct-info-block">
                <div className="ct-info-label">Mailing</div>
                <p className="ct-detail">
                  PO Box 423<br />North Eastham, MA 02651
                </p>
              </div>

              <div className="ct-info-block">
                <div className="ct-info-label">Hours</div>
                <div className="ct-hours-row">
                  <span className="ct-hours-label">Mon – Fri</span>
                  <span>9 am – 5 pm</span>
                </div>
                <div className="ct-hours-row">
                  <span className="ct-hours-label">Sat</span>
                  <span>2 – 5 pm by appt.</span>
                </div>
                <span className="ct-bronco">
                  <img src="assets/horse.png" alt="" className="ct-bronco-img" aria-hidden="true" />
                  If you see our Bronco, we're here
                </span>
              </div>
            </aside>

            {/* ── Form ── */}
            <div className="ct-form-wrap">
              {status === 'success' ? (
                <div className="ct-success">
                  <div className="ct-success-icon">✓</div>
                  <h2 className="ct-success-hl" ref={successRef} tabIndex={-1}>Message received.</h2>
                  <p className="ct-success-body">
                    Thanks for reaching out — we'll be in touch shortly.
                  </p>
                </div>
              ) : (
                <React.Fragment>
                  <h2 className="ct-form-title">Questions or comments?</h2>
                  <p className="ct-form-sub">
                    Use this form for general inquiries. For a project quote, use our{' '}
                    <a href="quote.html">
                      Request a Quote
                    </a>{' '}
                    form.
                  </p>

                  <form ref={formRef} className="ct-form" onSubmit={handleSubmit} noValidate>

                    <div className="ct-row">
                      <div className="ct-field">
                        <label className="ct-label" htmlFor="ct-name">
                          Name <span className="req">*</span>
                        </label>
                        <input
                          id="ct-name"
                          required
                          aria-invalid={errors.name ? true : undefined}
                          aria-describedby={errors.name ? 'ct-name-error' : undefined}
                          className={`ct-input${errors.name ? ' error' : ''}`}
                          type="text"
                          placeholder="First Last"
                          value={fields.name}
                          onChange={e => set('name', e.target.value)}
                        />
                        {errors.name && <span id="ct-name-error" className="ct-error-msg">{errors.name}</span>}
                      </div>

                      <div className="ct-field">
                        <label className="ct-label" htmlFor="ct-company">
                          Company / Project <span className="ct-optional">(optional)</span>
                        </label>
                        <input
                          id="ct-company"
                          className={`ct-input${errors.company ? ' error' : ''}`}
                          type="text"
                          value={fields.company}
                          onChange={e => set('company', e.target.value)}
                        />
                        {errors.company && <span className="ct-error-msg">{errors.company}</span>}
                      </div>
                    </div>

                    <div className="ct-row">
                      <div className="ct-field">
                        <label className="ct-label" htmlFor="ct-email">
                          Email <span className="req">*</span>
                        </label>
                        <input
                          id="ct-email"
                          required
                          aria-invalid={errors.email ? true : undefined}
                          aria-describedby={errors.email ? 'ct-email-error' : undefined}
                          className={`ct-input${errors.email ? ' error' : ''}`}
                          type="email"
                          value={fields.email}
                          onChange={e => set('email', e.target.value)}
                        />
                        {errors.email && <span id="ct-email-error" className="ct-error-msg">{errors.email}</span>}
                      </div>

                      <div className="ct-field">
                        <label className="ct-label" htmlFor="ct-phone">
                          Phone <span className="req">*</span>
                        </label>
                        <input
                          id="ct-phone"
                          required
                          aria-invalid={errors.phone ? true : undefined}
                          aria-describedby={errors.phone ? 'ct-phone-error' : undefined}
                          className={`ct-input${errors.phone ? ' error' : ''}`}
                          type="tel"
                          value={fields.phone}
                          onChange={e => set('phone', e.target.value)}
                        />
                        {errors.phone && <span id="ct-phone-error" className="ct-error-msg">{errors.phone}</span>}
                      </div>
                    </div>

                    <div className="ct-field">
                      <label className="ct-label" htmlFor="ct-website">Website</label>
                      <input
                        id="ct-website"
                        className="ct-input"
                        type="url"
                        placeholder="https://"
                        value={fields.website}
                        onChange={e => set('website', e.target.value)}
                      />
                    </div>

                    <div className="ct-field">
                      <label className="ct-label" htmlFor="ct-message">
                        Questions / Comments <span className="req">*</span>
                      </label>
                      <textarea
                        id="ct-message"
                          required
                          aria-invalid={errors.message ? true : undefined}
                          aria-describedby={errors.message ? 'ct-message-error' : undefined}
                        className={`ct-textarea${errors.message ? ' error' : ''}`}
                        rows={5}
                        value={fields.message}
                        onChange={e => set('message', e.target.value)}
                      />
                      {errors.message && <span id="ct-message-error" className="ct-error-msg">{errors.message}</span>}
                    </div>

                    <label className="ct-check-wrap">
                      <input
                        className="ct-check"
                        type="checkbox"
                        checked={fields.newsletter}
                        onChange={e => set('newsletter', e.target.checked)}
                      />
                      <span className="ct-check-label">
                        Sign me up for the COLEwebdev quarterly eNewsletter.
                      </span>
                    </label>

                    {status === 'error' && (
                      <p role="alert" className="ct-error-msg" style={{ fontSize: 14 }}>
                        Something went wrong. Please try again or call us at{' '}
                        <a href="tel:5084132043">508.413.2043</a>.
                      </p>
                    )}

                    <div className="ct-submit-row">
                      <button
                        className="btn btn--primary"
                        type="submit"
                        disabled={status === 'submitting'}
                      >
                        {status === 'submitting' ? 'Sending…' : 'Send message'}
                        {status !== 'submitting' && <span className="arrow"> →</span>}
                      </button>
                      <span className="ct-submit-note">
                        We respond fast.
                      </span>
                    </div>
                    <p className="form-privacy">By submitting, you agree to our <a href="privacy.html">Privacy Policy</a>. We never share your information.</p>

                  </form>
                </React.Fragment>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Map */}
      <section className="ct-map">
        <div className="shell">
          <div className="ct-map-hd">
            <span className="eyebrow">Find us</span>
            <h2 className="ct-map-hl">3960 State Hwy, Eastham, MA</h2>
            <p className="ct-map-sub">
              On Route 6, north of the Eastham rotary.{' '}
              <a
                href="https://www.openstreetmap.org/?mlat=41.8484&mlon=-69.9865#map=16/41.8484/-69.9865"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in OpenStreetMap →
              </a>
            </p>
          </div>
          <div className="ct-map-frame-wrap">
            <iframe
              className="ct-map-frame"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-70.010%2C41.835%2C-69.965%2C41.862&layer=mapnik&marker=41.8484%2C-69.9865"
              loading="lazy"
              title="COLEwebdev studio — 3960 State Hwy, Eastham MA"
            />
          </div>
        </div>
      </section>

      <Footer />
    </React.Fragment>
  );
}

const ctRoot = createAppRoot(document.getElementById('root'));
ctRoot.render(<ContactPage />);
