import React, { useMemo, useRef, useState } from 'react';
import { FLAVOURS, FINISHES, SIZES, formatPrice, getPrice } from './atelierData';
import { optimizeImage } from '../../utils/images';

const STYLES = {
  option:
    'relative flex cursor-pointer gap-1 border p-4 transition-colors duration-200 focus-within:ring-2 focus-within:ring-berry focus-within:ring-offset-2 focus-within:ring-offset-paper',
  optionIdle: 'border-line bg-transparent hover:border-ink/40',
  optionActive: 'border-ink bg-paper',
  legend: 'font-mono text-[10px] uppercase tracking-[0.18em] text-muted',
};

const Atelier = () => {
  const [sizeId, setSizeId] = useState(SIZES[1].id);
  const [flavourId, setFlavourId] = useState(FLAVOURS[0].id);
  const [finishId, setFinishId] = useState(FINISHES[0].id);
  const [inscription, setInscription] = useState('Happy birthday');
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef(null);

  const size = SIZES.find((item) => item.id === sizeId) ?? SIZES[0];
  const flavour = FLAVOURS.find((item) => item.id === flavourId) ?? FLAVOURS[0];
  const finish = FINISHES.find((item) => item.id === finishId) ?? FINISHES[0];
  const flavourIndex = FLAVOURS.findIndex((item) => item.id === flavour.id);
  const price = getPrice(size.id, flavour.id);

  const summary = useMemo(
    () =>
      [
        'Cake commission request',
        `Size: ${size.label} (serves ${size.serves})`,
        `Flavour: ${flavour.label}`,
        `Finish: ${finish.label}`,
        `Inscription: ${inscription.trim() || 'None'}`,
        `Price: ${formatPrice(price)}`,
      ].join('\n'),
    [finish.label, flavour.label, inscription, price, size.label, size.serves]
  );

  const mailto = `mailto:hookedoncakes@gmail.com?subject=${encodeURIComponent(
    'Cake commission request'
  )}&body=${encodeURIComponent(summary)}`;

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof dialog.close === 'function') dialog.close();
    else dialog.removeAttribute('open');
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="atelier"
      className="scroll-mt-24 border-y border-line bg-paper-deep/60 py-20 lg:py-28"
      aria-labelledby="atelier-title"
    >
      <div className="container-editorial">
        <div className="max-w-3xl">
          <p className="eyebrow">The Atelier / Commission No. 02</p>
          <h2
            id="atelier-title"
            className="mt-5 font-serif text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[-0.035em] text-ink"
          >
            A cake, commissioned
            <span className="block italic text-honey">like a portrait.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Set the scale, crumb, and finish. The studio composes the cake around your occasion and
            confirms every detail — allergens, inscription, and delivery — before it is baked.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-last lg:order-first lg:col-span-5">
            <div className="space-y-8">
              <fieldset>
                <legend className={STYLES.legend}>01 / Format</legend>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {SIZES.map((option) => (
                    <label
                      key={option.id}
                      className={`${STYLES.option} flex-col ${sizeId === option.id ? STYLES.optionActive : STYLES.optionIdle}`}
                    >
                      <input
                        type="radio"
                        name="atelier-size"
                        value={option.id}
                        checked={sizeId === option.id}
                        onChange={() => setSizeId(option.id)}
                        className="sr-only"
                      />
                      <span className="font-serif text-2xl text-ink">{option.label}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                        Serves {option.serves}
                      </span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">
                        {option.tiers === 2 ? 'Two tiers' : 'Single tier'}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className={STYLES.legend}>02 / Crumb</legend>
                <div className="mt-3 space-y-2">
                  {FLAVOURS.map((option) => (
                    <label
                      key={option.id}
                      className={`${STYLES.option} flex-row items-center gap-4 p-3 ${
                        flavourId === option.id ? STYLES.optionActive : STYLES.optionIdle
                      }`}
                    >
                      <input
                        type="radio"
                        name="atelier-flavour"
                        value={option.id}
                        checked={flavourId === option.id}
                        onChange={() => setFlavourId(option.id)}
                        className="sr-only"
                      />
                      <img
                        src={optimizeImage(option.image, 160)}
                        alt=""
                        width="48"
                        height="56"
                        loading="lazy"
                        className="h-14 w-12 shrink-0 border border-line object-cover"
                      />
                      <span className="flex flex-1 flex-col gap-0.5">
                        <span className="font-medium text-ink">{option.label}</span>
                        <span className="text-xs text-muted">{option.note}</span>
                      </span>
                      <span className="font-mono text-xs text-muted">{formatPrice(option.price[size.id])}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className={STYLES.legend}>03 / Finish</legend>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {FINISHES.map((option) => (
                    <label
                      key={option.id}
                      className={`${STYLES.option} flex-col p-3 ${
                        finishId === option.id ? STYLES.optionActive : STYLES.optionIdle
                      }`}
                    >
                      <input
                        type="radio"
                        name="atelier-finish"
                        value={option.id}
                        checked={finishId === option.id}
                        onChange={() => setFinishId(option.id)}
                        className="sr-only"
                      />
                      <span
                        className="h-7 w-full border border-ink/10"
                        style={{
                          backgroundImage: `linear-gradient(135deg, ${option.top}, ${option.color})`,
                        }}
                        aria-hidden="true"
                      />
                      <span className="mt-2 text-sm text-ink">{option.label}</span>
                      <span className="text-[11px] leading-snug text-muted">{option.note}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="atelier-inscription" className={STYLES.legend}>
                  04 / Inscription
                </label>
                <input
                  id="atelier-inscription"
                  type="text"
                  maxLength={28}
                  value={inscription}
                  onChange={(event) => setInscription(event.target.value)}
                  placeholder="Optional message"
                  className="mt-3 w-full border border-line bg-paper px-4 py-3 text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none"
                />
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                  {inscription.length}/28 characters
                </p>
              </div>
            </div>

            <div className="mt-10 border-t border-line pt-6">
              <div className="flex flex-wrap items-end justify-between gap-4" aria-live="polite">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    {size.label} · {flavour.label} · {finish.label}
                  </p>
                  <p className="mt-2 font-serif text-4xl tracking-tight text-ink">{formatPrice(price)}</p>
                </div>
                <button type="button" onClick={openDialog} className="btn btn-primary">
                  Review the commission
                </button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                This is a commission request, not a checkout. The studio replies with availability,
                allergens, and the final quote.
              </p>
            </div>
          </div>

          <div className="order-first lg:order-last lg:col-span-7">
            <figure className="m-0">
              <div className="relative overflow-hidden border border-line bg-cocoa">
                <p className="sr-only" aria-live="polite">
                  Reference photograph: {flavour.label} cake. Selected format {size.label}, {finish.label}
                  {inscription.trim() ? `, inscribed ${inscription.trim()}` : ''}.
                </p>

                <div className="relative aspect-[4/5] w-full sm:aspect-[5/6]">
                  {FLAVOURS.map((option, index) => {
                    const active = option.id === flavour.id;
                    return (
                      <img
                        key={option.id}
                        src={optimizeImage(option.image, 1200)}
                        alt={active ? option.alt : ''}
                        width="1200"
                        height="1500"
                        loading={index === 0 ? 'eager' : 'lazy'}
                        aria-hidden={active ? undefined : 'true'}
                        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out ${
                          active ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
                        }`}
                      />
                    );
                  })}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080405] via-[#080405]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 sm:p-6">
                    <span className="border border-white/15 bg-black/30 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/75 backdrop-blur">
                      Reference study
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
                      0{flavourIndex + 1} / 0{FLAVOURS.length}
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-honey">
                      Selected crumb
                    </p>
                    <h3 className="mt-2 font-serif text-4xl leading-none text-ink sm:text-5xl">
                      {flavour.label}
                    </h3>
                    <p className="mt-2 text-sm text-ink/70">{flavour.note}</p>
                  </div>
                </div>
              </div>

              <figcaption>
                <dl className="mt-4 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
                  <div className="bg-paper-deep px-4 py-3">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">Format</dt>
                    <dd className="mt-1 text-sm text-ink">
                      {size.label} · {size.tiers === 2 ? 'two tiers' : 'single tier'}
                    </dd>
                  </div>
                  <div className="bg-paper-deep px-4 py-3">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">Finish</dt>
                    <dd className="mt-1 flex items-center gap-2 text-sm text-ink">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full border border-ink/15"
                        style={{ backgroundColor: finish.color }}
                        aria-hidden="true"
                      />
                      {finish.label}
                    </dd>
                  </div>
                  <div className="bg-paper-deep px-4 py-3">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">Inscription</dt>
                    <dd className="mt-1 truncate text-sm text-ink">{inscription.trim() || 'None'}</dd>
                  </div>
                  <div className="bg-paper-deep px-4 py-3">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">Serves</dt>
                    <dd className="mt-1 text-sm text-ink">{size.serves}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  Photography is a reference for the crumb. The studio matches the finish, palette, and
                  detailing to your brief and confirms the final design before baking.
                </p>

                <div className="mt-6 border border-line">
                  <div className="flex items-center justify-between border-b border-line px-4 py-3">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      How a commission runs
                    </h3>
                    <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">
                      Three steps
                    </span>
                  </div>
                  <ol>
                    <li className="flex gap-4 border-b border-line px-4 py-3">
                      <span className="font-mono text-[10px] leading-5 text-honey">01</span>
                      <div>
                        <p className="text-sm text-ink">Send the brief</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">
                          Format, crumb, finish, and inscription.
                        </p>
                      </div>
                    </li>
                    <li className="flex gap-4 border-b border-line px-4 py-3">
                      <span className="font-mono text-[10px] leading-5 text-honey">02</span>
                      <div>
                        <p className="text-sm text-ink">The studio replies</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">
                          Availability, allergens, and the final quote.
                        </p>
                      </div>
                    </li>
                    <li className="flex gap-4 px-4 py-3">
                      <span className="font-mono text-[10px] leading-5 text-honey">03</span>
                      <div>
                        <p className="text-sm text-ink">The bake</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">
                          Design confirmed, then baked for the date.
                        </p>
                      </div>
                    </li>
                  </ol>
                </div>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="m-auto w-[92vw] max-w-xl border border-line bg-paper p-6 text-ink backdrop:bg-ink/60 sm:p-8"
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDialog();
        }}
        aria-labelledby="atelier-dialog-title"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Commission brief</p>
            <h3 id="atelier-dialog-title" className="mt-2 font-serif text-3xl leading-tight">
              Review the details
            </h3>
          </div>
          <button
            type="button"
            onClick={closeDialog}
            className="flex h-10 w-10 items-center justify-center border border-line text-xl leading-none text-ink"
            aria-label="Close summary"
          >
            ×
          </button>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 text-sm">
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Format</dt>
          <dd>
            {size.label} · serves {size.serves}
          </dd>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Crumb</dt>
          <dd>{flavour.label}</dd>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Finish</dt>
          <dd>{finish.label}</dd>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Inscription</dt>
          <dd>{inscription.trim() || 'None'}</dd>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Estimate</dt>
          <dd className="font-medium">{formatPrice(price)}</dd>
        </dl>

        <p className="mt-4 text-sm leading-relaxed text-muted">
          Email the studio with this brief. The team will confirm availability, allergens, and the
          delivery window before any payment is taken.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mailto} className="btn btn-primary">
            Email the studio
          </a>
          <button type="button" onClick={copySummary} className="btn btn-outline">
            {copied ? 'Brief copied' : 'Copy brief'}
          </button>
        </div>
      </dialog>
    </section>
  );
};

export default Atelier;
