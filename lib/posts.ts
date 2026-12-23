import type { PortableTextBlock } from "@portabletext/types";
import { draftMode } from "next/headers";
import { cache } from "react";
import { img, posts as staticPosts } from "@/lib/content";
import { getSanityClient } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import {
  allPostsQuery,
  allSlugsQuery,
  draftPostBySlugQuery,
  latestPostsQuery,
  postBySlugQuery,
} from "@/sanity/lib/queries";
import type { SanityImage, SanityPost, SanityPostListItem } from "@/sanity/lib/types";

const FALLBACK_IMAGE = img.aerial;

/**
 * Default for the optional "Background OG image" field. When an editor does
 * not upload a background/OG image for a post, this shared site image is used
 * automatically behind the article title and for social previews.
 */
export const ARTICLE_HERO_IMAGE = img.hero;
export const ARTICLE_HERO_IMAGE_ALT =
  "Jade River Resort by Defoy at dusk in snow, Pahalgam";

/**
 * Blog fetches are cached with the `post` tag so the Sanity webhook can bust
 * them instantly, but they also carry a short time window. Without the window
 * a published post (and a slug that 404'd before publication) stayed cached
 * until the next deploy whenever the webhook was missing or misconfigured.
 */
const POST_REVALIDATE_SECONDS = 60;

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  /** Display date, e.g. "12 October 2025". */
  date: string;
  /** ISO timestamp used for metadata and JSON-LD. */
  publishedAt: string;
  category: string;
  /** Normalised read time without the trailing "read", e.g. "4 min". */
  read: string;
  image: string;
  imageAlt: string;
  /** Background/OG image, falling back to ARTICLE_HERO_IMAGE when left empty. */
  heroImage: string;
  heroImageAlt: string;
  /** Legacy paragraph array for the static fallback posts. */
  body: string[] | null;
  /** Portable Text body for CMS posts. */
  portableBody: PortableTextBlock[] | null;
  quote?: string;
  author?: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    noIndex?: boolean;
    keywords?: string[];
    ogImage?: string;
  };
  related?: {
    slug: string;
    title: string;
    excerpt: string;
    image: string;
  }[];
};

function formatDate(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function normaliseRead(readTime?: string) {
  if (!readTime) return "4 min";
  return readTime.replace(/\s*read$/i, "").trim() || "4 min";
}

/**
 * The seeded main image for "A slow guide to Aru Valley" is the full
 * 1672×941 dusk shot, which no compression setting can keep under 100 KB.
 * When the post still references that exact asset, serve an equivalent,
 * re-encoded crop from /public instead. If the CMS swaps the image for a
 * different one, the guard stops matching and the CDN asset is used as-is.
 */
const LOCAL_MAIN_IMAGE_OVERRIDE: Record<string, string> = {
  "image-e2bd8b29b94e4ac7575b93f6b74c80dce793ac08-1672x941-webp":
    "/images/jade/post-aru-valley.avif",
};

function imageUrl(image?: SanityImage | null, width = 1200) {
  if (!image?.asset) return FALLBACK_IMAGE;
  const ref = image.asset?._ref;
  const override = ref ? LOCAL_MAIN_IMAGE_OVERRIDE[ref] : undefined;
  if (override && width >= 1200) return override;
  const builder = urlFor(image);
  if (!builder) return FALLBACK_IMAGE;
  return builder
    .width(width)
    .height(Math.round((width * 9) / 16))
    .fit("crop")
    .quality(55)
    .format("webp")
    .url();
}

function mapSanityPost(post: SanityPostListItem | SanityPost): BlogPost {
  const full = post as SanityPost;

  // The "Background OG image" is optional: use the uploaded photo if present,
  // otherwise fall back to the shared default automatically.
  const hero = full.heroImage?.asset ? full.heroImage : null;

  // The "Featured image" is both the blog tile and the first image inside the
  // article. If the body already opens with an image, swap that block's asset
  // for the featured asset; otherwise prepend the featured image above the body.
  const featuredBlock = post.mainImage?.asset
    ? {
        _type: "image",
        _key: "featured-cover",
        asset: post.mainImage.asset,
        alt: post.mainImage.alt || post.title,
        children: [],
      }
    : null;
  let portableBody = full.body ?? null;
  if (featuredBlock && Array.isArray(portableBody)) {
    const blocks = [...portableBody];
    if (blocks[0]?._type === "image") {
      blocks[0] = { ...featuredBlock, _key: blocks[0]._key || "featured-cover" };
    } else {
      blocks.unshift(featuredBlock);
    }
    portableBody = blocks;
  }

  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: formatDate(post.publishedAt),
    publishedAt: post.publishedAt,
    category: post.category?.title || "Blog",
    read: normaliseRead(post.readTime),
    image: imageUrl(post.mainImage),
    imageAlt: post.mainImage?.alt || post.title,
    heroImage: hero ? imageUrl(hero, 1400) : ARTICLE_HERO_IMAGE,
    heroImageAlt: hero?.alt || ARTICLE_HERO_IMAGE_ALT,
    body: null,
    portableBody,
    author: post.author?.name,
    seo: full.seo
      ? {
          metaTitle: full.seo.metaTitle,
          metaDescription: full.seo.metaDescription,
          canonicalUrl: full.seo.canonicalUrl,
          noIndex: full.seo.noIndex,
          keywords: [
            ...(full.seo.focusKeyword ? [full.seo.focusKeyword] : []),
            ...(full.seo.secondaryKeywords ?? []),
          ],
          ogImage: full.seo.ogImage?.asset
            ? (urlFor(full.seo.ogImage)?.width(1200).height(630).fit("crop").quality(55).url() ??
              undefined)
            : undefined,
        }
      : undefined,
    related: full.relatedPosts?.map((related) => ({
      slug: related.slug,
      title: related.title,
      excerpt: related.excerpt,
      image: imageUrl(related.mainImage, 800),
    })),
  };
}

