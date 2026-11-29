import { CheckCircle2 } from 'lucide-react'

// Floating-label input. The label sits inside the field and glides up when the
// field is focused or filled; a gold underline grows from the centre on focus,
// and a tick appears once a filled field passes its validation rules.
export default function Field({ label, icon: Icon, textarea = false, className = '', required, ...props }) {
  const Tag = textarea ? 'textarea' : 'input'
  return (
    <label className={`group relative block ${className}`}>
      <Tag
        {...props}
        required={required}
        placeholder=" "
        className={`peer fx w-full resize-none ${Icon ? 'pl-12' : 'pl-4'} pr-11 ${textarea ? 'min-h-32 pt-7' : 'h-14 pt-5'}`}
      />
      {Icon && (
        <Icon
          size={18}
          className={`pointer-events-none absolute left-4 text-navy-900/35 transition-colors duration-300 group-focus-within:text-gold-500 peer-[:not(:placeholder-shown)]:text-navy-900/70 ${
            textarea ? 'top-[18px]' : 'top-1/2 -translate-y-1/2'
          }`}
        />
      )}
      <span
        className={`pointer-events-none absolute ${Icon ? 'left-12' : 'left-4'} origin-left text-navy-900/50 transition-all duration-300 ease-out
          ${textarea ? 'top-4' : 'top-1/2 -translate-y-1/2'}
          peer-focus:top-2.5 peer-focus:translate-y-0 peer-focus:text-[11px] peer-focus:font-semibold peer-focus:uppercase peer-focus:tracking-[0.14em] peer-focus:text-gold-600
          peer-[:not(:placeholder-shown)]:top-2.5 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[0.14em]`}
      >
        {label}
        {required && <span className="text-gold-500"> *</span>}
      </span>
      <span className="pointer-events-none absolute inset-x-5 bottom-0 h-[2px] origin-center scale-x-0 rounded-full bg-gradient-to-r from-gold-600 via-gold-300 to-gold-600 transition-transform duration-500 peer-focus:scale-x-100" />
      <CheckCircle2
        size={18}
        className={`pointer-events-none absolute right-4 scale-50 text-emerald-500 opacity-0 transition-all duration-300 peer-[:valid:not(:placeholder-shown)]:scale-100 peer-[:valid:not(:placeholder-shown)]:opacity-100 ${
          textarea ? 'top-[18px]' : 'top-1/2 -translate-y-1/2'
        }`}
      />
    </label>
  )
}
