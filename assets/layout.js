// Shared site navigation and footer.
// In each page, put <script src="assets/layout.js"></script> in the <head>, then
// <script>renderNav()</script> where the nav goes and <script>renderFooter()</script> where the footer goes.
// The version string below is the site version shown in every page's footer.
const SITE_VERSION = 'v1.3.3-dev';

const SITE_NAV = `
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
            <div class="container d-flex justify-content-center align-items-center">
                <a class="navbar-brand d-flex align-items-center me-4" href="/">
                    <img src="assets/logo.png" width="200" height="196" alt="Ragnarok Robotics Logo" onerror="this.style.display='none'">
                    <span class="viking-font ms-2">Team 3748</span>
                </a>

                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse flex-grow-0" id="navbarNav">
                    <ul class="navbar-nav ms-auto align-items-center">
                        <li class="nav-item"><a class="nav-link" href="/">Home</a></li>

                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" id="aboutDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                About
                            </a>
                            <ul class="dropdown-menu dropdown-menu-dark" aria-labelledby="aboutDropdown">
                                <li><a class="dropdown-item" href="/about">Our Legacy</a></li>
                                <li><a class="dropdown-item" href="/team-members">Meet the Team</a></li>
                                <li><a class="dropdown-item" href="/first-inspires">FIRST Inspires</a></li>
                            </ul>
                        </li>

                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" id="seasonsDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">Seasons</a>
                            <ul class="dropdown-menu dropdown-menu-dark" aria-labelledby="seasonsDropdown">
                                <li><h6 class="dropdown-header">2027 Coming Soon</h6></li>
                                <li><a class="dropdown-item" href="/2027-game">Season Overview</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><h6 class="dropdown-header">2026 RebuilT</h6></li>
                                <li><a class="dropdown-item" href="/2026-game">Season Overview</a></li>
                                <li><a class="dropdown-item" href="/2026-district-rankings">District Rankings</a></li>
                                <li><a class="dropdown-item" href="/2026-pasadena-results">Pasadena Results</a></li>
                                <li><a class="dropdown-item" href="/2026-severn-results">Severn Run Results</a></li>
                                <li><a class="dropdown-item" href="/2026-dcmp-results">District Championship</a></li>
                                <li><a class="dropdown-item" href="/2026-battle-of-baltimore-results">Battle o' Baltimore Results</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><h6 class="dropdown-header">2025 Reefscape</h6></li>
                                <li><a class="dropdown-item" href="/2025-game">Season Overview</a></li>
                                <li><a class="dropdown-item" href="/2025-severn-results">Severn Results</a></li>
                                <li><a class="dropdown-item" href="/2025-alexandria-results">Alexandria Results</a></li>
                                <li><a class="dropdown-item" href="/2025-dcmp-results">District Championship</a></li>
                                <li><a class="dropdown-item" href="/2025-worlds-results">FIRST Championship</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><h6 class="dropdown-header">2024 Crescendo</h6></li>
                                <li><a class="dropdown-item" href="/2024-game">Season Overview</a></li>
                                <li><a class="dropdown-item" href="/2024-severn-results">Severn Results</a></li>
                                <li><a class="dropdown-item" href="/2024-owings-mills-results">Owings Mills Results</a></li>
                            </ul>
                        </li>

                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" id="sponsorDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Sponsorship
                            </a>
                            <ul class="dropdown-menu dropdown-menu-dark" aria-labelledby="sponsorDropdown">
                                <li><a class="dropdown-item" href="/sponsors">Sponsors</a></li>
                                <li><a class="dropdown-item" href="/Sponsorship-opportunities">Sponsorship Opportunities</a></li>
                            </ul>
                        </li>

                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="#" id="galleriesDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">Galleries</a>
                            <ul class="dropdown-menu dropdown-menu-dark" aria-labelledby="galleriesDropdown">
                                <li><h6 class="dropdown-header">2026 RebuilT</h6></li>
                                <li><a class="dropdown-item" href="/gallery-2026-season">Season Gallery</a></li>
                                <li><a class="dropdown-item" href="/gallery-2026-homecoming-parade">Homecoming Parade</a></li>
                                <li><a class="dropdown-item" href="/gallery-stjohnslane-stem-night">St. John's Lane STEM Night</a></li>
                                <li><a class="dropdown-item" href="/gallery-2026-pasadena-competition">Pasadena Competition</a></li>
                                <li><a class="dropdown-item" href="/gallery-2026-severn-competition">Severn Run Competition</a></li>
                                <li><a class="dropdown-item" href="/gallery-2026-dcmp">District Championship</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><h6 class="dropdown-header">2025 Reefscape</h6></li>
                                <li><a class="dropdown-item" href="/gallery-2025-season">Season Gallery</a></li>
                                <li><a class="dropdown-item" href="/gallery-2025-battle-of-baltimore">Battle of Baltimore</a></li>
                            </ul>
                        </li>
                        <li class="nav-item"><a class="nav-link no-wrap" href="/contact-us">Contact Us</a></li>

                        <li class="nav-item ms-lg-3">
                            <a href="https://osp.osmsinc.com/HowardMD/BVModules/ProductTemplates/Bvc2013/Product.aspx?productid=DA010-VAR125" target="_blank" rel="noopener" class="btn btn-norse w-100">DONATE</a>
                        </li>

                        <li class="nav-item ms-lg-2 mt-2 mt-lg-0">
                            <a href="https://osp.osmsinc.com/HowardMD/BVModules/ProductTemplates/Bvc2013/Product.aspx?productid=DA010-734" target="_blank" rel="noopener" class="btn btn-norse w-100">DUES</a>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>`;

