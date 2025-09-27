document.addEventListener('DOMContentLoaded', () => {
  // --- Initial name modal logic (replace prompt) ---
  const KEY = 'rbx-name';
  const nameModal = document.getElementById('nameModal');
  const nameForm = document.getElementById('nameForm');
  const initialNameInput = document.getElementById('initialName');
  const skipBtn = document.getElementById('skipName');
  const welcomeEl = document.getElementById('welcome-text');

  function showModal() {
    if (nameModal) {
      nameModal.hidden = false;
      initialNameInput.focus();
      // prevent background scroll
      document.body.style.overflow = 'hidden';
    }
  }
  function hideModal() {
    if (nameModal) {
      nameModal.hidden = true;
      document.body.style.overflow = '';
    }
  }

  let storedName = sessionStorage.getItem(KEY);
  if (storedName && storedName.trim() !== '') {
    setWelcome(storedName);
  } else {
    // show modal to ask name
    showModal();
  }

  // handle form submit in modal
  if (nameForm) {
    nameForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = initialNameInput.value.trim();
      const final = v && v.length ? v : 'Player';
      sessionStorage.setItem(KEY, final);
      setWelcome(final);
      // also populate order form name if exists
      const orderName = document.getElementById('name');
      if (orderName) orderName.value = final;
      hideModal();
    });
  }
  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      const final = 'Player';
      sessionStorage.setItem(KEY, final);
      setWelcome(final);
      const orderName = document.getElementById('name');
      if (orderName) orderName.value = final;
      hideModal();
    });
  }

  function setWelcome(name){
    if (welcomeEl) welcomeEl.textContent = `Hi ${sanitize(name)}, Welcome To Robux Store`;
  }

  // --- Mobile menu toggle ---
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  if (menuBtn) {
    menuBtn.addEventListener('click', () => {
      if (nav.style.display === 'flex') {
        nav.style.display = '';
      } else {
        nav.style.display = 'flex';
        nav.style.flexDirection = 'column';
        nav.style.position = 'absolute';
        nav.style.right = '18px';
        nav.style.top = '56px';
        nav.style.background = 'rgba(10,8,18,0.95)';
        nav.style.padding = '10px';
        nav.style.borderRadius = '10px';
      }
    });
  }

  // --- Order form handling (unchanged behavior) ---
  const form = document.getElementById('messageForm');
  const orderSummary = document.getElementById('orderSummary');
  if (form && orderSummary) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const pkg = document.getElementById('package').value;
      const payment = document.getElementById('payment').value;
      const note = document.getElementById('note').value.trim();

      if (!name) { alert('Isi nama.'); document.getElementById('name').focus(); return; }
      if (!phone) { alert('Isi nomor HP atau Telegram.'); document.getElementById('phone').focus(); return; }
      if (!pkg) { alert('Pilih paket Robux.'); document.getElementById('package').focus(); return; }
      if (!payment) { alert('Pilih metode pembayaran.'); document.getElementById('payment').focus(); return; }

      const priceMap = { '400': 18000, '800': 34000, '2000': 80000 };
      const qty = Number(pkg);
      const price = priceMap[pkg] || 0;

      const summaryHTML = `
        <div class="line"><div>Nama</div><div><strong>${sanitize(name)}</strong></div></div>
        <div class="line"><div>Paket</div><div><strong>${qty} Robux</strong></div></div>
        <div class="line"><div>Harga</div><div><strong>Rp ${formatNumber(price)}</strong></div></div>
        <div class="line"><div>Metode</div><div><strong>${sanitize(payment)}</strong></div></div>
        ${note ? `<div style="padding:10px 0;"><strong>Catatan:</strong><div style="margin-top:6px">${nl2br(sanitize(note))}</div></div>` : ''}
        <div style="margin-top:12px; text-align:center;">
          <button id="confirmBtn" class="btn primary" style="padding:8px 12px; font-size:13px;">Konfirmasi & Bayar</button>
        </div>
      `;
      orderSummary.innerHTML = summaryHTML;

      const confirmBtn = document.getElementById('confirmBtn');
      if (confirmBtn) {
        confirmBtn.addEventListener('click', () => {
          alert('Pesanan dikonfirmasi. CS akan menghubungi Anda untuk proses pembayaran.');
          form.reset();
          orderSummary.innerHTML = `<div class="empty">Terima kasih! Pesanan telah dikonfirmasi.</div>`;
        });
      }
    });

    const clear = document.getElementById('clearBtn');
    if (clear) {
      clear.addEventListener('click', () => {
        form.reset();
        orderSummary.innerHTML = `<div class="empty">Belum ada pesanan — isi form di sebelah kiri.</div>`;
      });
    }
  }
});

// helpers
function sanitize(s) {
  if (typeof s !== 'string') return '';
  return s.replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);
}
function nl2br(s){ return s.replace(/\n/g, '<br>'); }
function formatNumber(n){ return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
