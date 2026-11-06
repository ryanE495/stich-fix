/**
 * Sends a Stitchworks Interiors quote request to Supabase, in the same order as
 * the mail-in form (src/lib/mail-in/submit.ts):
 *
 *   1. submit_upholstery_request(payload)  → { id, request_number }   the lead is saved here
 *   2. upload each photo to repair-photos/{id}/{slot}.jpg
 *   3. attach_repair_photo(...) for each upload that made it
 *
 * Only step 1 can fail the submission. Uses the public anon key only.
 */

import { compressPhoto } from '../mail-in/compress-photo';
import {
  SubmitError,
  classifyRpcError,
  createSupabase,
  withImageType,
  type SupabaseTarget,
} from '../mail-in/submit';
import { REQUEST_SUBMIT } from '../../config/mail-in-intake';

/** The table allows one photo per slot. Upholstery photos fill them in order. */
const PHOTO_SLOTS = ['full', 'damage', 'tag'] as const;
export const MAX_PHOTOS = PHOTO_SLOTS.length;

export interface UpholsteryPayload {
  contact_name: string;
  contact_phone: string;
  contact_email: string;
  project_type: string;
  message: string;
  website: string;
  form_elapsed_ms: number;
  client_submission_id: string;
}

export interface UpholsteryResult {
  requestNumber: string;
  photoFailures: number;
}

export async function submitUpholsteryRequest(
  target: SupabaseTarget | null,
  payload: UpholsteryPayload,
  photos: File[],
): Promise<UpholsteryResult> {
  if (!target) throw new SubmitError({ kind: 'unavailable' });

  let supabase: Awaited<ReturnType<typeof createSupabase>>;
  try {
    supabase = await createSupabase(target);
  } catch {
    throw new SubmitError({ kind: 'network' });
  }

  const { data, error, status } = await supabase.rpc('submit_upholstery_request', { payload });
  if (error) throw new SubmitError(classifyRpcError(error, status));
  const row = (Array.isArray(data) ? data[0] : data) as { id?: string; request_number?: string } | null;
  if (!row?.id || !row.request_number) throw new SubmitError({ kind: 'unavailable' });
  const requestId = row.id;

  const outcomes = await Promise.all(
    photos.slice(0, MAX_PHOTOS).map(async (photo, i) => {
      const slot = PHOTO_SLOTS[i];
      const path = `${requestId}/${slot}.jpg`;
      try {
        const file = withImageType(await compressPhoto(photo));
        const upload = await supabase.storage
          .from(REQUEST_SUBMIT.storageBucket)
          .upload(path, file, { contentType: file.type, upsert: false });
        // A retry after a lost response finds the photo already there; that's fine.
        if (upload.error && !/already exists|duplicate/i.test(upload.error.message ?? '')) {
          console.warn(`[upholstery] photo upload failed (${slot}):`, upload.error.message);
          return false;
        }
        const attach = await supabase.rpc('attach_repair_photo', {
          request_id: requestId,
          slot,
          storage_path: path,
        });
        if (attach.error) {
          console.warn(`[upholstery] photo attach failed (${slot}):`, attach.error.message);
          return false;
        }
        return true;
      } catch (err) {
        console.warn(`[upholstery] photo upload failed (${slot}):`, err instanceof Error ? err.message : err);
        return false;
      }
    }),
  );

  return {
    requestNumber: row.request_number,
    photoFailures: outcomes.filter((ok) => !ok).length,
  };
}