function mapStaticPost(post: (typeof staticPosts)[number]): BlogPost {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    publishedAt: new Date(post.date).toISOString(),
    category: post.category,
    read: post.read,
    image: post.image,
    imageAlt: post.title,
    heroImage: ARTICLE_HERO_IMAGE,
    heroImageAlt: ARTICLE_HERO_IMAGE_ALT,
    body: post.body,
    portableBody: null,
    quote: post.quote,
  };
}

const staticBlogPosts = () => staticPosts.map(mapStaticPost);

/** All published blog posts, newest first. Falls back to static content without CMS credentials. */
export const getAllPosts = cache(async (): Promise<BlogPost[]> => {
  const client = getSanityClient();
  if (!client) return staticBlogPosts();

  try {
    const posts = await client.fetch<SanityPostListItem[]>(
      allPostsQuery,
      {},
      { next: { revalidate: POST_REVALIDATE_SECONDS, tags: ["post"] } },
    );
    return posts.map(mapSanityPost);
  } catch {
    return staticBlogPosts();
  }
});

/** Latest posts for the homepage teaser. */
export const getLatestPosts = cache(async (limit = 3): Promise<BlogPost[]> => {
  const client = getSanityClient();
  if (!client) return staticBlogPosts().slice(0, limit);

  try {
    const posts = await client.fetch<SanityPostListItem[]>(
      latestPostsQuery,
      { limit },
      { next: { revalidate: POST_REVALIDATE_SECONDS, tags: ["post"] } },
    );
    return posts.map(mapSanityPost);
  } catch {
    return staticBlogPosts().slice(0, limit);
  }
});

/** A single post, including drafts when Next.js draft mode is enabled. */
export const getPostBySlug = cache(async (slug: string): Promise<BlogPost | null> => {
  const { isEnabled } = await draftMode();
  const client = getSanityClient({ draft: isEnabled });
  if (!client) {
    return staticBlogPosts().find((post) => post.slug === slug) ?? null;
  }

  try {
    const post = await client.fetch<SanityPost>(
      isEnabled ? draftPostBySlugQuery : postBySlugQuery,
      { slug },
      isEnabled ? { cache: "no-store" } : { next: { revalidate: POST_REVALIDATE_SECONDS, tags: ["post"] } },
    );
    return post ? mapSanityPost(post) : null;
  } catch {
    return null;
  }
});

/** Slugs for `generateStaticParams`. */
export const getAllPostSlugs = cache(async (): Promise<string[]> => {
  const client = getSanityClient();
  if (!client) return staticPosts.map((post) => post.slug);

  try {
    const slugs = await client.fetch<{ slug: string }[]>(
      allSlugsQuery,
      {},
      { next: { revalidate: POST_REVALIDATE_SECONDS, tags: ["post"] } },
    );
    return slugs.map((item) => item.slug).filter(Boolean);
  } catch {
    return [];
  }
});
