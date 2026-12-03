/**

 * Custom Orders Page Controller

 */



import { renderSiteLayout } from '../components/layout.js';

import { BRAND_CONFIG } from '../config/brand.js';

import { escapeHtml } from '../lib/dom.js';

import {

  clearFormErrors,

  isValidPhone,

  persistInquiryLocally,

  setFieldError,

  showFormStatus

} from '../lib/form-utils.js';

import { buildWhatsAppMessageUrl } from '../lib/order.js';



function initCustomOrdersForm() {

  const form = document.getElementById('custom-order-form');

  const statusEl = document.getElementById('custom-order-status');

  const submitBtn = document.getElementById('co-submit-btn');

  const directWaBtn = document.getElementById('co-whatsapp-direct');

  const fileInput = document.getElementById('co-image');

  const previewWrap = document.getElementById('co-image-preview');

  const previewThumb = document.getElementById('co-preview-thumb');

  const previewName = document.getElementById('co-preview-name');

  const removeImgBtn = document.getElementById('co-remove-image');



  if (!form) return;



  if (directWaBtn) {

    directWaBtn.href = buildWhatsAppMessageUrl(

      `Bonjour, je souhaite demander une création en macramé sur mesure. Pourriez-vous me renseigner sur les dimensions, les couleurs et les délais de réalisation ?`

    );

  }



  let uploadedFileName = '';



  const clearUploadedImage = () => {

    if (fileInput) fileInput.value = '';

    uploadedFileName = '';

    if (previewWrap) previewWrap.classList.remove('is-visible');

    if (previewThumb) previewThumb.src = '';

    if (previewName) previewName.textContent = '';

  };



  if (fileInput) {

    fileInput.addEventListener('change', () => {

      setFieldError(form, 'referenceImage', '');

      const file = fileInput.files?.[0];

      if (!file) {

        clearUploadedImage();

        return;

      }



      if (!file.type.startsWith('image/')) {

        setFieldError(form, 'referenceImage', 'Veuillez choisir une image JPG, PNG ou WebP valide.');

        clearUploadedImage();

        return;

      }



      if (file.size > 5 * 1024 * 1024) {

        setFieldError(form, 'referenceImage', 'L’image doit peser 5 Mo maximum.');

        clearUploadedImage();

        return;

      }



      uploadedFileName = file.name;

      const reader = new FileReader();

      reader.onload = () => {

        if (previewThumb) previewThumb.src = String(reader.result || '');

        if (previewName) previewName.textContent = `${file.name} (${Math.round(file.size / 1024)} KB)`;

        if (previewWrap) previewWrap.classList.add('is-visible');

      };

      reader.readAsDataURL(file);

    });

  }



  if (removeImgBtn) {

    removeImgBtn.addEventListener('click', clearUploadedImage);

  }



  form.addEventListener('submit', (event) => {

    event.preventDefault();

    clearFormErrors(form);

    if (statusEl) statusEl.classList.remove('is-visible');



    const customerName = form.customerName.value.trim();

    const phone = form.phone.value.trim();

    const creationType = form.creationType.value.trim();

    const dimensions = form.dimensions.value.trim();

    const colors = form.colors.value.trim();

    const description = form.description.value.trim();



    let hasError = false;



    if (customerName.length < 2) {

      setFieldError(form, 'customerName', 'Veuillez saisir votre nom complet.');

      hasError = true;

    }



    if (!isValidPhone(phone)) {

      setFieldError(form, 'phone', 'Veuillez saisir un numéro de téléphone valide.');

      hasError = true;

    }



    if (!creationType) {

      setFieldError(form, 'creationType', 'Veuillez choisir un type de création.');

      hasError = true;

    }



    if (description.length < 12) {

      setFieldError(

        form,

        'description',

        'Veuillez ajouter quelques précisions sur votre création (12 caractères minimum).'

      );

      hasError = true;

    }



    if (hasError) {

      showFormStatus(

        statusEl,

        'error',

        'Veuillez vérifier les champs signalés avant de continuer.'

      );

      return;

    }



    submitBtn.disabled = true;

    submitBtn.textContent = 'Préparation de la demande…';



    setTimeout(() => {

      const summaryLines = [

        `Bonjour ${BRAND_CONFIG.brandName}, voici ma demande de création sur mesure :`,

        `• Nom complet : ${customerName}`,

        `• Numéro WhatsApp : ${phone}`,

        `• Type de création : ${creationType}`

      ];

      if (dimensions) summaryLines.push(`• Dimensions souhaitées : ${dimensions}`);

      if (colors) summaryLines.push(`• Couleurs souhaitées : ${colors}`);

      summaryLines.push(`• Détails complémentaires : ${description}`);

      if (uploadedFileName) {

        summaryLines.push(`• Image de référence : ${uploadedFileName} (je la partagerai dans la conversation)`);

      }



      const whatsappContinueUrl = buildWhatsAppMessageUrl(summaryLines.join('\n'));



      persistInquiryLocally('mdm_custom_orders', {

        customerName,

        phone,

        creationType,

        dimensions: dimensions || null,

        colors: colors || null,

        description,

        referenceImageName: uploadedFileName || null

      });



      showFormStatus(

        statusEl,

        'success',

        `<strong>Merci, ${escapeHtml(customerName)} !</strong> Votre demande pour <em>${escapeHtml(creationType)}</em> est prête à être envoyée. Cliquez sur WhatsApp pour la transmettre à l’atelier. Si vous avez choisi une image de référence, joignez-la dans la conversation. Les délais de fabrication et de livraison seront confirmés lors de nos échanges.<br><br><a class="btn btn--primary btn--sm" href="${whatsappContinueUrl}" target="_blank" rel="noopener noreferrer">Envoyer ma demande sur WhatsApp</a>`

      );



      form.reset();

      clearUploadedImage();

      submitBtn.disabled = false;

      submitBtn.textContent = 'Préparer ma demande';

    }, 320);

  });

}



renderSiteLayout('custom');

initCustomOrdersForm();

