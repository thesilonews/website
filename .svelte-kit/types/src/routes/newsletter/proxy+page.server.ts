// @ts-nocheck
// The old site's newsletter page. The sign-up is at the bottom of the home page now.
import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load = () => redirect(308, "/#newsletter");
;null as any as PageServerLoad;