import * as Yup from 'yup';
import YupPassword from 'yup-password';
YupPassword(Yup);
import {isPossiblePhoneNumber} from 'libphonenumber-js/min';

export const EMAIL_REGEX = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;

const nameValidationSchema = Yup.string()
  .trim()
  .required('name is required')
  .min(5, 'name must contain 5 characters');
const addressValidationSchema = Yup.string().trim().max(40, 'address must contain 40 characters');

const cityValidationSchema = Yup.string().trim().max(15, 'city must contain 15 characters');

const countryValidationSchema = Yup.string().trim().max(15, 'country must contain 15 characters');

const pinValidationSchema = Yup.string()
  .required('Pin is required')
  .max(4, 'Pin should have maximum 4 characters')
  .min(4, 'Pin should have maximum 4 characters');

const emailValidationSchema = Yup.string()
  .trim()
  .email('Invalid email address')
  .required('Email is required');

const passwordValidationSchema = Yup.string()
  .min(8, 'Password must be at least 8 characters')
  .minWords(1, 'password must contain at least 1 letter')
  .minNumbers(1, 'password must contain at least 1 number')
  .minSymbols(1, 'password must contain at least 1 special character')
  .required('Password is required');

//   const phoneValidationSchema = Yup.string()
//   .required("Phone number is required")
//   .test("phone", "Phone number is invalid", (value) => {
//     try {
//       return isPossiblePhoneNumber(value)
//     } catch (e) {
//       return false
//     }
//   })

export const SIGNIN_VALIDATION_SCHEMA = Yup.object().shape({
  email: emailValidationSchema,
  password: passwordValidationSchema,
});

export const SIGNUP_VALIDATION_SCHEMA = Yup.object().shape({
  name: nameValidationSchema,
  email: emailValidationSchema,
  password: passwordValidationSchema,
  address: addressValidationSchema,
  city: cityValidationSchema,
  country: countryValidationSchema,
  pincode: pinValidationSchema,
});
