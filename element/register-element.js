module.exports = {
  signupLoginLink: { by: 'linkText', value: 'Signup / Login' },
  nameField: { by: 'name', value: 'name' },
  emailSignupField: { by: 'css', value: 'input[data-qa="signup-email"]' },
  signupButton: { by: 'css', value: 'button[data-qa="signup-button"]' },

  newUserSignupText: { by: 'css', value: ".signup-form > h2" },
  accountInfoText: { by: 'css', value: ".login-form > .title > b" },
  addressInfoText: { by: 'css', value: "[action='/signup'] b" },
  loginToYourAccountText: { by: 'css', value: ".login-form > h2" },

  genderMaleRadio: { by: 'id', value: 'id_gender1' },
  passwordField: { by: 'id', value: 'password' },
  daysSelect: { by: 'id', value: 'days' },
  monthsSelect: { by: 'id', value: 'months' },
  yearsSelect: { by: 'id', value: 'years' },

  firstName: { by: 'id', value: 'first_name' },
  lastName: { by: 'id', value: 'last_name' },
  address: { by: 'id', value: 'address1' },
  state: { by: 'id', value: 'state' },
  city: { by: 'id', value: 'city' },
  zipCode: { by: 'id', value: 'zipcode' },
  mobileNumber: { by: 'id', value: 'mobile_number' },
  createAccountButton: { by: 'css', value: 'button[data-qa="create-account"]' },

  accountCreatedText: { by: 'css', value: 'h2[data-qa="account-created"]' },
  continueButton: { by: 'linkText', value: 'Continue' },
  logoutLink: { by: 'linkText', value: 'Logout' },

  emailLoginField: { by: 'name', value: 'email' },
  passwordLoginField: { by: 'name', value: 'password' },
  loginButton: { by: 'css', value: 'button[data-qa="login-button"]' },
  loggedInText: { by: 'xpath', value: "//li/a[contains(text(),'Logged in as')]" }
}
