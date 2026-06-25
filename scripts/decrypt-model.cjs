// Decrypt public/models/character.enc -> public/models/character.glb
// Mirrors src/components/Character/utils/decrypt.ts:
//   key = SHA-256(password).slice(0,32), AES-CBC, IV = first 16 bytes of file
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const PASSWORD = "MyCharacter12";
const inPath = path.join(__dirname, "..", "public", "models", "character.enc");
const outPath = path.join(__dirname, "..", "public", "models", "character.glb");

const buf = fs.readFileSync(inPath);
const iv = buf.subarray(0, 16);
const data = buf.subarray(16);
const key = crypto.createHash("sha256").update(PASSWORD).digest().subarray(0, 32);

const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
decipher.setAutoPadding(true);
const out = Buffer.concat([decipher.update(data), decipher.final()]);

const magic = out.subarray(0, 4).toString("ascii");
if (magic !== "glTF") {
  console.error("DECRYPT FAILED: magic =", JSON.stringify(magic));
  process.exit(1);
}
fs.writeFileSync(outPath, out);
console.log("OK glb bytes=", out.length, "magic=", magic, "->", outPath);
