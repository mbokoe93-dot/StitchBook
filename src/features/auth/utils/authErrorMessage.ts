const firebaseErrorMessages: Record<string, string> = {
  "auth/email-already-in-use": "An account already exists for this email.",
  "auth/invalid-credential": "The email or password is incorrect.",
  "auth/invalid-email": "Enter a valid email address.",
  "auth/network-request-failed":
    "Could not reach Firebase. Check your internet connection and try again.",
  "auth/operation-not-allowed":
    "Email and password sign-in is not enabled in Firebase Console.",
  "auth/too-many-requests":
    "Too many attempts. Wait a little while and try again.",
  "auth/user-disabled": "This account has been disabled.",
  "auth/user-not-found": "No account was found for this email.",
  "auth/weak-password": "Choose a stronger password and try again.",
  "auth/wrong-password": "The email or password is incorrect.",
  "permission-denied":
    "Firebase denied access to the profile. Check your Firestore rules.",
};

export function getAuthErrorMessage(error: unknown): string {
  if (typeof error === "object" && error !== null && "code" in error) {
    const code = error.code;
    if (typeof code === "string" && firebaseErrorMessages[code]) {
      return firebaseErrorMessages[code];
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}
