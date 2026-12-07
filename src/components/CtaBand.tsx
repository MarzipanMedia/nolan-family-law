/**
 * The consultation CTA band that ends every page (DESIGN.md §7), for pages that do not carry
 * their own designed version: articles, profiles and carry-over pages. The one --deep section
 * on the page. Markup and copy follow the Melbourne hub's band, with the office from the config.
 */
import { offices, officeList, type OfficeKey } from '@/config/offices';
import { PhoneLink } from './PhoneLink';
import { EnquiryForm } from './EnquiryForm';

const label = { display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '14px', fontWeight: 600, color: '#1A2E40', minWidth: 0 } as const;
const field = { fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: 400, color: '#1A2E40', background: '#FEFDFB', border: '1px solid #E8E4DC', borderRadius: '2px', padding: '14px 16px', minWidth: 0 } as const;
const radio = { display: 'inline-flex', alignItems: 'center', gap: '10px', minHeight: '44px', fontSize: '15px', color: '#2C3E50', cursor: 'pointer' } as const;
const dot = { width: '18px', height: '18px', accentColor: '#1A2E40', margin: 0 } as const;
const legend = { padding: 0, marginBottom: '10px', fontSize: '14px', fontWeight: 600, color: '#1A2E40' } as const;
const fieldset = { border: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '10px' } as const;

const PROMISES = [
  'Run a conflict check before anything else',
  'Listen first, then explain where you stand under the law',
  'Set out your options, from mediation to court, and what each involves',
  'Tell you how our fees work, and put an estimate in writing',
];

const TOPICS: Array<[string, string]> = [
  ['children', 'Arrangements for my children'],
  ['property', 'Property and finances'],
  ['divorce', 'Separation or divorce'],
  ['mediation', 'Mediation'],
  ['bfa', 'A prenup or financial agreement'],
  ['fees', 'Fees and how this works'],
  ['other', 'Something else'],
];

const STAGES: Array<[string, string, boolean?]> = [
  ['recent', 'Recently separated'],
  ['thinking', 'Thinking about separating'],
  ['unsure', 'Not sure yet', true],
];

interface Props {
  office: OfficeKey;
  /** The paragraph under the heading. The default suits pages with no state. */
  lede?: string;
  /** The address line under the phone number. Defaults to the office's display address. */
  address?: string;
  /** Ask "Where are you up to?" (the city hubs do). */
  askStage?: boolean;
  /** The heading. Defaults to "Talk to our <city> team." */
  heading?: string;
  /** The topic chosen when the page loads, e.g. "bfa" on the prenup pages. */
  topic?: string;
  /** The submit button's label. */
  submitLabel?: string;
  /** The "When you get in touch, we will" list. Defaults to the hubs' four promises. */
  promises?: string[];
  /** The topic options as [value, label]. Defaults to the site-wide list. */
  topics?: Array<[string, string]>;
  /** The "Where are you up to?" options as [value, label, checked]. Defaults to the separation ones. */
  stages?: Array<[string, string, boolean?]>;
  /**
   * Pages with no city (Fees, Disclaimer): show both offices' numbers and addresses, and ask
   * which office the enquiry is for. `office` is then only the office chosen when the page loads.
   */
  bothOffices?: boolean;
}

const DEFAULT_LEDE = 'You do not need to have everything worked out before you call. Tell us a little about your situation and we will explain your options, and what each would involve.';

