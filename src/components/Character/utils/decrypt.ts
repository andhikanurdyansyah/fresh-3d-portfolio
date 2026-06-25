async function generateAESKey(password: string): Promise<CryptoKey> {
  if (!window.isSecureContext) {
    console.error(
      "[decrypt] window.isSecureContext = false. crypto.subtle is unavailable. " +
        "Open the site via https:// or http://localhost — not via raw IP/LAN."
    );
  }
  const passwordBuffer = new TextEncoder().encode(password);
  const hashedPassword = await crypto.subtle.digest("SHA-256", passwordBuffer);
  return crypto.subtle.importKey(
    "raw",
    hashedPassword.slice(0, 32),
    { name: "AES-CBC" },
    false,
    ["encrypt", "decrypt"]
  );
}

export const decryptFile = async (
  url: string,
  password: string
): Promise<ArrayBuffer> => {
  console.log("[decrypt] start", url, "secureContext=", window.isSecureContext);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`[decrypt] fetch failed ${response.status} ${url}`);
  }
  const encryptedData = await response.arrayBuffer();
  console.log("[decrypt] fetched bytes=", encryptedData.byteLength);
  const iv = new Uint8Array(encryptedData.slice(0, 16));
  const data = encryptedData.slice(16);
  const key = await generateAESKey(password);
  const out = await crypto.subtle.decrypt({ name: "AES-CBC", iv }, key, data);
  console.log("[decrypt] decrypted bytes=", out.byteLength);
  return out;
};
