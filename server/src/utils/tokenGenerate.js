async function generateSecureToken(length = 32) {
  if (length < 16) {
    throw new Error("Token length should be at least 16 bytes for security");
  }

  try {
    // Generate cryptographically secure random bytes
    const randomBytes = new Uint8Array(length);
    crypto.getRandomValues(randomBytes);

    // Convert to hex string
    return Array.from(randomBytes)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  } catch (error) {
    throw new Error("Failed to generate secure token: " + error.message);
  }
}

export { generateSecureToken };

// Usage example:
// generateSecureToken(32).then(token => console.log(token));
