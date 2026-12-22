import type { LeadKind } from "@/lib/leads";

type Copy = {
  title: string;
  text: string;
  /** the button; the confirmation repeats its words */
  submit: string;
  done: string;
  next: string;
  /** label of the free text field; no field without it */
  message?: string;
  /** whether the form asks for an e-mail address */
  email?: "optional" | "required";
};

export const FORM: Record<LeadKind, Copy> = {
  visit: {
    title: "Book a visit",
    text: "We show you the show flats and the courtyard. A visit takes about 40 minutes and commits you to nothing.",
    submit: "Book a visit",
    done: "Your visit is requested",
    next: "We will call you within one working day to agree the time.",
    message: "When suits you? (optional)",
  },
  booking: {
    title: "Reserve for 3 days",
    text: "The reservation is free. We hold the home and its price for 3 days while you decide.",
    submit: "Reserve for 3 days",
    done: "Your reservation is requested",
    next: "We will call you within one working day to confirm it.",
  },
  callback: {
    title: "Request a call",
    text: "Leave your number and we will call you between 10:00 and 20:00, any day.",
    submit: "Request a call",
    done: "Your call is requested",
    next: "We will phone you between 10:00 and 20:00.",
  },
  request: {
    title: "Get mortgage offers",
    text: "One application goes to eight partner banks, and you see their offers side by side.",
    submit: "Get mortgage offers",
    done: "Your request is with our mortgage team",
    next: "They will call you within one working day and tell you which documents to prepare.",
    email: "optional",
  },
  question: {
    title: "Ask a question",
    text: "Write what you would like to know. We answer within one working day.",
    submit: "Send the question",
    done: "Your question is sent",
    next: "We will answer within one working day.",
    message: "Your question",
    email: "optional",
  },
  document: {
    title: "Ask for a document",
    text: "We e-mail it to you the same working day, and explain any part of it by phone if you wish.",
    submit: "Ask for the document",
    done: "Your request is sent",
    next: "We will e-mail the document the same working day.",
    email: "required",
  },
};
