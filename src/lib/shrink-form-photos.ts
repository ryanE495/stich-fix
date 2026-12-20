/**
 * Shrinks the photos chosen in a form's file inputs before it posts to Netlify
 * Forms, which rejects a whole submission over 8 MB. Used by the contact page
 * and the Interiors quote form.
 */
import { compressPhoto } from './mail-in/compress-photo';

/** Leaves room under Netlify's 8 MB limit for the rest of the form. */
export const MAX_PHOTO_BYTES = 7.5 * 1024 * 1024;

/** Swaps each chosen photo for a smaller copy. Keeps the original if that isn't possible. */
export async function shrinkFormPhotos(inputs: HTMLInputElement[]): Promise<void> {
  await Promise.all(
    inputs.map(async (input) => {
      const file = input.files?.[0];
      if (!file) return;
      const smaller = await compressPhoto(file);
      if (smaller === file) return;
      const transfer = new DataTransfer();
      transfer.items.add(smaller);
      input.files = transfer.files;
    }),
  );
}

export function formPhotoBytes(inputs: HTMLInputElement[]): number {
  return inputs.reduce((total, input) => total + (input.files?.[0]?.size ?? 0), 0);
}
