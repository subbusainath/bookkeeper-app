/**
 * Single R2 storage helper module.
 * All R2 interactions route through here (DRY principle).
 */

export async function uploadToR2(
  bucket: R2Bucket,
  key: string,
  body: ArrayBuffer | ReadableStream | string,
  contentType: string,
): Promise<void> {
  await bucket.put(key, body, {
    httpMetadata: { contentType },
  });
}

export async function getSignedDownloadUrl(
  bucket: R2Bucket,
  key: string,
  expirationSeconds = 3600,
): Promise<string> {
  const signedUrl = await (bucket as unknown as {
    createSignedUrl: (key: string, opts: { expiresIn: number }) => Promise<string>;
  }).createSignedUrl(key, { expiresIn: expirationSeconds });
  return signedUrl;
}

export async function deleteFromR2(bucket: R2Bucket, key: string): Promise<void> {
  await bucket.delete(key);
}

export async function objectExists(bucket: R2Bucket, key: string): Promise<boolean> {
  const obj = await bucket.head(key);
  return obj !== null;
}
