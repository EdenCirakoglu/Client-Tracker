/* global document, window */
const copyButton = document.getElementById('copy-email');
const address = document.getElementById('enquiry-address').textContent;
const feedback = document.getElementById('enquiry-feedback');
const choice = document.getElementById('enquiry-choice');
const composeBody =
  "Hi Eden,\r\n\r\nOur agency:\r\nWhat we'd like help with:\r\nWhen we'd like to start:";

function updateCompose() {
  const review = choice.querySelector('[value="review"]').checked;
  const subject = review
    ? 'ClientOps Tracker handover review'
    : 'ClientOps Tracker installation quote';
  const mailLink = document.getElementById('mail-app');
  const gmailLink = document.getElementById('gmail');
  const goal = review ? 'review' : 'installation';
  mailLink.dataset.truvisitsGoal = goal;
  gmailLink.dataset.truvisitsGoal = goal;
  mailLink.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeBody)}`;
  const gmail = new URL('https://mail.google.com/mail/');
  gmail.search = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: address,
    su: subject,
    body: composeBody,
  });
  gmailLink.href = gmail.href;
  feedback.textContent = '';
}

choice.addEventListener('change', updateCompose);
document.querySelector('[data-review]').addEventListener('click', () => {
  choice.querySelector('[value="review"]').checked = true;
  updateCompose();
});
window.addEventListener('pageshow', updateCompose);
updateCompose();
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
