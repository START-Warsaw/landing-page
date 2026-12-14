"use server";

// Google Form submission details
const GOOGLE_FORM_ACTION =
  "https://docs.google.com/forms/d/1B70_w1z12QHHePA84c2Ug0306psx9xxQZAWTcI8zrw4/formResponse";
const EMAIL_ENTRY_ID = "entry.366340186";

export async function joinWaitlist(
  _prev: { success: boolean; error?: string } | null,
  formData: FormData
): Promise<{ success: boolean; error?: string }> {
  const email = (formData.get("email") as string | null)?.trim().toLowerCase();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const failed = { success: false, error: "Something went wrong. Please try again in a moment." };

  try {
    const body = new URLSearchParams();
    body.set(EMAIL_ENTRY_ID, email);

    const res = await fetch(GOOGLE_FORM_ACTION, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      redirect: "manual",
      signal: AbortSignal.timeout(8000),
    });
    // Google Forms answers 200 (or a 3xx redirect to its confirmation page) when the response is recorded.
    if (res.status >= 400) {
      console.error("Waitlist submission rejected", res.status);
      return failed;
    }
  } catch (err) {
    console.error("Waitlist submission failed", err);
    return failed;
  }

  return { success: true };
}
