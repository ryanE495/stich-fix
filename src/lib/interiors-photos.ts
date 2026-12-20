/**
 * The portfolio jobs the Interiors pages show, until there are photos shot for
 * this line: the leather rolled arm up front, the chair and stools elsewhere.
 * Looked up by slug prefix so a small title edit in the admin app doesn't lose them.
 * A job that's missing or unpublished comes back null and the page shows a
 * labeled placeholder instead.
 */
import { fetchPublishedPortfolio, portfolioTown, withSlugs } from './portfolio';

export interface InteriorsJob {
  before: string | null;
  after: string | null;
  href: string;
  title: string;
  description: string | null;
  town: string | null;
}

export async function fetchInteriorsJobs(): Promise<{
  leatherArm: InteriorsJob | null;
  chair: InteriorsJob | null;
  stools: InteriorsJob | null;
}> {
  const items = withSlugs(await fetchPublishedPortfolio());
  const find = (prefix: string): InteriorsJob | null => {
    const item = items.find((i) => i.slug.startsWith(prefix));
    if (!item) {
      console.warn(`[interiors] no published portfolio job found for "${prefix}"`);
      return null;
    }
    return {
      before: item.before_image_url,
      after: item.after_image_url,
      href: `/portfolio/${item.slug}/`,
      title: item.title,
      description: item.description,
      town: portfolioTown(item),
    };
  };
  return { leatherArm: find('leather-rolled-arm'), chair: find('antique-chair'), stools: find('stool-covers') };
}

export const INTERIORS_ALT = {
  leatherArm: 'Leather rolled arm after re-covering, with brass nailhead trim',
  chair: 'Antique chair after reupholstery, with a new seat, foam and welt cord',
  chairBefore: 'Antique chair before reupholstery, with a torn seat',
  stools: 'Round stool cushion after rebuilding, with boxing, top stitching and new foam',
  stoolsBefore: 'Round stool cushion and its stool base in the shop',
};
