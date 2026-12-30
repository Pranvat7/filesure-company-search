import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Bookmark, Check, ChevronRight, Copy, X } from 'lucide-react'
import { formatCapital, formatDate, type Company } from '../lib/companies'
import type { Result } from '../lib/search'

function Monogram({ name }: { name: string }) {
  const [first, second] = name.split(' ')
  const tone = (first.charCodeAt(0) + first.length) % 6
  return <span className={`monogram tone-${tone}`} aria-hidden="true">{first[0]}{second?.[0]}</span>
}

function Status({ status }: { status: string }) {
  return <span className="status" data-status={status}>{status}</span>
}

function Cin({ cin }: { cin: string }) {
  const [copied, setCopied] = useState(false)
  const value = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(timer)
  }, [copied])
  async function copy() {
    try {
      await navigator.clipboard.writeText(cin)
      setCopied(true)
    } catch {
      // Leave the text selected for manual copying in restricted browsers.
      if (value.current) window.getSelection()?.selectAllChildren(value.current)
    }
  }
  return (
    <span className="cin inline-flex items-center">
      <code ref={value}>{cin}</code>
      <button type="button" className="copy grid place-items-center" onClick={copy}
        aria-label={copied ? 'Copied' : 'Copy CIN ' + cin} title={copied ? 'Copied' : 'Copy CIN'}>
        {copied ? <Check size={15} color="#078158" /> : <Copy size={14} />}
        {copied && <span className="copy-note" role="status">Copied</span>}
      </button>
    </span>
  )
}

function Highlight({ text, query }: { text: string; query: string }) {
  const parts = query.toLowerCase().match(/[a-z0-9]{2,}/g)?.slice(0, 12)
  if (!parts) return text
  const pattern = new RegExp('(' + parts.join('|') + ')', 'ig')
  return text.split(pattern).map((part, i) => i % 2 ? <mark key={i}>{part}</mark> : part)
}

type RecordProps = {
  result: Result
  saved: boolean
  onSave: () => void
  onDetails: () => void
  query: string
}

export function CompanyRow({ result, saved, onSave, onDetails, query }: RecordProps) {
  const { company: c, source } = result
  const saveLabel = (saved ? 'Remove from saved' : 'Save company') + ' · ' + c.cin
  return (
    <tr className="record" onClick={event => {
      if ((event.target as HTMLElement).closest('button, .cin') || window.getSelection()?.toString()) return
      onDetails()
    }}>
      <td className="identity">
        <div className="flex items-center">
          <Monogram name={c.name} />
          <div className="min-w-0">
            <button className="company-link" onClick={onDetails}>
              <Highlight text={c.name} query={source === 'name' ? query : ''} />
            </button>
            <Cin cin={c.cin} />
            {c.oldName && <div className={source === 'former' ? 'alias matched' : 'alias'}>
              Formerly <Highlight text={c.oldName} query={source === 'former' ? query : ''} />
            </div>}
          </div>
        </div>
      </td>
      <td className="state">{c.state}</td>
      <td className="standing"><Status status={c.status} /></td>
      <td className="date"><span className="small-label">Incorporated</span>{formatDate(c.incorporated)}</td>
      <td className="capital"><span className="small-label">Paid-up capital</span>{formatCapital(c.capital)}</td>
      <td className="actions">
        <div className="flex items-center justify-end">
          <button className="bookmark icon-btn" title={saved ? 'Remove from saved' : 'Save company'}
            aria-label={saveLabel} aria-pressed={saved} onClick={onSave}>
            <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
          </button>
          <ChevronRight aria-hidden="true" className="row-chevron" size={17} />
        </div>
      </td>
    </tr>
  )
}

export function Dialog({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return (
    <dialog ref={ref} aria-labelledby="dialog-title" onCancel={onClose}
      onClick={e => { if (e.target === ref.current) onClose() }}>
      <div className="dialog-inner">
        <button className="icon-btn close" aria-label="Close" onClick={onClose}><X size={20} /></button>
        {children}
      </div>
    </dialog>
  )
}

export function CompanyDetail({ company: c, saved, onSave }: {
  company: Company; saved: boolean; onSave: () => void
}) {
  return (
    <>
      <div className="flex items-center gap-3">
        <Monogram name={c.name} /><Status status={c.status} />
      </div>
      <h2 id="dialog-title">{c.name}</h2>
      {c.oldName && <p className="detail-alias">Formerly {c.oldName}</p>}
      <dl className="details">
        <div><dt>Company number (CIN)</dt><dd><Cin cin={c.cin} /></dd></div>
        <div><dt>State</dt><dd>{c.state}</dd></div>
        <div><dt>Incorporated</dt><dd>{formatDate(c.incorporated)}</dd></div>
        <div><dt>Paid-up capital</dt><dd>{formatCapital(c.capital)}</dd></div>
      </dl>
      <button className="primary w-full" aria-pressed={saved} onClick={onSave}>
        <Bookmark size={17} fill={saved ? 'currentColor' : 'none'} />
        {saved ? 'Remove from saved' : 'Save company'}
      </button>
    </>
  )
}
