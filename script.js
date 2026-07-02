function toggleMenu(){
  document.getElementById("myDropdown").classList.toggle("show");
  document.getElementById("arrow").classList.toggle("rotate-right");
}

function toggleSubMenu(event){
  event.stopPropagation();
  event.preventDefault();
  document.getElementById("subDropdown").classList.toggle("show");
  document.getElementById("sub-arrow").classList.toggle("rotate-right");
}

window.onclick = function(event){
  if(!event.target.matches('.dropbtn') &&!event.target.closest('.dropdown')){
    document.getElementById("myDropdown").classList.remove("show");
    document.getElementById("arrow").classList.remove("rotate-right");
    document.getElementById("subDropdown").classList.remove("show");
    document.getElementById("sub-arrow").classList.remove("rotate-right");
  }
}

function togglePassword(inputId, iconId){
  let input = document.getElementById(inputId);
  let icon = document.getElementById(iconId); // <-- icon
  if(input.type === "password"){
    input.type = "text";
  } else{
    input.type = "password";
    icon.classList.toggle("fa-eye");
    icon.classList.toggle("fa-eye-slash")
  }
}

//Form Validation
document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
      const nameInput = form.querySelector('input[type="text"][placeholder*="Name"]');
      const emailInput = form.querySelector('input[type="text"][placeholder*="Email"], input[type="email"]');
      const passInputs = form.querySelectorAll('input[type="password"]');
      const checkboxInput = form.querySelector('input[type="checkbox"]');
      const nameRegex = /^[A-Za-z\s]+$/;
      const emailRegex = /@/;

      if(nameInput && nameInput.value.trim()!==""){
        if(!nameRegex.test(nameInput.value.trim())){
          e.preventDefault();
          alert('Only alphabet is allow');
          nameInput.focus();
          return;
        }
      }

      if(emailInput){
        if(!emailRegex.test(emailInput.value.trim())){
          e.preventDefault();
          alert('please enter @');
          emailInput.focus();
          return;
        }
      }

      if(passInputs.length>0){
        const password = passInputs[0].value;
        if(password.length<6){
          e.preventDefault();
          alert('password will be minimum 6 digit');
          passInputs[0].focus();
          return;
        }
        if(passInputs.length>1){
          const confirmPassword = passInputs[1].value; // <-- আলাদা নাম
          if(password!== confirmPassword){ // <-- মিলাও
            e.preventDefault();
            alert('password not match');
            passInputs[1].focus();
            return;
          }
        }
      }

      if(checkboxInput){
        if(!checkboxInput.checked){
          e.preventDefault();
          alert('fill the option');
          checkboxInput.focus(); // <-- email না, checkbox এ focus দাও
          return;
        }
      }
    });
  });
});