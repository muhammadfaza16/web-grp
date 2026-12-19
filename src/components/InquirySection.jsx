import { useState } from 'react'
import { Check, Copy, MapPin, MessageCircle, ShieldCheck } from 'lucide-react'
import { SHOWROOM_CONFIG, buildWhatsAppUrl } from '../data/units'

const INITIAL_FORM = {
  name: '',
  phone: '',
  intent: 'Cari unit tertentu',
  targetYear: '',
  notes: '',
}

export function InquirySection({ onCopyText }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [draft, setDraft] = useState('')

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Nama wajib diisi'
    if (form.phone.replace(/\D/g, '').length < 9) {
      nextErrors.phone = 'Masukkan nomor WhatsApp yang valid'
    }
    if (!form.notes.trim()) {
      nextErrors.notes = 'Tuliskan spesifikasi atau kondisi motor secara singkat'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const message = [
      `Halo ${SHOWROOM_CONFIG.name},`,
      `Nama: ${form.name.trim()}`,
      `WhatsApp: ${form.phone.trim()}`,
      `Kebutuhan: ${form.intent}`,
      form.targetYear.trim() ? `Tahun / budget: ${form.targetYear.trim()}` : null,
      `Catatan: ${form.notes.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')

    setDraft(message)
  }

  return (
    <section id="tukar-tambah" className="section section--bordered">
      <div className="container inquiry-grid">
        <div className="inquiry-info">
          <div className="section__head-copy">
            <h2 className="section__title">
              Titip cari & tukar tambah
            </h2>
            <p className="section__subtitle">
              Sedang mengincar tahun atau livery tertentu? Ceritakan
              spesifikasinya, atau ajukan RX-King lama Anda untuk penilaian
              awal.
            </p>
          </div>

          <ul className="inquiry-list">
            <li>
              <ShieldCheck size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>
                Valuasi awal cukup dari foto detail mesin, blok, tangki, dan
                kelengkapan surat — survei menyusul setelah angka disepakati.
              </span>
            </li>
            <li>
              <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>
                Kunjungan showroom di {SHOWROOM_CONFIG.city} berbasis janji temu
                agar unit bisa dipanaskan dari dingin dan diuji tanpa terburu
                waktu.
              </span>
            </li>
            <li>
              <Check size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>
                Formulir ini merangkai pesan siap kirim ke WhatsApp tanpa
                menyimpan data Anda di mana pun.
              </span>
            </li>
          </ul>
        </div>

        <div className="form-card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="field">
                <label className="field__label" htmlFor="inq-name">
                  Nama
                </label>
                <input
                  id="inq-name"
                  type="text"
                  className="field__input"
                  value={form.name}
                  onChange={handleChange('name')}
                  placeholder="Budi Santoso"
                />
                {errors.name && (
                  <span className="field__error">{errors.name}</span>
                )}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="inq-phone">
                  No. WhatsApp
                </label>
                <input
                  id="inq-phone"
                  type="tel"
                  className="field__input"
                  value={form.phone}
                  onChange={handleChange('phone')}
                  placeholder="0812xxxxxxxx"
                />
                {errors.phone && (
                  <span className="field__error">{errors.phone}</span>
                )}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="inq-intent">
                  Kebutuhan
                </label>
                <select
                  id="inq-intent"
                  className="field__select"
                  value={form.intent}
                  onChange={handleChange('intent')}
                >
                  <option value="Cari unit tertentu">Cari unit tertentu</option>
                  <option value="Tukar tambah">Tukar tambah</option>
                  <option value="Titip jual">Titip jual</option>
                </select>
              </div>

              <div className="field">
                <label className="field__label" htmlFor="inq-year">
                  Tahun / kisaran harga
                </label>
                <input
                  id="inq-year"
                  type="text"
                  className="field__input"
                  value={form.targetYear}
                  onChange={handleChange('targetYear')}
                  placeholder="Misal 1995–2004, maks 35 jt"
                />
              </div>

              <div className="field field--full">
                <label className="field__label" htmlFor="inq-notes">
                  Catatan singkat
                </label>
                <textarea
                  id="inq-notes"
                  className="field__textarea"
                  value={form.notes}
                  onChange={handleChange('notes')}
                  placeholder="Warna yang dicari, domisili plat, atau kondisi motor yang ingin ditukar tambah"
                />
                {errors.notes && (
                  <span className="field__error">{errors.notes}</span>
                )}
              </div>
            </div>

            <div className="form-actions">
              <span className="form-note">
                Pesan dirangkai untuk langsung dilanjutkan di WhatsApp
              </span>
              <button type="submit" className="btn btn--primary">
                Rangkai pesan WhatsApp
              </button>
            </div>
          </form>

          {draft && (
            <div className="draft-box" role="status" aria-live="polite">
              <pre className="draft-box__pre">{draft}</pre>
              <div className="draft-box__actions">
                <a
                  href={buildWhatsAppUrl(draft, SHOWROOM_CONFIG.whatsappNumber)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--accent btn--sm"
                >
                  <MessageCircle size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>WA 1 · {SHOWROOM_CONFIG.whatsappDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    draft,
                    SHOWROOM_CONFIG.whatsappSecondaryNumber,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary btn--sm"
                >
                  <MessageCircle size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>WA 2 · {SHOWROOM_CONFIG.whatsappSecondaryDisplay}</span>
                </a>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  onClick={() => onCopyText(draft)}
                >
                  <Copy size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>Salin pesan</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
