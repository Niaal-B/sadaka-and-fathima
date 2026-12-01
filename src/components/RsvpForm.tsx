import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckIcon, Loader2Icon, MinusIcon, PlusIcon } from 'lucide-react';
import { isRsvpConfigured, loadSavedRsvp, saveRsvp, submitRsvp, type SavedRsvp } from '../lib/rsvp';

const MAX_GUESTS = 10;
const SAVED_EVENT = 'rsvp:saved';

type Status = 'idle' | 'submitting' | 'error';

/** Keeps every mounted form (popup + section) in sync with the saved RSVP. */
function useSavedRsvp() {
  const [saved, setSaved] = React.useState<SavedRsvp | null>(() => loadSavedRsvp());
  React.useEffect(() => {
    const sync = () => setSaved(loadSavedRsvp());
    window.addEventListener(SAVED_EVENT, sync);
    return () => window.removeEventListener(SAVED_EVENT, sync);
  }, []);
  return saved;
}

export function RsvpForm({ idPrefix }: { idPrefix: string }) {
  const saved = useSavedRsvp();
  const [editing, setEditing] = React.useState(false);
  const [name, setName] = React.useState(saved?.name ?? '');
  const [attending, setAttending] = React.useState<boolean | null>(saved ? saved.attending : null);
  const [guests, setGuests] = React.useState(saved?.guests || 1);
  const [website, setWebsite] = React.useState('');
  const [status, setStatus] = React.useState<Status>('idle');
  const [touched, setTouched] = React.useState(false);

  // When a response is saved from the other form instance, mirror it here.
  React.useEffect(() => {
    if (!saved) return;
    setName(saved.name);
    setAttending(saved.attending);
    setGuests(saved.guests || 1);
  }, [saved]);

  const showThanks = saved && !editing;
  const nameOk = name.trim().length >= 2;
  const canSubmit = nameOk && attending !== null && status !== 'submitting';

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit || attending === null) return;
    setStatus('submitting');
    try {
      await submitRsvp({ name, attending, guests, website });
      saveRsvp({ name: name.trim(), attending, guests: attending ? guests : 0 });
      window.dispatchEvent(new Event(SAVED_EVENT));
      setEditing(false);
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  };

  if (!isRsvpConfigured) {
    return (
      <p className="rounded-2xl border border-gold/30 bg-white/40 px-4 py-3 font-sans text-[12px] leading-5 text-navy">
        RSVP isn't set up yet. Please check back soon.
      </p>);

  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {showThanks ?
      <motion.div
        key="thanks"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.45 }}
        className="text-center"
        role="status">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 bg-wine text-[#f3dc9f] shadow-md">
            <CheckIcon className="h-6 w-6" strokeWidth={1.8} aria-hidden="true" />
          </div>
          <p className="mt-3 font-script text-[34px] leading-tight">
            <span className="text-foil">Thank you, {saved.name.split(' ')[0]}</span>
          </p>
          <p className="mt-1 font-sans text-[13px] leading-6 text-ink">
            {saved.attending ?
          `We can't wait to celebrate with you${saved.guests > 1 ? ` — ${saved.guests} guests` : ''}.` :
          "We'll miss you, and we're grateful for your blessings."}
          </p>
          <button
          type="button"
          onClick={() => setEditing(true)}
          className="mt-3 font-sans text-[11px] tracking-[0.14em] text-wine underline decoration-gold/50 underline-offset-4 hover:text-plum">
            CHANGE RESPONSE
          </button>
        </motion.div> :

      <motion.form
        key="form"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.45 }}
        onSubmit={onSubmit}
        noValidate
        className="space-y-4 text-left">
          <div>
            <label
            htmlFor={`${idPrefix}-name`}
            className="mb-1.5 block font-sans text-[10px] font-medium tracking-[0.28em] text-wine/80">
              YOUR NAME
            </label>
            <input
            id={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            maxLength={80}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            aria-invalid={touched && !nameOk}
            className={`w-full rounded-xl border bg-white/70 px-4 py-2.5 font-sans text-[14px] text-plum placeholder:text-navy/35 focus:outline-none focus:ring-2 focus:ring-gold/40 ${
            touched && !nameOk ? 'border-blush' : 'border-gold/35'}`
            } />
            {touched && !nameOk &&
          <p className="mt-1 font-sans text-[11px] text-blush">Please enter your name.</p>
          }
          </div>

          <fieldset>
            <legend className="mb-1.5 block font-sans text-[10px] font-medium tracking-[0.28em] text-wine/80">
              WILL YOU ATTEND?
            </legend>
            <div className="grid grid-cols-2 gap-2">
              {[
            { value: true, label: 'Joyfully attending' },
            { value: false, label: 'Regretfully declining' }].
            map((opt) => {
              const active = attending === opt.value;
              return (
                <button
                  key={opt.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setAttending(opt.value)}
                  className={`rounded-xl border px-2 py-2.5 font-serif text-[15px] leading-tight transition-all active:scale-95 ${
                  active ?
                  'border-gold/70 bg-wine text-[#f6e6c4] shadow-md' :
                  'border-gold/35 bg-white/60 text-plum hover:bg-white/80'}`
                  }>
                    {opt.label}
                  </button>);

            })}
            </div>
            {touched && attending === null &&
          <p className="mt-1 font-sans text-[11px] text-blush">Please choose one.</p>
          }
          </fieldset>

          <AnimatePresence initial={false}>
            {attending &&
          <motion.div
            key="guests"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden">
                <p className="mb-1.5 font-sans text-[10px] font-medium tracking-[0.28em] text-wine/80">
                  NUMBER OF GUESTS
                </p>
                <div className="flex items-center justify-between rounded-xl border border-gold/35 bg-white/60 px-2 py-1.5">
                  <button
                type="button"
                aria-label="Fewer guests"
                disabled={guests <= 1}
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full text-wine transition active:scale-90 disabled:opacity-30">
                    <MinusIcon className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                  <span className="font-serif text-[22px] font-semibold text-plum" aria-live="polite">
                    {guests}
                    <span className="ml-1.5 font-sans text-[11px] font-normal text-navy/70">
                      {guests === 1 ? 'person' : 'people'}
                    </span>
                  </span>
                  <button
                type="button"
                aria-label="More guests"
                disabled={guests >= MAX_GUESTS}
                onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                className="flex h-9 w-9 items-center justify-center rounded-full text-wine transition active:scale-90 disabled:opacity-30">
                    <PlusIcon className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </motion.div>
          }
          </AnimatePresence>

          {/* honeypot — hidden from people, bots fill it */}
          <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="absolute -left-[9999px] h-0 w-0 opacity-0" />

          {status === 'error' &&
        <p role="alert" className="rounded-xl bg-blush/10 px-3 py-2 text-center font-sans text-[12px] text-wine">
              Couldn't send your RSVP. Please check your connection and try again.
            </p>
        }

          <button
          type="submit"
          disabled={status === 'submitting'}
          className="flex w-full items-center justify-center gap-2 rounded-full border border-goldsoft/70 bg-wine py-3 font-sans text-[12px] font-medium tracking-[0.24em] text-[#f6e6c4] shadow-[0_8px_20px_-8px_rgba(74,19,41,0.7)] transition active:scale-[0.98] disabled:opacity-70">
            {status === 'submitting' ?
          <>
                <Loader2Icon className="h-4 w-4 animate-spin" aria-hidden="true" />
                SENDING…
              </> :
          saved ? 'UPDATE RSVP' : 'SEND RSVP'
          }
          </button>
        </motion.form>
      }
    </AnimatePresence>);

}
