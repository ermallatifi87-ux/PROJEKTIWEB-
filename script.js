document.querySelectorAll(".toggle-pass").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    const hide = input.type === "password";
    input.type = hide ? "text" : "password";
    btn.textContent = hide ? "Fshih" : "Shfaq";
  });
});

const isEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

const loginForm = document.getElementById("forma-login");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const pass = document.getElementById("login-password").value;
    const msg = document.getElementById("forma-mesazh");

    document.getElementById("login-email-error").textContent = isEmail(email) ? "" : "Email i pavlefshëm.";
    document.getElementById("login-password-error").textContent = pass.trim().length >= 8 ? "" : "Minimum 8 karaktere.";

    msg.textContent = isEmail(email) && pass.trim().length >= 8 ? "Të dhënat janë valide!" : "Plotësoni fushat saktë.";
  });
}

const regForm = document.getElementById("forma-register");
if (regForm) {
  regForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value;
    const city = document.getElementById("reg-city").value;
    const pass = document.getElementById("reg-password").value;
    const pass2 = document.getElementById("reg-password2").value;
    const terms = document.getElementById("reg-terms").checked;
    const msg = document.getElementById("forma-mesazh");

    const checks = [
      ["reg-name-error", name.length >= 2, "Shkruani emrin."],
      ["reg-email-error", isEmail(email), "Email i pavlefshëm."],
      ["reg-city-error", Boolean(city), "Zgjidhni qytetin."],
      ["reg-password-error", pass.length >= 8, "Minimum 8 karaktere."],
      ["reg-password2-error", pass2 && pass2 === pass, "Fjalëkalimet nuk përputhen."],
      ["reg-terms-error", terms, "Pranoni kushtet."]
    ];

    let allValid = true;
    checks.forEach(([id, ok, err]) => {
      document.getElementById(id).textContent = ok ? "" : err;
      if (!ok) allValid = false;
    });

    msg.textContent = allValid ? "Regjistrimi është valid!" : "Kontrolloni gabimet.";
  });
}

const contactForm = document.getElementById("forma-kontakt");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("emri").value.trim();
    const email = document.getElementById("email").value;
    const msgText = document.getElementById("mesazhi").value.trim();
    const msg = document.getElementById("forma-mesazh");

    document.getElementById("emri-error").textContent = name.length >= 2 ? "" : "Shkruani emrin.";
    document.getElementById("email-error").textContent = isEmail(email) ? "" : "Email i pavlefshëm.";
    document.getElementById("mesazhi-error").textContent = msgText.length > 0 ? "" : "Shkruani një mesazh.";

    const ok = name.length >= 2 && isEmail(email) && msgText.length > 0;
    msg.textContent = ok ? "Mesazhi është valid!" : "Plotësoni fushat e detyrueshme.";
  });
}

const track = document.querySelector(".slides");
const totalSlides = document.querySelectorAll(".slide").length;
const prev = document.getElementById("prevSlide");
const next = document.getElementById("nextSlide");

if (track && totalSlides && prev && next) {
  let i = 0;
  track.style.animation = "none";

  const go = (step) => {
    i = (i + step + totalSlides) % totalSlides;
    track.style.transform = `translateX(-${i * 25}%)`;
  };

  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
}