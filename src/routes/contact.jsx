import { Meta, Title } from '@solidjs/meta';
import site from '~/site.config';

export default function Page() {
  return (
    <>
      <Title>{"Contact | Merrow & Lisle Private Real Estate"}</Title>
      <Meta name="description" content={"Write to Merrow & Lisle about selling, buying or a private valuation in Greenwich, Darien or Westport. A named principal replies within one working day, in confidence."} />
<main id="main">
    <section class="page-hero">
      <div class="container page-hero-grid">
        <div>
          <p class="kicker">Contact</p>
          <h1>Write to a principal, <span class="accent">in confidence.</span></h1>
        </div>
        <p class="lead">Selling next spring, buying a house that is not for sale, or settling an estate: tell us a little, and the principal for your town replies within one working day.</p>
      </div>
    </section>

    <section class="section" aria-labelledby="enquiry-title">
      <div class="container contact-grid">
        <form class="dossier enquiry" aria-labelledby="enquiry-title" data-slapform-success="Received, and read by a principal before anyone else. We will reply within one working day, in confidence." action={site.slapform_form_id ? `https://api.slapform.com/${site.slapform_form_id}` : undefined} method="POST" data-slapform="">
<input class="slap-honey" type="text" name="slap_honey" tabindex="-1" autocomplete="off" aria-hidden="true" />
          <div class="enquiry-head">
            <span class="plate">No. 00</span>{' '}
            <span class="status">In confidence</span>
          </div>
          <div class="dossier-body">
            <p class="dossier-place">A private enquiry</p>
            <h2 id="enquiry-title">Tell us about the house</h2>
            <p class="dossier-note">Nothing you write here is shared, listed or photographed until you say so.</p>
            <label for="enquiry-name">Your name</label>{' '}
            <input id="enquiry-name" name="name" type="text" autocomplete="name" required />{' '}
            <label for="enquiry-email">Your email</label>{' '}
            <input id="enquiry-email" name="email" type="email" autocomplete="email" required placeholder="you@example.com" />{' '}
            <label for="enquiry-message">Your message</label>{' '}
            <textarea id="enquiry-message" name="message" rows="6" required placeholder="We are thinking of selling our house in Belle Haven next year and would like a quiet valuation first."></textarea>{' '}
            <button class="btn btn-primary" type="submit">Send in confidence</button>
            <p class="form-status" role="status"></p>
          </div>
        </form>

        <div class="contact-side">
          <p class="kicker">Two offices</p>
          <h2>Or come and see us</h2>
          <p class="muted">Both offices keep the same hours. Coffee is on Greenwich Avenue; the harbor view is on Church Lane.</p>
          <div class="offices">
            <div class="office"><h3>Greenwich</h3><p>214 Greenwich Avenue<br />Greenwich, CT 06830<br /><a href="tel:+12035550148">(203) 555 0148</a></p></div>
            <div class="office"><h3>Westport</h3><p>9 Church Lane<br />Westport, CT 06880<br /><a href="tel:+12035550172">(203) 555 0172</a></p></div>
          </div>
          <dl class="hours">
            <div><dt>Weekdays</dt><dd>8:30 am to 6 pm</dd></div>
            <div><dt>Saturday</dt><dd>10 am to 4 pm, viewings by appointment</dd></div>
            <div><dt>Sunday</dt><dd>Closed, except for open houses</dd></div>
            <div><dt>Email</dt><dd><a href="mailto:support@dreamrdesign.com">support@dreamrdesign.com</a></dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section class="section on-dark" aria-labelledby="next-title">
      <div class="container treaty-grid">
        <div>
          <p class="kicker">After you write</p>
          <h2 id="next-title">What happens next, <span class="accent">and when.</span></h2>
          <ol class="steps">
            <li><div><h3>A reply within a day</h3><p>The principal for your town writes back personally, never an assistant and never a newsletter.</p></div></li>
            <li><div><h3>A conversation, not a pitch</h3><p>Coffee, a call or a walk around the garden. We ask about the house and the timeline, and you ask about our fees.</p></div></li>
            <li><div><h3>A written opinion of value</h3><p>If you want one, it arrives within ten working days, with a recommendation on which mandate fits.</p></div></li>
          </ol>
        </div>
        <div>
          <figure class="window window-tall">
            <img src="/assets/img/steel-interior.jpg" width="1600" height="1067" loading="lazy" alt="Interior with floor-to-ceiling steel-framed windows, a floating timber stair and a view out to a pool terrace" />
          </figure>
          <p class="window-caption"><span><strong>Sold 2026</strong> A stair hall in Darien</span><span>Signature listing, 41 days</span></p>
        </div>
      </div>
    </section>
  </main>
    </>
  );
}
