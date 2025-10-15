function validateForm() {
    let isValid = true; 
  

    document.getElementById("firstNameError").textContent = "";
    document.getElementById("lastNameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("phoneNumberError").textContent = "";
    document.getElementById("ageError").textContent = "";
  

    let firstName = document.getElementById("firstName").value.trim();
    let lastName = document.getElementById("lastName").value.trim();
    let email = document.getElementById("email").value.trim();
    let phoneNumber = document.getElementById("phoneNumber").value.trim();
    let age = document.getElementById("age").value;
  
  

    if (firstName === "") {
      document.getElementById("firstNameError").textContent = "First Name is required";
      isValid = false;
    }
  

    if (lastName === "") {
      document.getElementById("lastNameError").textContent = "Last Name is required";
      isValid = false;
    }
  
  

    if (email === "") {
      document.getElementById("emailError").textContent = "Email is required";
      isValid = false;
    } else if (!isValidEmail(email)) {
      document.getElementById("emailError").textContent = "Invalid email format";
      isValid = false;
    }
  

      if (phoneNumber === "") {
      document.getElementById("phoneNumberError").textContent = "Phone Number is required";
      isValid = false;
      } else if (!isValidPhoneNumber(phoneNumber)) {
      document.getElementById("phoneNumberError").textContent = "Invalid Phone Number format. Use only numbers.";
      isValid = false;
      }
  

    if (age === "") {
      document.getElementById("ageError").textContent = "Age is required";
      isValid = false;
    } else if (isNaN(age) || age <= 0) {
      document.getElementById("ageError").textContent = "Age must be a positive number";
      isValid = false;
    }
  
    return isValid; 
  }
  
  
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  function isValidPhoneNumber(phoneNumber) {
    const phoneRegex = /^[0-9]+$/; //only numbers allowed
    return phoneRegex.test(phoneNumber);
  }
  
  
  