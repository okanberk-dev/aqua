"use client";

import { createIdStore } from "./store";

/** up to 4 apartments side by side on /compare */
export const useCompare = createIdStore("aqua:compare", 4);
