// main.js
$(function(){

  // تفعيل الـ modal عند الضغط على زر طلب عرض

  $('#openQuote').on('click', function(){

    var modal = new bootstrap.Modal(document.getElementById('quoteModal'));

    modal.show();

  });

  // Bootstrap form validation for any .needs-validation

  (function () {

    'use strict'

    var forms = document.querySelectorAll('.needs-validation')

    Array.prototype.slice.call(forms).forEach(function (form) {

      form.addEventListener('submit', function (event) {

        // custom password-confirm validation

        if(form.id === 'registerForm'){

          const pass = form.querySelector('[name="password"]');

          const confirm = document.getElementById('passwordConfirm');

          if(pass && confirm && pass.value !== confirm.value){

            confirm.setCustomValidity('notmatch');

          } else if(confirm){

            confirm.setCustomValidity('');

          }

        }

        if (!form.checkValidity()) {

          event.preventDefault()

          event.stopPropagation()

        } else {

          event.preventDefault()

          showToast('تم الإرسال بنجاح');

          var bsModal = bootstrap.Modal.getInstance(document.getElementById('quoteModal'));

          if(bsModal) bsModal.hide();

          form.reset();

        }

        form.classList.add('was-validated')

      }, false)

    })

  })()

  // دالة عرض Toast (Bootstrap)

  function showToast(message){

    const toastId = 'toast-'+Date.now();

    const toastHtml = `

      <div id="${toastId}" class="toast align-items-center text-bg-success border-0" role="alert" aria-live="assertive" aria-atomic="true">

        <div class="d-flex">

          <div class="toast-body">${message}</div>

          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>

        </div>

      </div>`;

    let container = document.querySelector('.toast-container');

    if(!container){

      container = document.createElement('div');

      container.className = 'toast-container';

      document.body.appendChild(container);

    }

    container.insertAdjacentHTML('beforeend', toastHtml);

    const toastEl = document.getElementById(toastId);

    const t = new bootstrap.Toast(toastEl, { delay: 3000 });

    t.show();

    toastEl.addEventListener('hidden.bs.toast', ()=> toastEl.remove());

  }

}); // <= لا تنسى هذه

<script>
  const toastTrigger = document.getElementById('showToast')

  const toastLive = document.getElementById('liveToast')

  if (toastTrigger) {

    toastTrigger.addEventListener('click', () => {

      const toast = new bootstrap.Toast(toastLive)

      toast.show()

    })

  }

</script>

