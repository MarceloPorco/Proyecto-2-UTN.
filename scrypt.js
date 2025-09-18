let submitBtn = document.querySelector('.registration__input--btn');


submitBtn.addEventListener("click", function(e) {
  e.preventDefault();

  let ageUser = parseInt(document.querySelector('.registration__input--age').value);
  let formVerification = document.querySelector('.registration__form--submit')
  
  if  (ageUser >= 18) {
    formVerification.innerHTML = '<span class="verification__correct">Registro exitoso! </span>';
  } else if (ageUser < 18) {
    formVerification.innerHTML = '<span class="verification__error">Para registrarte tenes que ser mayor de 18 años. </span>';
  }
});