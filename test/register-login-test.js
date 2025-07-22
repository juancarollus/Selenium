const { Builder, By, until } = require('selenium-webdriver')
const assert = require('assert')
const { faker } = require('@faker-js/faker')
const fs = require('fs')
const el = require('../element/register-element')

const getBy = (driver, locator) => driver.findElement(By[locator.by](locator.value))

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

const generateFakePhone = () => {
  const len = Math.floor(Math.random() * 3) + 8
  return '08' + faker.string.numeric(len)
}

(async function registerAndLogin() {
  const driver = await new Builder().forBrowser('chrome').build()

  // Generate fake test data
  const fakeName = faker.person.fullName()
  const name = faker.person.firstName().toLowerCase()
  const randomNumber = Math.floor(Math.random() * 90 + 10)
  const fakeEmail = `santoz${name}${randomNumber}@yopmail.com`
  const fakePassword = faker.internet.password()
  const firstName = faker.person.firstName()
  const lastName = faker.person.lastName()
  const fakePhone = generateFakePhone()
  const fakeAddress = faker.location.streetAddress()
  const fakeCity = faker.location.city()
  const fakeZip = faker.location.zipCode()

  try {
    // Navigate to the website
    await driver.get('https://automationexercise.com')
    await driver.manage().window().maximize()
    await delay(2000)

    // Click "Signup / Login"
    await getBy(driver, el.signupLoginLink).click()

    // Assert: "New User Signup!"
    const newUserText = await getBy(driver, el.newUserSignupText).getText()
    assert.strictEqual(newUserText, 'New User Signup!')

    // Fill in name and email with valid data
    await getBy(driver, el.nameField).sendKeys(fakeName)
    await getBy(driver, el.emailSignupField).sendKeys(fakeEmail)
    await getBy(driver, el.signupButton).click()

    // Assert: "Enter Account Information"
    const accountInfo = await getBy(driver, el.accountInfoText).getText()
    assert.strictEqual(accountInfo, 'ENTER ACCOUNT INFORMATION')

    // Fill in Account Information
    await getBy(driver, el.genderMaleRadio).click()
    await getBy(driver, el.passwordField).sendKeys(fakePassword)
    await getBy(driver, el.daysSelect).sendKeys('10')
    await getBy(driver, el.monthsSelect).sendKeys('May')
    await getBy(driver, el.yearsSelect).sendKeys('1990')

    // Assert: "Address Information"
    const addressInfo = await getBy(driver, el.addressInfoText).getText()
    assert.strictEqual(addressInfo, 'ADDRESS INFORMATION')

    // Fill in Address Information
    await getBy(driver, el.firstName).sendKeys(firstName)
    await getBy(driver, el.lastName).sendKeys(lastName)
    await getBy(driver, el.address).sendKeys(fakeAddress)
    await getBy(driver, el.state).sendKeys('DIY')
    await getBy(driver, el.city).sendKeys(fakeCity)
    await getBy(driver, el.zipCode).sendKeys(fakeZip)
    await getBy(driver, el.mobileNumber).sendKeys(fakePhone)
    await delay(3000)

    // Submit the registration form
    await getBy(driver, el.createAccountButton).click()

    // Verify account creation success
    const successText = await driver.wait(
      until.elementLocated(By[el.accountCreatedText.by](el.accountCreatedText.value)), 10000
    ).then(el => el.getText())
    assert.strictEqual(successText, 'ACCOUNT CREATED!')

    // Continue after account creation
    await getBy(driver, el.continueButton).click()

    // Log out from the newly created account
    await getBy(driver, el.logoutLink).click()

    // Log back in using the same credentials
    await getBy(driver, el.signupLoginLink).click()

    // Assert: "Login to your account"
    const loginHeader = await getBy(driver, el.loginToYourAccountText).getText()
    assert.strictEqual(loginHeader, 'Login to your account')

    // Fill in login credentials
    await getBy(driver, el.emailLoginField).sendKeys(fakeEmail)
    await getBy(driver, el.passwordLoginField).sendKeys(fakePassword)
    await getBy(driver, el.loginButton).click()

    // Verify successful login by checking name
    const loginText = await driver.wait(
      until.elementLocated(By[el.loggedInText.by](el.loggedInText.value)), 10000
    ).then(el => el.getText())
    assert.ok(loginText.includes(fakeName.split(' ')[0]))
    await delay(5000)

    // save user data to a file
    const userData = {
      name: fakeName,
      email: fakeEmail,
      password: fakePassword
    }
    fs.writeFileSync('user-data.json', JSON.stringify(userData, null, 2))

    console.log('✅ Passed: Registration and Login successful')
    console.log('✅ User data saved to user-data.json')

  } catch (error) {
    console.error('❌ Test failed:', error)
  } finally {
    await driver.quit()
  }

})()