const SITE_FOOTER = `
        <footer id="contact">
            <div class="container">
                <div class="row align-items-center mb-2">
                    <div class="col-md-6 mb-4 mb-md-0">
                        <div class="d-flex align-items-center">
                            <div class="me-3">
                                <img src="assets/school-logo.png" width="320" height="228" loading="lazy" decoding="async" alt="Mt. Hebron High School Logo" class="footer-logo" onerror="this.style.display='none'">
                            </div>
                            <div>
                                <h5 class="text-uppercase fw-bold mb-1">Mt. Hebron High School</h5>
                                <p class="text-white-50 mb-0">
                                    9440 Old Frederick Rd,<br>
                                    Ellicott City, MD 21042
                                </p>
                            </div>
                        </div>
                    </div>

                    <div class="col-md-6 text-md-end">
                        <h5 class="text-uppercase fw-bold">Contact Us</h5>
                        <p class="mb-3">
                            <a href="mailto:mthragnarok@gmail.com" class="text-white fs-5">mthragnarok@gmail.com</a>
                        </p>
                        <div class="social-icons">
                            <a href="https://www.facebook.com/Team3748Ragnarok" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
                            <a href="https://www.instagram.com/frc3748/" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
                            <a href="https://www.youtube.com/c/frcroboticsteam3748" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                        </div>
                    </div>
                </div>

                <div class="border-top border-secondary pt-2 text-center">
                    <small class="text-white">Copyright © 2026 Team 3748 Ragnarok Robotics</small><br />
                    <small class="text-white">Assisted by Google Gemini and Anthropic Claude</small><br />
                    <small class="text-white">${SITE_VERSION}</small>
                </div>
            </div>
        </footer>`;

function htmlToFragment(html) {
    const template = document.createElement('template');
    template.innerHTML = html.trim();
    return template.content;
}

// Reduces a URL path to a page slug so "/about", "/about/" and "/about.html" all match.
function pageSlug(path) {
    const name = decodeURIComponent(path.split(/[?#]/)[0].split('/').filter(Boolean).pop() || 'index');
    return name.replace(/\.html$/i, '').toLowerCase();
}

function currentPageName() {
    return pageSlug(window.location.pathname);
}

function renderNav() {
    const nav = htmlToFragment(SITE_NAV);
    const page = currentPageName();
    nav.querySelectorAll('a.nav-link, a.dropdown-item').forEach(link => {
        const href = link.getAttribute('href') || '';
        if (!href.startsWith('/') || pageSlug(href) !== page) return;
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
        const toggle = link.closest('.dropdown')?.querySelector('.dropdown-toggle');
        if (toggle) toggle.classList.add('active');
    });
    // Replace the calling <script> tag with the nav
    document.currentScript.replaceWith(nav);
}

function renderFooter() {
    document.currentScript.replaceWith(htmlToFragment(SITE_FOOTER));
}
