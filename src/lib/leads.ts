export type LeadKind = "visit" | "booking" | "callback" | "request" | "question" | "document";

export type Lead = {
  kind: LeadKind;
  name: string;
  phone: string;
  email?: string;
  message?: string;
  context?: string;
};

/**
 * Where form submissions go. Right now leads are only written to the browser
 * console: connect this to your CRM, e-mail service or an API route.
 */
export async function submitLead(lead: Lead): Promise<void> {
  await new Promise((r) => setTimeout(r, 600));
  console.info("[AQUA] new lead", lead);
}
