import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { FLAVOURS, FINISHES, SIZES, formatPrice, getPrice } from './atelierData';

const CakePreview = lazy(() => import('./CakePreview'));

const STYLES = {
  option:
    'relative flex cursor-pointer flex-col gap-1 border p-4 transition-colors duration-200 focus-within:ring-2 focus-within:ring-berry focus-within:ring-offset-2',
  optionIdle: 'border-line bg-transparent hover:border-ink/40',
  optionActive: 'border-ink bg-paper',
  swatch: 'h-3.5 w-3.5 rounded-full border border-ink/10',
};

const Atelier = () => {
  const [sizeId, setSizeId] = useState(SIZES[1].id);
  const [flavourId, setFlavourId] = useState(FLAVOURS[0].id);
  const [finishId, setFinishId] = useState(FINISHES[0].id);
  const [inscription, setInscription] = useState('Happy birthday');
  const [copied, setCopied] = useState(false);
  const [previewReady, setPreviewReady] = useState(false);
  const dialogRef = useRef(null);
  const previewRef = useRef(null);

  useEffect(() => {
    const node = previewRef.current;
    if (!node || previewReady) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setPreviewReady(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPreviewReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [previewReady]);

  const size = SIZES.find((item) => item.id === sizeId) ?? SIZES[0];
  const flavour = FLAVOURS.find((item) => item.id === flavourId) ?? FLAVOURS[0];
  const finish = FINISHES.find((item) => item.id === finishId) ?? FINISHES[0];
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
          <p className="eyebrow">The Atelier / Commission No. 01</p>
          <h2 id="atelier-title" className="mt-5 font-serif text-[clamp(2.8rem,5vw,5rem)] leading-[0.95] tracking-[-0.035em] text-ink">
            Build your cake,
            <span className="block italic text-honey">layer by layer.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Choose the size, flavour, and finish. The preview and price update as you go. The studio confirms
            the final design, allergens, and delivery window.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-last lg:order-first lg:col-span-6">
            <div className="space-y-8">
              <fieldset>
                <legend className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">01 / Size</legend>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  {SIZES.map((option) => (
                    <label
                      key={option.id}
                      className={`${STYLES.option} ${sizeId === option.id ? STYLES.optionActive : STYLES.optionIdle}`}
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
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">02 / Flavour</legend>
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
                      <span className={STYLES.swatch} style={{ backgroundColor: option.sponge }} />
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
                <legend className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">03 / Finish</legend>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {FINISHES.map((option) => (
                    <label
                      key={option.id}
                      className={`${STYLES.option} flex-row items-center gap-3 p-3 ${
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
                      <span className={STYLES.swatch} style={{ backgroundColor: option.color }} />
                      <span className="text-sm text-ink">{option.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="atelier-inscription" className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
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
                  Request this cake
                </button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Final design and price are confirmed by the studio. This demo does not take payment.
              </p>
            </div>
          </div>

          <div className="order-first lg:order-last lg:col-span-6">
            <div ref={previewRef} className="border border-line bg-paper p-4 sm:p-8">
              <p className="sr-only" aria-live="polite">
                Preview: {size.label} {flavour.label} cake with {finish.label}
                {inscription.trim() ? `, inscribed ${inscription.trim()}` : ''}.
              </p>
              {previewReady ? (
                <Suspense
                  fallback={
                    <div className="cake-stage flex h-[440px] w-full items-center justify-center border border-line bg-[radial-gradient(circle_at_50%_38%,#fbf4e7,#eee2cf)] sm:h-[500px]">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">
                        Preparing the 3D cake…
                      </span>
                    </div>
                  }
                >
                  <CakePreview
                    tiers={size.tiers}
                    flavour={flavour}
                    finish={finish}
                    inscription={inscription.trim()}
                  />
                </Suspense>
              ) : (
                <div className="cake-stage flex h-[440px] w-full items-center justify-center border border-line bg-[radial-gradient(circle_at_50%_38%,#fbf4e7,#eee2cf)] sm:h-[500px]">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/45">
                    Preparing the 3D cake…
                  </span>
                </div>
              )}
              <p className="mt-6 border-t border-line pt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                Interactive preview · Drag to rotate · {size.tiers === 2 ? 'Two tiers' : 'Single tier'}
              </p>
            </div>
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
            <p className="eyebrow">Commission summary</p>
            <h3 id="atelier-dialog-title" className="mt-2 font-serif text-3xl leading-tight">
              Your cake request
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
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Size</dt>
          <dd>{size.label} · serves {size.serves}</dd>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Flavour</dt>
          <dd>{flavour.label}</dd>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Finish</dt>
          <dd>{finish.label}</dd>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Inscription</dt>
          <dd>{inscription.trim() || 'None'}</dd>
          <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Price</dt>
          <dd className="font-medium">{formatPrice(price)}</dd>
        </dl>

        <p className="mt-4 text-sm leading-relaxed text-muted">
          Email the studio with these details. They will confirm the design, allergens, and delivery window
          before taking payment.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a href={mailto} className="btn btn-primary">
            Email the studio
          </a>
          <button type="button" onClick={copySummary} className="btn btn-outline">
            {copied ? 'Copied' : 'Copy details'}
          </button>
        </div>
      </dialog>
    </section>
  );
};

export default Atelier;
