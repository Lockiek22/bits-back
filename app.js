const form = document.querySelector('#enquiry');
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
if (new Date() > new Date('2026-12-15T00:00:00+11:00')) document.querySelector('#season').hidden = true;
