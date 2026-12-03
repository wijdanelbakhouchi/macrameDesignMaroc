/**

 * Contact Page Controller

 */



import { getInstagramIconSvg, getTikTokIconSvg, renderSiteLayout } from '../components/layout.js';

import { BRAND_CONFIG } from '../config/brand.js';

import { escapeHtml } from '../lib/dom.js';

import {

  clearFormErrors,

  isValidEmail,

  persistInquiryLocally,

  setFieldError,

  showFormStatus

} from '../lib/form-utils.js';

import { buildWhatsAppMessageUrl } from '../lib/order.js';



function renderContactInfo() {

  const card = document.getElementById('contact-info-card');

  const waBtn = document.getElementById('ct-whatsapp-btn');

  const waUrl = buildWhatsAppMessageUrl(

    `Bonjour ${BRAND_CONFIG.brandName}, je souhaite me renseigner sur une création réalisée sur commande.`

  );



  if (waBtn) {

    waBtn.href = waUrl;

  }



  if (!card) return;

  const { contact } = BRAND_CONFIG;



  card.innerHTML = `

    <div>

      <span class="eyebrow">Détails de l’atelier</span>

      <h2 class="display-title" style="font-size: 1.75rem; margin-top: 0.6rem;">

        ${escapeHtml(BRAND_CONFIG.brandName)}

      </h2>

      <p style="font-size: var(--text-xs); color: var(--color-mocha); margin-top: 0.35rem;">

        ${escapeHtml(BRAND_CONFIG.ordering.timelineNotice)}

      </p>

    </div>



    <div>

      <span class="option-group__label">Adresse</span>

      <p style="font-size: var(--text-sm);">${escapeHtml(BRAND_CONFIG.location)}</p>

    </div>



    <div>

      <span class="option-group__label">WhatsApp</span>

      <p style="font-size: var(--text-sm); margin-bottom: 0.65rem;">

        <a class="text-link" href="${contact.whatsappUrl}" target="_blank" rel="noopener noreferrer">

          ${escapeHtml(contact.whatsappDisplay)}

        </a>

      </p>

      <a class="btn btn--primary btn--sm" href="${waUrl}" target="_blank" rel="noopener noreferrer">

        Commander ou se renseigner sur WhatsApp

      </a>

    </div>



    <div>

      <span class="option-group__label">E-mail</span>

      <p style="font-size: var(--text-sm);">

        <a class="text-link" href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>

      </p>

    </div>



    <div>

      <span class="option-group__label">Suivez notre univers</span>

      <div class="social-actions-row" style="margin-top: 0.45rem;">

        <a class="btn btn--secondary btn--sm" href="${contact.instagramUrl}" target="_blank" rel="noopener noreferrer">

          ${getInstagramIconSvg(15)}

          Instagram

        </a>

        <a class="btn btn--secondary btn--sm" href="${contact.tiktokUrl}" target="_blank" rel="noopener noreferrer">

          ${getTikTokIconSvg(15)}

          TikTok

        </a>

      </div>

    </div>



    <div>

      <span class="option-group__label">Horaires de l’atelier</span>

      <p style="font-size: var(--text-sm); color: var(--color-mocha);">${escapeHtml(contact.studioHours)}</p>

    </div>

  `;

}



function initContactForm() {

  const form = document.getElementById('contact-form');

  const statusEl = document.getElementById('contact-form-status');

  const submitBtn = document.getElementById('ct-submit-btn');

  if (!form) return;



  form.addEventListener('submit', (event) => {

    event.preventDefault();

    clearFormErrors(form);

    if (statusEl) statusEl.classList.remove('is-visible');



    const name = form.name.value.trim();

    const email = form.email.value.trim();

    const subject = form.subject.value.trim();

    const message = form.message.value.trim();



    let hasError = false;



    if (name.length < 2) {

      setFieldError(form, 'name', 'Veuillez saisir votre nom.');

      hasError = true;

    }



    if (!isValidEmail(email)) {

      setFieldError(form, 'email', 'Veuillez saisir une adresse e-mail valide.');

      hasError = true;

    }



    if (subject.length < 3) {

      setFieldError(form, 'subject', 'Veuillez indiquer un objet.');

      hasError = true;

    }



    if (message.length < 10) {

      setFieldError(form, 'message', 'Veuillez écrire un message d’au moins 10 caractères.');

      hasError = true;

    }



    if (hasError) {

      showFormStatus(statusEl, 'error', 'Veuillez corriger les champs signalés.');

      return;

    }



    submitBtn.disabled = true;

    submitBtn.textContent = 'Envoi…';



    setTimeout(() => {

      persistInquiryLocally('mdm_contact_messages', { name, email, subject, message });



      const waFollowUp = buildWhatsAppMessageUrl(

        `Bonjour ${BRAND_CONFIG.brandName},\nNom : ${name}\nObjet : ${subject}\nMessage : ${message}`

      );



      showFormStatus(

        statusEl,

        'success',

        `<strong>Votre message est prêt, ${escapeHtml(name)}.</strong> Merci d’avoir contacté ${escapeHtml(BRAND_CONFIG.brandName)}. Cliquez ici pour envoyer votre message à l’atelier sur WhatsApp : <a class="text-link" href="${waFollowUp}" target="_blank" rel="noopener noreferrer">Envoyer le message sur WhatsApp →</a>`

      );



      form.reset();

      submitBtn.disabled = false;

      submitBtn.textContent = 'Préparer le message';

    }, 280);

  });

}



renderSiteLayout('contact');

renderContactInfo();

initContactForm();

