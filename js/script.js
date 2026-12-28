// Mobile Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

// Close menu when clicking a link on mobile
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => mainNav.classList.remove('open'));
});

// Gallery Category Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    galleryItems.forEach((item) => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.style.display = 'grid';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Live Word Count for Journal Abstract (200–250 words)
const jAbstract = document.getElementById('jAbstract');
const abstractCount = document.getElementById('abstractCount');

function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

jAbstract.addEventListener('input', () => {
  const words = countWords(jAbstract.value);
  abstractCount.textContent = `Word count: ${words} / 200–250`;
  abstractCount.style.color = words >= 200 && words <= 250 ? '#15803d' : '#b45309';
});

// Journal Submission Validation (Abstract 200–250, 3–6 lowercase keywords, .doc/.docx)
const journalForm = document.getElementById('journalForm');
const journalStatus = document.getElementById('journalStatus');

journalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const words = countWords(jAbstract.value);
  const rawKeywords = document.getElementById('jKeywords').value.trim();
  const keywords = rawKeywords.split(',').map((k) => k.trim()).filter(Boolean);
  const fileInput = document.getElementById('jFile');
  const fileName = fileInput.files[0]?.name.toLowerCase() || '';

  if (words < 200 || words > 250) {
    journalStatus.textContent = `Error: Abstract must be between 200 and 250 words (currently ${words}).`;
    journalStatus.style.color = '#dc2626';
    return;
  }

  if (keywords.length < 3 || keywords.length > 6) {
    journalStatus.textContent = `Error: Please enter 3 to 6 keywords separated by commas (currently ${keywords.length}).`;
    journalStatus.style.color = '#dc2626';
    return;
  }

  if (keywords.some((k) => k !== k.toLowerCase())) {
    journalStatus.textContent = 'Error: All keywords must be in lowercase.';
    journalStatus.style.color = '#dc2626';
    return;
  }

  if (!fileName.endsWith('.doc') && !fileName.endsWith('.docx')) {
    journalStatus.textContent = 'Error: Manuscript must be a .doc or .docx file.';
    journalStatus.style.color = '#dc2626';
    return;
  }

  journalStatus.textContent = 'Validation passed! Connect a Google Form or Formspree endpoint to receive the file by email.';
  journalStatus.style.color = '#15803d';
});

// Simple Admission & Contact Form Feedback
document.getElementById('admissionForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('admissionStatus').textContent = 'Enquiry captured! Connect Formspree or Google Forms to receive emails.';
  document.getElementById('admissionStatus').style.color = '#15803d';
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('contactStatus').textContent = 'Message sent! Connect Formspree to receive emails.';
  document.getElementById('contactStatus').style.color = '#15803d';
});