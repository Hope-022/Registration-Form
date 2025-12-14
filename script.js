
// Full Name
const fullName = prompt("Enter your full name:");

if (!fullName || fullName.trim().split(" ").length < 2) {
  alert("Full Name must contain at least two words.");
} else {

  // Email
  const email = prompt("Enter your email address:");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    alert("Invalid email format.");
  } else {

    // Password
    const password = prompt(
      "Enter your password:\nMust be at least 8 characters,\ninclude one uppercase letter,\none number, and one special character."
    );
    const passwordRegex = /^(?=.[A-Z])(?=.\d)(?=.*[\W_]).{8,}$/;

    if (!passwordRegex.test(password)) {
      alert("Password does not meet the required format.");
    } else {

      // Confirm Password
      const confirmPassword = prompt("Confirm your password:");

      if (password !== confirmPassword) {
        alert("Passwords do not match.");
      } else {

        // Age
        const age = prompt("Enter your age:");

        if (age < 18) {
          alert("You must be 18 years or older.");
        } else {
          alert("Registration successful!");
        }

      }
    }
  }
}