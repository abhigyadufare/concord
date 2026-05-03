/* =============================================================
   CONCORD — contact.js
   Form validation, FAQ accordion, live hours indicator.
   ============================================================= */

(() => {
  /* ---------- Form validation ---------- */
  const form = document.getElementById('contactForm');
  const success = document.getElementById('cfSuccess');
  const submitBtn = document.getElementById('cfSubmit');

  function validateField(field) {
    const wrap = field.closest('.form-field');
    if (!wrap) return true;
    let valid = true;

    if (field.required && !field.value.trim()) {
      valid = false;
    } else if (field.type === 'email' && field.value.trim()) {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(field.value.trim())) valid = false;
    }

    wrap.classList.toggle('error', !valid);
    return valid;
  }

  if (form) {
    // Live validation on blur for required fields
    form.querySelectorAll('input[required], textarea[required]').forEach((f) => {
      f.addEventListener('blur', () => validateField(f));
      f.addEventListener('input', () => {
        const wrap = f.closest('.form-field');
        if (wrap && wrap.classList.contains('error')) validateField(f);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = form.querySelectorAll('input[required], textarea[required]');
      let allValid = true;
      fields.forEach((f) => {
        if (!validateField(f)) allValid = false;
      });

      if (!allValid) {
        // Focus first error
        const firstError = form.querySelector('.form-field.error input, .form-field.error textarea');
        if (firstError) firstError.focus();
        return;
      }

      // Submit (simulated — replace with real fetch in production)
      submitBtn.disabled = true;
      submitBtn.querySelector('span').textContent = 'Sending…';

      setTimeout(() => {
        success.classList.add('shown');
        form.reset();
        submitBtn.disabled = false;
        submitBtn.querySelector('span').textContent = 'Send enquiry';

        // Hide success after 6s
        setTimeout(() => success.classList.remove('shown'), 6000);
      }, 800);
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      // Optional: close others (uncomment for single-open behaviour)
      // document.querySelectorAll('.faq-item.open').forEach((i) => i.classList.remove('open'));
      item.classList.toggle('open', !wasOpen);
    });
  });

  /* ---------- Live "open now" indicator ---------- */
  (() => {
    const statusEl = document.getElementById('hoursStatus');
    if (!statusEl) return;

    // Hours config (in local time)
    // 0=Sun, 1=Mon, ..., 6=Sat
    const HOURS = {
      1: [9, 16], // Mon 9-16
      2: [9, 16],
      3: [9, 16],
      4: [9, 16],
      5: [9, 12], // Fri 9-12
      6: null,
      0: null
    };

    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    const today = HOURS[day];

    const text = statusEl.querySelector('.text');

    if (today && hour >= today[0] && hour < today[1]) {
      // Open
      const closeH = today[1];
      const closeStr = closeH === 12 ? '12:00 PM' : (closeH - 12) + ':00 PM';
      statusEl.classList.remove('closed');
      text.textContent = `Open now · Closes at ${closeStr}`;
    } else {
      // Closed — find next open day
      statusEl.classList.add('closed');
      let nextDay = day;
      let daysOut = 0;
      // If still today but before opening
      if (today && hour < today[0]) {
        text.textContent = `Closed · Opens today at ${today[0]}:00 AM`;
      } else {
        // Find next open day
        for (let i = 1; i <= 7; i++) {
          const d = (day + i) % 7;
          if (HOURS[d]) {
            nextDay = d;
            daysOut = i;
            break;
          }
        }
        const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const openH = HOURS[nextDay][0];
        if (daysOut === 1) {
          text.textContent = `Closed · Opens tomorrow at ${openH}:00 AM`;
        } else {
          text.textContent = `Closed · Opens ${dayNames[nextDay]} at ${openH}:00 AM`;
        }
      }
    }

    // Highlight current day in hours list
    const todayRow = document.querySelector(`.hours-row[data-day="${day}"]`);
    if (todayRow && today && hour >= today[0] && hour < today[1]) {
      todayRow.classList.add('now');
    }
  })();
})();
