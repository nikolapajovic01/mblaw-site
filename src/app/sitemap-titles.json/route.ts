import { locales, defaultLocale } from "@/i18n/config";
import { localePath } from "@/lib/seo";
import { practiceAreas, practiceMenuGroups } from "@/data/practice-areas";
import { getPublishedAttorneys } from "@/data/team";
import { getInsights } from "@/data/insights";

// Page titles for public/sitemap.js, which shows /sitemap.xml as a readable page in a
// browser. Keyed by path ("/sr/oblasti-rada/radno-pravo"), so the viewer can show
// "Građansko pravo" instead of a title guessed from the slug. Crawlers never ask for it.
// Built per request, like the sitemap, so new articles appear right away.
export const dynamic = "force-dynamic";

export async function GET() {
  const titles: Record<string, string> = {};

  for (const group of practiceMenuGroups) {
    titles[localePath(defaultLocale, `/oblasti-rada/${group.slug}`)] = group.title;
  }
  for (const area of practiceAreas) {
    titles[localePath(defaultLocale, `/oblasti-rada/${area.slug}`)] = area.title;
  }
  for (const attorney of getPublishedAttorneys()) {
    titles[localePath(defaultLocale, `/tim/${attorney.slug}`)] = attorney.name;
  }

  const postsByLocale = await Promise.all(locales.map((locale) => getInsights(locale)));
  locales.forEach((locale, index) => {
    for (const post of postsByLocale[index]) {
      titles[localePath(locale, `/blog/${post.slug}`)] = post.title;
    }
  });

  return Response.json(titles);
}
