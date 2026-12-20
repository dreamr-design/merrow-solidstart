import { MetaProvider } from '@solidjs/meta';
import { Router, useLocation } from '@solidjs/router';
import { FileRoutes } from '@solidjs/start/router';
import { Suspense } from 'solid-js';
import site from '~/site.config';

const year = new Date().getFullYear();

const trim = (path) => path.replace(/\/+$/, '') || '/';

/**
 * The shared shell around every page: the header, the page, the footer
 * @param {object} props - The page as children
 */
function Layout(props) {
  const location = useLocation();
  const current = (path) => ((path === '/blog/' ? /^\/blog(\/page\/\d+)?\/?$/.test(trim(location.pathname)) : trim(path) === trim(location.pathname)) ? { 'aria-current': 'page' } : {});
  return (
<>
<a class="skip" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="container header-inner">
      <a class="logo" href="/" aria-label="Merrow and Lisle, home">
        <svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor"><rect x="1.5" y="1.5" width="37" height="37" stroke-width="3" /><path d="M20 3v34M3 14h34M11.5 3v11M28.5 3v11" stroke-width="1.5" /></svg>{' '}
        <span class="logo-word">Merrow &amp; Lisle<small>Private Real Estate</small></span>
      </a>{' '}
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu <span class="menu-bars" aria-hidden="true"></span></button>
      <nav class="site-nav" id="site-nav" aria-label="Main">
        <ul>
          <li><a href="/" {...current("/")}>Home</a></li>
          <li><a href="/#listings">Listings</a></li>
          <li><a href="/pricing/" {...current("/pricing/")}>Fees</a></li>
          <li><a href="/about/" {...current("/about/")}>About</a></li>
          <li><a href="/blog/" {...current("/blog/")}>Journal</a></li>
          <li><a href="/contact/" {...current("/contact/")}>Contact</a></li>
          <li class="nav-cta-mobile"><a class="btn btn-primary" href="/contact/">Private valuation</a></li>
        </ul>
      </nav>
      <a class="btn btn-primary header-cta" href="/contact/">Private valuation</a>
    </div>
  </header>
{props.children}
<footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="logo" href="/" aria-label="Merrow and Lisle, home">
            <svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor"><rect x="1.5" y="1.5" width="37" height="37" stroke-width="3" /><path d="M20 3v34M3 14h34M11.5 3v11M28.5 3v11" stroke-width="1.5" /></svg>{' '}
            <span class="logo-word">Merrow &amp; Lisle<small>Private Real Estate</small></span>
          </a>
          <p class="footer-blurb">A private brokerage for remarkable houses in Greenwich, Darien and Westport since 1998. Fewer listings, plainer fees.</p>
        </div>
        <div class="footer-col">
          <h2>Site</h2>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/#listings">Listings</a></li>
            <li><a href="/pricing/">Fees</a></li>
            <li><a href="/about/">About</a></li>
            <li><a href="/blog/">Journal</a></li>
            <li><a href="/contact/">Contact</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h2>Services</h2>
          <ul>
            <li><a href="/#services">Seller representation</a></li>
            <li><a href="/#services">Private treaty</a></li>
            <li><a href="/#services">Buyer search</a></li>
            <li><a href="/contact/">Private valuation</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h2>Contact</h2>
          <ul>
            <li><a href="mailto:support@dreamr.design">support@dreamr.design</a></li>
            <li><a href="tel:+12035550148">(203) 555 0148</a></li>
            <li>214 Greenwich Avenue</li>
            <li>9 Church Lane, Westport</li>
          </ul>
        </div>
      </div>
      <div class="footer-base">
        <p>&copy; {year} Merrow &amp; Lisle Private Real Estate LLC. A fictional brokerage.</p>
        <p>Licensed real estate broker in Connecticut and New York. Equal Housing Opportunity.</p>
      </div>
      <p class="theme-credit">Free theme by <a href="https://dreamr-design.github.io/dreamr-web" rel="noopener">Dreamr</a>. Built with <a href="https://chatsy.ai" rel="noopener">Chatsy AI chat</a> and <a href="https://slapform.com" rel="noopener">Slapform forms</a>.</p>
    </div>
  </footer>
{site.chatsy_agent_id && (<>
<script src="https://cdn.jsdelivr.net/npm/chatsy@latest/dist/chatsy.min.js" data-agent-id={site.chatsy_agent_id} data-button-background-color="#2a1822" data-button-text-color="#FFFFFF"></script>
</>)}{' '}
{site.slapform_form_id && (<>
<script src="https://cdn.jsdelivr.net/npm/slapform@latest/dist/slapform.min.js" defer></script>
</>)}

</>
  );
}

export default function App() {
  return (
    <MetaProvider>
      <Router root={(props) => <Layout><Suspense>{props.children}</Suspense></Layout>}>
        <FileRoutes />
      </Router>
    </MetaProvider>
  );
}
