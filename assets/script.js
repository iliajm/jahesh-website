// vorod
document.addEventListener("DOMContentLoaded",function(){

    let nameInput = document.getElementById("nameInput")
    let passInput = document.getElementById("passInput")
    let nameError = document.getElementById("nameError")
    let passError = document.getElementById("passError")
    let loginBtn = document.getElementById("loginBtn")

    loginBtn.addEventListener("click",function (event) {
      event.preventDefault();

      nameError.textContent = "";
      passError.textContent ="";

      let isValid = true;
      let username = nameInput.value.trim();
      let password = passInput.value.trim();

      if (username === "") {
        nameError.textContent = "نام کاربری را وارد کنید";
        isValid = false;
      }if (/^\d+$/.test(username)) {
        nameError.textContent = "نام کاربری نمیتواند عدد باشد";
        isValid = false;
      }if(username.length < 2) {
        nameError.textContent = "نام کاربری باید بیشتر از دو کارکتر باشد";
        isValid = false;
      }

      if (password === "") {
        passError.textContent = "رمز عبور را وارد کنید";
        isValid = false;
      } else if (password.length < 6) {
        passError.textContent = "رمز عبور باید بیشتر از 6 کارکتر باشد";
        isValid = false;
      }

      if (isValid) {
        const payload = {
          username: username,
          password: password,
        };
        fetch("",{
          method : "POST",
          headers: {
            "Content-Type":"application/json",
          },
          body:JSON.stringify(payload),
        })
        .then(response => {
          if(!Response.ok) {
            throw new Error("نام کابری یا رمز عبور اشتباه است")
          }
          return response.json();
        })
        .then (data => {
          localStorage.setItem("token",data.token);

          window.location.href = "index.html";
        })
        .catch(error => {
          passError.textContent = "ارور";
        });
      }
      
    })


  })

//   sabtnam

document.addEventListener("DOMContentLoaded",function(){

  let signNameInput = document.getElementById("signNameInput")
  let signLnameInput = document.getElementById("signLnameInput")
  let signEmailInput = document.getElementById("signEmailInput")
  let signNumberInput = document.getElementById("signNumberInput")
  let signUserNameInput = document.getElementById("signUserNameInput")
  let userPassInput = document.getElementById("userPassInput")
  let userPassError = document.getElementById("userPassError")
  let signUserNameError = document.getElementById("signUserNameError")
  let signNameError = document.getElementById("signNameError")
  let SignLnameError = document.getElementById("SignLnameError")
  let signEmailError = document.getElementById("signEmailError")
  let SignNumberError = document.getElementById("SignNumberError")
  let signinBtn = document.getElementById("signinBtn")

  signinBtn.addEventListener("click",function (event) {
    event.preventDefault();

    signNameError.textContent = "";
    SignLnameError.textContent = "";
    signEmailError.textContent = "";
    SignNumberError.textContent = "";
    signUserNameError.textContent = "";
    userPassError.textContent = "";


    let isValid = true;
    let name = signNameInput.value.trim();
    let lastName = signLnameInput.value.trim();
    let email = signEmailInput.value.trim();
    let number = signNumberInput.value.trim();
    let signUserName = signUserNameInput.value.trim();
     let signPassword = userPassInput.value.trim();

    if(name === ""){
      signNameError.textContent = "نام خود را وارد کنید";
      isValid = false;
    } if (/^\d+$/.test(name)) {
      signNameError.textContent = "نام نمیتواند عدد باشد";
      isValid = false;
    } if(lastName === ""){
      SignLnameError.textContent = "نام خانوادگی خود را وارد کنید";
      isValid = false;
    } if (/^\d+$/.test(lastName)) {
      SignLnameError.textContent = "نام خانوادگی نمیتواند عدد باشد";
      isValid = false;
    }if(email === ""){
      signEmailError.textContent = " ایمیل خود را وارد کنید";
      isValid = false;
    }if(number.length < 11) {
      SignNumberError.textContent = "شماره تماس  باید بیشتر از 11 عدد باشد";
      isValid = false;
    } if(signUserName === ""){
      signUserNameError.textContent = "نام کاربری خود را وارد کنید";
      isValid = false;
    } if (/^\d+$/.test(signUserName)) {
      signUserNameError.textContent = "نام کاربری نمیتواند عدد باشد";
      isValid = false;
    }if (signPassword === "") {
      userPassError.textContent = "رمز عبور را وارد کنید";
      isValid = false;
    } else if (signPassword.length < 6) {
      userPassError.textContent = "رمز عبور باید بیشتر از 6 کارکتر باشد";
      isValid = false;
    }
    if (isValid) {
      const payload = {
        name: name,
        last_name: lastName,
        email: email,
        phone_number: number,
        username: signUserName,
        password: signPassword
      };
    
      fetch("https://example.com/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      })
      .then(response => {
        if (!response.ok) {
          throw new Error("مشکلی در ثبت‌نام به وجود آمده است.");
        }
        return response.json();
      })
      .then(data => {
        alert("ثبت‌نام با موفقیت انجام شد!");
        window.location.href = "login.html"; // بعد از ثبت‌نام برو به صفحه ورود
      })
      .catch(error => {
        alert(error.message); // نمایش خطا به کاربر
      });
    }
    
  })

    })   
    
    
// slider




  let currentSlide = 0;
  const sliderTrack = document.getElementById('slider-track');
  const slides = document.querySelectorAll('.all-box-customers');

  // محاسبه فاصله بین اسلایدها
  const slideWidth = slides[0].offsetWidth + 10; // 48: فاصله بین اسلایدها

  function updateSliderPosition() {
    sliderTrack.style.transform = `translateX(${currentSlide * slideWidth}px)`;
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSliderPosition();
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    updateSliderPosition();
  }

  // اسکرول خودکار هر 4 ثانیه
  setInterval(() => {
    nextSlide();
  }, 3000);

   

