function injectSharedComponents() {
  const headerHTML = `
    <header class="bg-white/90 backdrop-blur-md fixed w-full top-0 z-50 border-b border-gray-200 shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-20">
          <!-- Logo -->
          <div class="flex-shrink-0 flex items-center">
            <a href="index.html" class="flex items-center gap-2">
              <div class="w-8 h-8 bg-navy rounded-sm flex items-center justify-center">
                <span class="text-teal font-heading font-bold text-xl">FQ</span>
              </div>
              <span class="font-heading font-bold text-2xl text-navy tracking-tight">Financial Quest</span>
            </a>
          </div>
          
          <!-- Navigation -->
          <nav class="hidden md:block mx-4">
            <ul class="flex items-center space-x-6 text-sm">
              <li><a href="library.html" class="text-teal hover:text-navy font-semibold transition-colors whitespace-nowrap">Library</a></li>
              <li><a href="about.html" class="text-charcoal hover:text-teal font-medium transition-colors whitespace-nowrap">About</a></li>
              <li><a href="contact.html" class="text-charcoal hover:text-teal font-medium transition-colors whitespace-nowrap">Contact</a></li>
            </ul>
          </nav>

          <div class="flex items-center gap-2">
            <!-- Waffle (topics) menu button -->
            <button id="waffleButton" type="button" class="flex items-center gap-2 text-navy hover:text-teal font-medium px-3 py-2 rounded border border-gray-200 hover:border-teal transition-colors" aria-label="Open topics menu" aria-haspopup="true" aria-expanded="false" aria-controls="waffleMenu" onclick="toggleWaffleMenu(event)">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="5" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><circle cx="19" cy="19" r="2"/></svg>
              <span class="hidden sm:inline">Topics</span>
            </button>

          <!-- CTA -->
          <div class="hidden lg:flex">
            <a href="#leads" onclick="openLeadModal('Strategy Session')" class="bg-teal hover:bg-teal/90 text-white px-6 py-2.5 rounded shadow-lg transform transition hover:-translate-y-0.5 font-medium">
              Book a Strategy Session
            </a>
          </div>
          </div>
        </div>
      </div>
      <!-- Waffle (topics) menu panel -->
      <div id="waffleMenu" class="hidden absolute right-4 lg:right-8 top-20 mt-2 w-[min(92vw,42rem)] bg-white border border-gray-200 rounded-xl shadow-2xl p-4 sm:p-6" role="menu" aria-label="Topics">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <a href="insurance.html" role="menuitem" class="block rounded-lg border border-slate-200 hover:border-teal hover:bg-light p-4 transition-colors">
            <span class="font-heading font-bold text-navy block mb-1">Insurance</span>
            <span class="text-sm text-charcoal">Coverage basics and checking for gaps.</span>
          </a>
          <a href="investments.html" role="menuitem" class="block rounded-lg border border-slate-200 hover:border-teal hover:bg-light p-4 transition-colors">
            <span class="font-heading font-bold text-navy block mb-1">Investments</span>
            <span class="text-sm text-charcoal">Portfolios, risk, and returns explained.</span>
          </a>
          <a href="retirement.html" role="menuitem" class="block rounded-lg border border-slate-200 hover:border-teal hover:bg-light p-4 transition-colors">
            <span class="font-heading font-bold text-navy block mb-1">Retirement</span>
            <span class="text-sm text-charcoal">Timelines and turning savings into income.</span>
          </a>
          <a href="taxes.html" role="menuitem" class="block rounded-lg border border-slate-200 hover:border-teal hover:bg-light p-4 transition-colors">
            <span class="font-heading font-bold text-navy block mb-1">Taxes</span>
            <span class="text-sm text-charcoal">Brackets, accounts, and keeping more of what you earn.</span>
          </a>
          <a href="estate.html" role="menuitem" class="block rounded-lg border border-slate-200 hover:border-teal hover:bg-light p-4 transition-colors">
            <span class="font-heading font-bold text-navy block mb-1">Estate</span>
            <span class="text-sm text-charcoal">Wills, trusts, and beneficiaries.</span>
          </a>
          <a href="library.html" role="menuitem" class="block rounded-lg border border-teal bg-teal/10 hover:bg-teal/20 p-4 transition-colors">
            <span class="font-heading font-bold text-navy block mb-1">Library</span>
            <span class="text-sm text-charcoal">All of our articles in one place.</span>
          </a>
        </div>
        <div class="flex gap-6 mt-4 pt-4 border-t border-gray-100 text-sm md:hidden">
          <a href="about.html" class="text-charcoal hover:text-teal font-medium">About</a>
          <a href="contact.html" class="text-charcoal hover:text-teal font-medium">Contact</a>
        </div>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="bg-navy text-white mt-24 py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div class="col-span-1 md:col-span-1">
            <div class="flex items-center gap-2 mb-6">
              <div class="w-8 h-8 bg-teal rounded-sm flex items-center justify-center">
                <span class="text-navy font-heading font-bold text-xl">FQ</span>
              </div>
              <span class="font-heading font-bold text-2xl text-white tracking-tight">Financial Quest</span>
            </div>
            <p class="text-gray-400 text-sm">Plain-language education and calculators for insurance, investments, retirement, taxes, and estate planning.</p>
          </div>
          <div>
            <h4 class="font-heading text-lg mb-4 text-teal">Services</h4>
            <ul class="space-y-2 text-sm text-gray-400">
              <li><a href="insurance.html" class="hover:text-white transition-colors">Risk Mitigation</a></li>
              <li><a href="investments.html" class="hover:text-white transition-colors">Investment Trajectory</a></li>
              <li><a href="retirement.html" class="hover:text-white transition-colors">Retirement Bridges</a></li>
              <li><a href="taxes.html" class="hover:text-white transition-colors">Tax Efficiency</a></li>
              <li><a href="estate.html" class="hover:text-white transition-colors">Legacy Continuity</a></li>
            </ul>
          </div>
          <div>
            <h4 class="font-heading text-lg mb-4 text-teal">Company</h4>
            <ul class="space-y-2 text-sm text-gray-400">
              <li><a href="about.html" class="hover:text-white transition-colors">About Us</a></li>
              <li><a href="approach.html" class="hover:text-white transition-colors">Our Approach</a></li>
              <li><a href="library.html" class="hover:text-white transition-colors">Article Library</a></li>
              <li><a href="contact.html" class="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          <p class="max-w-3xl mx-auto mb-4">Financial Quest provides general educational information and calculators. It is not financial, tax, or legal advice, and using this site does not create an advisory relationship. Talk with a qualified professional about your own situation before making financial decisions.</p>
          <p>&copy; ${new Date().getFullYear()} Financial Quest. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `;

  const leadModalHTML = `
    <!-- Modal Backdrop -->
    <div id="leadModal" class="fixed inset-0 z-[100] hidden flex-col items-center justify-center">
      <div class="fixed inset-0 bg-navy/80 backdrop-blur-sm transition-opacity" onclick="closeLeadModal()"></div>
      
      <!-- Modal Content -->
      <div class="bg-white rounded-xl shadow-2xl z-10 w-full max-w-lg mx-4 overflow-hidden transform transition-all shadow-teal/20">
        <div class="bg-navy p-6 text-center border-b border-navy/10 relative">
          <button onclick="closeLeadModal()" class="absolute top-4 right-4 text-white hover:text-teal transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
          <div class="w-16 h-16 bg-teal text-white rounded-full flex items-center justify-center mx-auto mb-4">
            <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
          </div>
          <h2 class="text-2xl font-heading text-white font-bold" id="modalTitle">Unlock Your Full Report</h2>
          <p class="text-teal mt-2 text-sm">Where should we send your report?</p>
        </div>
        <div class="p-8">
          <form id="leadForm" onsubmit="handleLeadSubmit(event)" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-charcoal mb-1">First Name</label>
                <input type="text" id="lf-first" required class="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-teal focus:border-teal outline-none transition-colors" />
              </div>
              <div>
                <label class="block text-sm font-medium text-charcoal mb-1">Last Name</label>
                <input type="text" id="lf-last" required class="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-teal focus:border-teal outline-none transition-colors" />
              </div>
            </div>
            
            <div>
              <label class="block text-sm font-medium text-charcoal mb-1">Email Address</label>
              <input type="email" id="lf-email" required class="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-teal focus:border-teal outline-none transition-colors" />
            </div>

            <div>
              <label class="block text-sm font-medium text-charcoal mb-1">What challenges are you most focused on right now?</label>
              <textarea id="lf-interest" rows="3" class="w-full px-4 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-teal focus:border-teal outline-none transition-colors" placeholder="e.g., Retiring in 5 years, tax minimization..."></textarea>
            </div>
            
            <button type="submit" class="w-full bg-teal hover:bg-teal/90 text-white font-medium py-3 px-4 rounded shadow-lg transition-all mt-6 text-lg inline-flex items-center justify-center gap-2">
              <span>Unlock Report Now</span>
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
            </button>
          </form>
          
          <div id="leadSuccess" class="hidden text-center py-8">
            <div class="w-16 h-16 bg-green-100 text-green-500 border-2 border-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
            </div>
            <h3 class="text-2xl font-bold text-navy mb-2">Success!</h3>
            <p class="text-charcoal mb-6">Your full report is being generated and will be sent to your email shortly.</p>
            <button onclick="closeLeadModalFlow()" class="bg-navy hover:bg-navy/90 text-white px-6 py-2 rounded transition-colors">
              View In-Browser Summary
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('afterbegin', headerHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);
  document.body.insertAdjacentHTML('beforeend', leadModalHTML);
}

function toggleWaffleMenu(event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById('waffleMenu');
  const button = document.getElementById('waffleButton');
  const isHidden = menu.classList.toggle('hidden');
  button.setAttribute('aria-expanded', String(!isHidden));
  button.setAttribute('aria-label', isHidden ? 'Open topics menu' : 'Close topics menu');
}

function closeWaffleMenu() {
  const menu = document.getElementById('waffleMenu');
  const button = document.getElementById('waffleButton');
  if (!menu || menu.classList.contains('hidden')) return;
  menu.classList.add('hidden');
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'Open topics menu');
}

document.addEventListener('click', (event) => {
  const menu = document.getElementById('waffleMenu');
  if (menu && !menu.classList.contains('hidden') && !menu.contains(event.target)) {
    closeWaffleMenu();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeWaffleMenu();
});

// Global Modal State Tracking
let currentToolContext = "";
let currentToolCallback = null;

function openLeadModal(contextTitle, callback = null) {
  const modal = document.getElementById('leadModal');
  const title = document.getElementById('modalTitle');
  const form = document.getElementById('leadForm');
  const success = document.getElementById('leadSuccess');
  
  if(contextTitle) title.textContent = "Unlock Your " + contextTitle + " Report";
  
  // reset form view
  form.reset();
  form.classList.remove('hidden');
  success.classList.add('hidden');
  
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  
  currentToolContext = contextTitle;
  currentToolCallback = callback;
}

function closeLeadModal() {
  const modal = document.getElementById('leadModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function closeLeadModalFlow() {
  closeLeadModal();
  if(currentToolCallback) {
    currentToolCallback(); // execute the logic to show the "Full" report behind the scenes
    currentToolCallback = null;
  }
}

function handleLeadSubmit(e) {
  e.preventDefault();
  // Simulate API call
  const btn = e.target.querySelector('button[type="submit"]');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<span class="animate-pulse">Processing...</span>';
  btn.disabled = true;
  
  setTimeout(() => {
    localStorage.setItem('fq_unlocked', 'true');
    document.getElementById('leadForm').classList.add('hidden');
    document.getElementById('leadSuccess').classList.remove('hidden');
    btn.innerHTML = originalText;
    btn.disabled = false;
  }, 1200);
}

document.addEventListener('DOMContentLoaded', () => {
    injectSharedComponents();
});
