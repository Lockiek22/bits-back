const form = document.querySelector('#enquiry');
const project = document.querySelector('#project');
const detailsField = document.querySelector('#details');
const formStatus = document.querySelector('#form-status');
const contactEmail = document.querySelector('#contact-email');

const projectHints = {
  portrait: 'Include the plaque size, any wording and whether it’s a gift. Attach the original photo to the draft.',
  case: 'Include the exact phone model and whether you’d like a set design, a name or a photo.',
  byo: 'Include the item’s dimensions and material or finish if you know it. Attach a photo to the draft.',
  business: 'Include the quantity, preferred material and whether every piece needs the same design. Attach your artwork to the draft.'
};

function updateProjectHint() {
  document.querySelector('#details-hint').textContent = projectHints[project.value] || 'Include the sizing, material, quantity and exact wording if you know them.';
  formStatus.textContent = '';
}

project.addEventListener('change', updateProjectHint);
document.querySelectorAll('a[data-project]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    project.value = link.dataset.project;
    updateProjectHint();
  });
});

detailsField.addEventListener('input', () => detailsField.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  const product = document.querySelector('#product').value;
  const finish = document.querySelector('#finish').value;
  const details = document.querySelector('#details').value.trim();
  const needed = document.querySelector('#needed').value;
  const delivery = document.querySelector('#delivery').value;
  const body = `Hi Lachlan,\n\nI'd like to enquire about: ${product}\nPlaque finish: ${finish}\n\nDetails / wording / phone model / quantity:\n${details || '(please add details)'}\n\nNeeded by: ${needed || 'Flexible — please advise'}\nDelivery: ${delivery}\n\nI'll attach my original photo to this email.\n\nThanks,\n`;
  window.location.href = `mailto:Bits-Back@outlook.com?subject=${encodeURIComponent('Engraving enquiry — ' + product)}&body=${encodeURIComponent(body)}`;
  document.querySelector('#form-status').textContent = 'Your email app should open. Attach your original photo, check the details, then send. If it does not open, email Bits-Back@outlook.com directly. Nothing has been sent by this page.';
});
form.hidden = false;

const now = Date.now();
const melbourneDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Melbourne', month: 'numeric', day: 'numeric' }).formatToParts(now);
const month = Number(melbourneDate.find(part => part.type === 'month').value);
const day = Number(melbourneDate.find(part => part.type === 'day').value);

if (month === 11 || (month === 12 && day < 25)) {
  const season = document.querySelector('#season');
  document.querySelector('#hero-season').hidden = false;
  document.querySelector('#portrait-eyebrow').textContent = 'Christmas gift idea';
  season.hidden = false;

  if (now >= Date.parse('2026-12-15T00:00:00+11:00') || now < Date.parse('2026-11-01T00:00:00+11:00')) {
    document.querySelector('#season-title').textContent = 'Ordering for Christmas?';
    document.querySelector('#season-copy').textContent = 'Ask about availability and Officer pickup before ordering for Christmas. Postage deadlines vary by destination.';
  }
}
