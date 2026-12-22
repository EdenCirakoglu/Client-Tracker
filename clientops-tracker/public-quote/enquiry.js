/* global document, window */
const copyButton = document.getElementById('copy-email');
const address = document.getElementById('enquiry-address').textContent;
const feedback = document.getElementById('enquiry-feedback');
const choice = document.getElementById('enquiry-choice');
const mailLink = document.getElementById('mail-app');
// TruVisits reports the full href of outbound links. Keep the draft in memory
// and retain the original HTTPS link as the no-JavaScript fallback.
const gmailLink = document.getElementById('gmail');
const gmailButton = document.createElement('button');
gmailButton.type = 'button';
gmailButton.id = gmailLink.id;
gmailButton.textContent = gmailLink.textContent;
const gmail = new URL('https://mail.google.com/mail/');
gmailButton.addEventListener('click', () => window.location.assign(gmail.href));
const composeBody =
  "Hi Eden,\r\n\r\nOur agency:\r\nWhat we'd like help with:\r\nWhen we'd like to start:";

function updateCompose() {
  const review = choice.querySelector('[value="review"]').checked;
  const subject = review
    ? 'ClientOps Tracker handover review'
    : 'ClientOps Tracker installation quote';
  const goal = review ? 'review' : 'installation';
  mailLink.dataset.truvisitsGoal = goal;
  gmailButton.dataset.truvisitsGoal = 'gmail-' + goal;
  mailLink.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeBody)}`;
  gmail.search = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: address,
    su: subject,
    body: composeBody,
  });
  feedback.textContent = '';
}

choice.addEventListener('change', updateCompose);
document.querySelector('[data-review]').addEventListener('click', () => {
  choice.querySelector('[value="review"]').checked = true;
  updateCompose();
});
window.addEventListener('pageshow', updateCompose);
updateCompose();
gmailLink.replaceWith(gmailButton);
choice.hidden = false;

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(address);
    feedback.textContent = 'Email address copied';
  } catch {
    feedback.textContent = `Select ${address} and copy it manually.`;
  }
});
copyButton.hidden = false;
