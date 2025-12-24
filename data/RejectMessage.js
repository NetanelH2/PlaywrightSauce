import {ACCEPTED_USERS} from './AcceptedUsers.js'

export const lockedOutUser = {
  username: 'locked_out_user',
  password: ACCEPTED_USERS.password,
}

export const errorLocator = '[data-test="error"]'

export const REJECT_MESSAGES = {
  lockedOutUser: 'Epic sadface: Sorry, this user has been locked out.',
  emptyUsername: 'Epic sadface: Username is required',
  emptyPassword: 'Epic sadface: Password is required',
  wrongUser:
    'Epic sadface: Username and password do not match any user in this service',
}