export function CtaBand({ office, lede = DEFAULT_LEDE, address, askStage = false, heading, topic, submitLabel = 'Send confidentially', promises = PROMISES, topics = TOPICS, stages = STAGES, bothOffices = false }: Props) {
  const o = offices[office];
  const team = bothOffices ? 'our team' : `our ${o.city} team`;
  return (
    <section id="book" data-screen-label="Consultation CTA" data-section="true" data-deep="true" style={{ background: '#1C2F40' }}>
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '120px 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: '56px 80px', alignItems: 'start' }}>
        <div data-reveal="true" style={{ minWidth: 0 }}>
          <div style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#A9C9DB', marginBottom: '18px' }}>Talk to us</div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 400, fontSize: 'clamp(32px, 4.6vw, 48px)', lineHeight: 1.14, color: '#FFFFFF', margin: '0 0 22px', maxWidth: '19ch', textWrap: 'pretty' }}>{heading ?? `Talk to ${team}.`}</h2>
          <p style={{ fontSize: '18px', lineHeight: 1.7, color: '#E3E9EE', maxWidth: '50ch', margin: '0 0 36px', textWrap: 'pretty' }}>{lede}</p>
          <div style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C3D0DC', marginBottom: '14px' }}>When you get in touch, we will</div>
          <ul style={{ listStyle: 'none', margin: '0 0 40px', padding: 0, display: 'flex', flexDirection: 'column', borderTop: '1px solid rgba(195,208,220,0.22)' }}>
            {promises.map((p) => (
              <li key={p} style={{ display: 'flex', gap: '14px', padding: '14px 0', borderBottom: '1px solid rgba(195,208,220,0.22)', fontSize: '16px', lineHeight: 1.55, color: '#E3E9EE' }}><span aria-hidden="true" style={{ color: '#A9C9DB' }}>✓</span>{p}</li>
            ))}
          </ul>
          {bothOffices ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '28px' }}>
              {officeList.map((x) => (
                <div key={x.key} style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#C3D0DC', marginBottom: '8px' }}>{x.city}</div>
                  <PhoneLink office={x.key} location="body" position="contact" style={{ display: 'inline-block', fontFamily: 'var(--font-serif)', fontSize: '26px', color: '#FFFFFF', marginBottom: '8px' }} />
                  <div style={{ fontSize: '15px', lineHeight: 1.65, color: '#C3D0DC' }}>{x.addressDisplay}</div>
                </div>
              ))}
              <div style={{ gridColumn: '1 / -1', fontSize: '15px', lineHeight: 1.65, color: '#C3D0DC' }}>In person, by phone or by video</div>
            </div>
          ) : (
            <>
              <PhoneLink office={office} location="body" position="contact" style={{ display: 'inline-block', fontFamily: 'var(--font-serif)', fontSize: '30px', color: '#FFFFFF', marginBottom: '10px' }} />
              <div style={{ fontSize: '15px', lineHeight: 1.65, color: '#C3D0DC' }}>{address ?? o.addressDisplay}<br />In person, by phone or by video</div>
            </>
          )}
        </div>
        <div data-reveal="true" data-form-card="true" style={{ minWidth: 0, background: '#FEFDFB', borderRadius: '3px', padding: '40px' }}>
          <div data-form-success="" hidden>
            <div role="status" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontWeight: 500, fontSize: '28px', lineHeight: 1.25, color: '#1A2E40', margin: 0 }}>Thank you. We have your message.</h3>
              <p style={{ fontSize: '16px', lineHeight: 1.65, color: '#4A5A66', margin: 0 }}>A member of {team} will contact you within one business day, using the method you chose. If something is urgent, please call us.</p>
              <button type="button" data-action="resetForm" data-press="true" style={{ alignSelf: 'flex-start', minHeight: '48px', padding: '0 22px', border: '1px solid #BFC8D2', borderRadius: '2px', background: 'transparent', color: '#1A2E40', fontFamily: 'var(--font-sans)', fontSize: '15px', fontWeight: 600, cursor: 'pointer' }}>Send another enquiry</button>
            </div>
          </div>
          <div data-form-wrap="">
            <EnquiryForm office={office} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', lineHeight: 1.3, color: '#1A2E40' }}>Send us a confidential enquiry</div>
              <label style={label}>What should we call you?
                <input data-field="true" type="text" name="name" required autoComplete="name" style={field} />
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))', gap: '20px' }}>
                <label style={label}>Phone
                  <input data-field="true" type="tel" name="phone" autoComplete="tel" style={field} />
                </label>
                <label style={label}>Email
                  <input data-field="true" type="email" name="email" autoComplete="email" style={field} />
                </label>
              </div>
              {bothOffices && (
                <label style={label}>Which office would you like to talk to?
                  <select data-field="true" name="office" defaultValue={office} style={{ ...field, minHeight: '52px' }}>
                    {officeList.map((x) => <option key={x.key} value={x.key}>{x.city}</option>)}
                  </select>
                </label>
              )}
              <label style={label}>What would you like to talk about?
                <select data-field="true" name="topic" defaultValue={topic} style={{ ...field, minHeight: '52px' }}>
                  {topics.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
                </select>
              </label>
              {askStage && (
                <fieldset style={fieldset}>
                  <legend style={legend}>Where are you up to?</legend>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 24px' }}>
                    {stages.map(([value, text, checked]) => (
                      <label key={value} style={radio}><input type="radio" name="stage" value={value} defaultChecked={checked} style={dot} />{text}</label>
                    ))}
                  </div>
                </fieldset>
              )}
              <label style={label}>
                <span>Anything you would like us to know? <span style={{ fontWeight: 400, color: '#4A5A66' }}>Optional. Share only what you are comfortable with.</span></span>
                <textarea data-field="true" name="message" rows={4} style={{ ...field, lineHeight: 1.55, resize: 'vertical' }} />
              </label>
              <fieldset style={fieldset}>
                <legend style={legend}>Is it safe for us to leave a message?</legend>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 24px' }}>
                  <label style={radio}><input type="radio" name="safe" value="yes" defaultChecked style={dot} />Yes</label>
                  <label style={radio}><input type="radio" name="safe" value="no" style={dot} />No, please only speak to me</label>
                </div>
              </fieldset>
              <button type="submit" data-press="true" style={{ minHeight: '56px', padding: '18px 34px', border: 'none', borderRadius: '2px', background: '#B4552F', color: '#FFFFFF', fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: 600, letterSpacing: '0.02em', cursor: 'pointer' }}>{submitLabel}</button>
              <p style={{ fontSize: '14px', lineHeight: 1.55, color: '#4A5A66', margin: 0 }}>Your enquiry is confidential and goes only to {bothOffices ? 'the office you choose' : team}. Sending it does not commit you or the other party to anything.</p>
            </EnquiryForm>
          </div>
        </div>
      </div>
    </section>
  );
}
