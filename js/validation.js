const registerForm = document.getElementById("registerForm");

function setError(element, message) {
  if (element) element.textContent = message;
}

function setFieldState(input, errorElement, message) {
  setError(errorElement, message);

  if (!input) return;

  if (message) {
    input.classList.add("is-invalid");
    input.setAttribute("aria-invalid", "true");
  } else {
    input.classList.remove("is-invalid");
    input.setAttribute("aria-invalid", "false");
  }
}

function setFormStatus(element, message, type) {
  if (!element) return;

  element.textContent = message;
  element.classList.remove("is-error", "is-success");

  if (type) {
    element.classList.add(type);
  }
}

function isValidEmail(email) {
  const value = email.trim();
  const atIndex = value.indexOf("@");

  return (
    atIndex > 0 &&
    atIndex === value.lastIndexOf("@") &&
    atIndex < value.length - 1 &&
    !value.includes(" ")
  );
}

function isValidDate(value) {
  if (!value) return false;

  const selectedDate = new Date(`${value}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return !Number.isNaN(selectedDate.getTime()) && selectedDate <= today;
}

if (registerForm) {
  const username = document.getElementById("username");
  const email = document.getElementById("email");
  const dob = document.getElementById("dob");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirm");
  const agree = document.getElementById("agree");
  const genderInputs = document.querySelectorAll('input[name="gender"]');
  const submitButton = registerForm.querySelector('button[type="submit"]');
  const formStatus = document.getElementById("formStatus");

  const errors = {
    username: document.getElementById("userError"),
    email: document.getElementById("emailError"),
    dob: document.getElementById("dobError"),
    gender: document.getElementById("genderError"),
    password: document.getElementById("passError"),
    confirm: document.getElementById("confirmError"),
    agree: document.getElementById("agreeError")
  };

  const clearStatus = () => setFormStatus(formStatus, "", "");

  const wireField = (input, errorElement) => {
    if (!input) return;

    input.addEventListener("input", () => {
      setFieldState(input, errorElement, "");
      clearStatus();
    });
  };

  wireField(username, errors.username);
  wireField(email, errors.email);
  wireField(dob, errors.dob);
  wireField(password, errors.password);
  wireField(confirmPassword, errors.confirm);

  genderInputs.forEach((radio) => {
    radio.addEventListener("change", () => {
      setError(errors.gender, "");
      clearStatus();
    });
  });

  if (agree) {
    agree.addEventListener("change", () => {
      setError(errors.agree, "");
      clearStatus();
    });
  }

  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const selectedGender = document.querySelector('input[name="gender"]:checked');

    Object.values(errors).forEach((error) => setError(error, ""));
    setFormStatus(formStatus, "", "");
    registerForm.classList.remove("has-errors");

    let isValid = true;

    if (!username || username.value.trim().length < 3) {
      setFieldState(
        username,
        errors.username,
        "Username must be at least 3 characters long."
      );
      isValid = false;
    } else {
      setFieldState(username, errors.username, "");
    }

    if (!email || !isValidEmail(email.value)) {
      setFieldState(
        email,
        errors.email,
        "Email must contain @ and cannot include spaces."
      );
      isValid = false;
    } else {
      setFieldState(email, errors.email, "");
    }

    if (!dob || !isValidDate(dob.value)) {
      setFieldState(dob, errors.dob, "Enter a valid date of birth.");
      isValid = false;
    } else {
      setFieldState(dob, errors.dob, "");
    }

    if (!selectedGender) {
      setError(errors.gender, "Select your gender first.");
      isValid = false;
    }

    if (!password || password.value.length < 6) {
      setFieldState(
        password,
        errors.password,
        "Password must be at least 6 characters long."
      );
      isValid = false;
    } else {
      setFieldState(password, errors.password, "");
    }

    if (!confirmPassword || !password || confirmPassword.value !== password.value) {
      setFieldState(
        confirmPassword,
        errors.confirm,
        "Confirm password does not match."
      );
      isValid = false;
    } else {
      setFieldState(confirmPassword, errors.confirm, "");
    }

    if (!agree || !agree.checked) {
      setError(errors.agree, "You must agree to the terms and conditions.");
      isValid = false;
    }

    if (!isValid) {
      setFormStatus(
        formStatus,
        "Please fix the highlighted fields before registering.",
        "is-error"
      );
      registerForm.classList.add("has-errors");
      return;
    }

    setFormStatus(
      formStatus,
      "Register successful. Redirecting to home page...",
      "is-success"
    );

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Registered";
    }

    setTimeout(() => {
      registerForm.reset();
      window.location.href = "index.html";
    }, 900);
  });
}