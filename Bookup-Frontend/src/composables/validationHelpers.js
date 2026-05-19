const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,}$/;
const phoneRegex = /^(070|071|072|075|076|077|078|079)\d{6}$/;

// Validation functions
export function validateName(name) {
    if (!name) {
      return 'Name is required.';
    }
    if (name.length < 4) {
      return 'Nmae must be at least 4 characters.';
    }

    if (name.length > 20) {
        return 'Name must be at max of 20 characters.';
      }
    return null;
  }


// Validation functions
export function validateEmail(email) {
  if (!email) {
    return 'Email is required.';
  }
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address.';
  }
  return null;
}

export function validatePhone(phone) {
  if (!phone) {
    return 'Phone is required.';
  }
  if (!phoneRegex.test(phone)) {
    return 'Please enter a valid phone number.';
  }
  return null;
}


export function validatePassword(password) {
    if (!password) {
      return 'Password is required.';
    }
    if (!passwordRegex.test(password)) {
        return 'Password must be at least 8 characters, include an uppercase letter and a symbol.';
      }
    if (password.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    return null;
  }

  export function validatePasswordConfirmation(password_confirmation, form) {
    if (!password_confirmation) return 'Confirmation is required.';
    if (password_confirmation !== form.password) return 'Passwords do not match.';
    return null;
  }