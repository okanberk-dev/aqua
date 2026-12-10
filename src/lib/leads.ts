export type LeadKind = "register" | "callback" | "request" | "booking" | "advice" | "question";

export type Lead = {
  kind: LeadKind;
  name: string;
  phone: string;
  email?: string;
  timezone?: string;
  context?: string;
};

/**
 * Where form submissions go. Right now leads are only kept in the browser
 * console – connect this to your CRM / email service / API route.
 */
export async function submitLead(lead: Lead): Promise<void> {
  await new Promise((r) => setTimeout(r, 600));
  console.info("[AQUA] new lead", lead);
}
