import * as rejectedUsers from "../data/RejectMessage.js";

export function WrongLoginStatus(username, password) {
  // 🔐 Locked-out user
  if (
    username === rejectedUsers.lockedOutUser.username &&
    password === rejectedUsers.lockedOutUser.password
  ) {
    return rejectedUsers.REJECT_MESSAGES.lockedOutUser;
  }

  // ❌ Empty username
  if (!username) {
    return rejectedUsers.REJECT_MESSAGES.emptyUsername;
  }

  // ❌ Empty password
  if (!password) {
    return rejectedUsers.REJECT_MESSAGES.emptyPassword;
  }

  // ❌ Wrong credentials
  return rejectedUsers.REJECT_MESSAGES.wrongUser;
}
