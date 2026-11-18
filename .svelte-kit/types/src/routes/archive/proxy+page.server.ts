// @ts-nocheck
// The old site's archive page. Every story is on the home page now.
import { redirect } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";

export const load = () => redirect(308, "/");
;null as any as PageServerLoad;