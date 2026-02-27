const allowedMime = new Set(["image/png", "image/jpeg", "image/webp"]);

export async function validateImage(file: File) {
  if (!allowedMime.has(file.type) || file.size > 3 * 1024 * 1024) {
    throw new Error("Invalid file type or size");
  }

  const buf = Buffer.from(await file.arrayBuffer());
  const signature = buf.subarray(0, 12).toString("hex");

  const isPng = signature.startsWith("89504e47");
  const isJpg = signature.startsWith("ffd8ff");
  const isWebp = buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP";

  if (!(isPng || isJpg || isWebp)) throw new Error("Magic byte validation failed");
}
