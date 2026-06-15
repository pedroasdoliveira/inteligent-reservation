import { z } from "zod";
import { ValidationError } from "@/shared/domain/errors";

export const createBookingInputSchema = z.object({
  clientId: z.string().min(1, "clientId is required"),
  providerId: z.string().min(1, "providerId is required"),
  startAt: z.coerce.date(),
  endAt: z.coerce.date(),
  notes: z.string().optional().nullable(),
});

export type CreateBookingInput = z.infer<typeof createBookingInputSchema>;

export function parseCreateBookingInput(
  input: unknown,
): CreateBookingInput {
  const result = createBookingInputSchema.safeParse(input);
  if (!result.success) {
    const message = result.error.issues.map((i) => i.message).join("; ");
    throw new ValidationError(message);
  }
  return result.data;
}
