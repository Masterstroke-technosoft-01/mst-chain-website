"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BrandButton } from "@/components/ui/Button";
import { useTheme } from "@/components/theme/ThemeProvider";

export interface HomeBlogPost {
  id: string | number;
  title: string;
  category: string;
  description: string;
  image: string;
  /** Article URL — defaults to the blog index. */
  href?: string;
  /** Optional card button label. */
  cta?: string;
}

/** Fallback cards, shown only if the CMS returns no posts. */
const BLOGS: HomeBlogPost[] = [
  {
    id: 1,
    category: "News",
    title: "Scaling PoSA Past 4,000+ TPS",
    description:
      "Parlia consensus optimizations deliver three-second block finality and ~0.001 MSTC predictable fees for production enterprise rails.",
    image: "/images/section-enterprise.jpg",
    cta: "Read News",
    href: "/enterprise",
  },
  {
    id: 2,
    category: "Engineering Blog",
    title: "Run Existing Logic On-Chain",
    description:
      "How teams anchor off-chain business computation onto MST Chain using Hardhat, Remix, MetaMask, and Truffle.",
    image: "/images/section-developers.jpg",
    cta: "Read Engineering",
    href: "/developer-hub",
  },
  {
    id: 3,
    category: "Product Blog",
    title: "Mobile & Social 1-Tap Onboarding",
    description:
      "Why mobile-number and social login onboarding removes wallet friction and unlocks mainstream consumer adoption.",
    image: "/images/section-architecture.jpg",
    cta: "Explore SARAL",
    href: "/developer-hub",
  },
  {
    id: 4,
    category: "Community",
    title: "Fractional Validator Economy",
    description:
      "Participate in transparent on-chain fractional node ownership and earn daily validation rewards without server overhead.",
    image: "/images/section-validators.jpg",
    cta: "Explore Validators",
    href: "/validator",
  },
  {
    id: 5,
    category: "Grants",
    title: "Ship on MST With Ecosystem Grants",
    description:
      "Access technical mentorship and ecosystem grants for teams shipping RWA, payments, digital identity, and AI applications.",
    image: "/images/resource-hub-burst.jpg",
    cta: "Explore Grants",
    href: "/grants",
  },
  {
    id: 6,
    category: "Events",
    title: "Meet MST Builders Worldwide",
    description:
      "Join MST Chain builder summits, regional hackathons, and ambassador chapters across developer campuses.",
    image: "/images/hero-alpenglow.jpg",
    cta: "Explore Events",
    href: "/All-events",
  },
];

function getCardCta(post: HomeBlogPost): string {
  if (post.cta) return post.cta;
  const c = post.category.toLowerCase();
  if (c.includes("news")) return "Read News";
  if (c.includes("engineering") || c.includes("develop")) return "Read Engineering";
  if (c.includes("product")) return "Explore Product";
  if (c.includes("community")) return "Explore Community";
  if (c.includes("grant")) return "Explore Grants";
  if (c.includes("event") || c.includes("hackathon") || c.includes("buildathon"))
    return "Explore Events";
  return "Read Article";
}

export function BlogSection({ posts }: { posts?: HomeBlogPost[] }) {
  const blogs = posts && posts.length > 0 ? posts : BLOGS;
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const syncLayout = () => {
      const nextVisible =
        window.innerWidth >= 1024 ? 4 : window.innerWidth >= 640 ? 2 : 1;
      setVisibleCount(nextVisible);
      setActiveIndex((prev) =>
        Math.min(prev, Math.max(0, blogs.length - nextVisible))
      );
    };

    syncLayout();
    window.addEventListener("resize", syncLayout);
    return () => window.removeEventListener("resize", syncLayout);
  }, [blogs.length]);

  const maxIndex = Math.max(0, blogs.length - visibleCount);

  return (
    <section
      aria-label="Blog and Community"
      className="relative z-40 w-full pt-20 pb-20 sm:pt-24 sm:pb-24 lg:pt-28 lg:pb-[calc(7rem+max(0px,calc((100vh-600px)/2)))] overflow-hidden"
      style={{
        background: isLight
          ? "linear-gradient(180deg, #F7F6F2 0%, #FFFFFF 50%, #F7F6F2 100%)"
          : "radial-gradient(ellipse 75% 60% at 50% 45%, rgba(30, 41, 59, 0.42) 0%, rgba(10, 12, 18, 0.85) 55%, #000000 100%)",
      }}
    >
      <div className="relative z-10 editorial-container flex flex-col gap-10">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h2 className="text-[32px] sm:text-[42px] lg:text-[48px] font-black uppercase leading-[1.06] tracking-[-0.025em] text-[#111318] dark:text-[#ffffff]">
              Blog &amp; <span className="text-[#e22b35]">Community</span>
            </h2>
            <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.6] max-w-[460px] text-[#4B5563] dark:text-[#9AA3A6]">
              News, Technical Deep-Dives, Grants, And Community Updates From MST
              Chain.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                disabled={activeIndex === 0}
                aria-label="Previous cards"
                className="w-10 h-10 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#141518] text-[#111318] dark:text-[#ffffff] hover:border-[#e22b35] hover:bg-[#e22b35] hover:text-white disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => Math.min(maxIndex, prev + 1))
                }
                disabled={activeIndex >= maxIndex}
                aria-label="Next cards"
                className="w-10 h-10 rounded-full border border-black/15 dark:border-white/15 bg-white dark:bg-[#141518] text-[#111318] dark:text-[#ffffff] hover:border-[#e22b35] hover:bg-[#e22b35] hover:text-white disabled:opacity-30 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <BrandButton href="/blogs" tone="light" size="compact">
              View All
            </BrandButton>
          </div>
        </div>

        {/* Horizontal Carousel Viewport */}
        <div className="relative overflow-hidden">
          <div
            className="flex gap-[24px] [--card-w:100%] sm:[--card-w:calc((100%-24px)/2)] lg:[--card-w:calc((100%-96px)/4.45)] [--step:calc(var(--card-w)+24px)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(calc(-${activeIndex} * var(--step)))`,
            }}
          >
            {blogs.map((blog, idx) => {
              const isPeekingRight = idx >= activeIndex + visibleCount;

              return (
                <Link
                  key={blog.id}
                  href={blog.href ?? "/blogs"}
                  className={`group shrink-0 w-[var(--card-w)] rounded-[18px] border overflow-hidden flex flex-col justify-between transition-all duration-500 hover:-translate-y-1.5 bg-[#FFFFFF] dark:bg-[#111318] border-black/10 dark:border-white/10 shadow-[0_8px_28px_rgba(15,23,42,0.06)] dark:shadow-[0_14px_36px_rgba(0,0,0,0.45)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.12)] dark:hover:shadow-[0_14px_36px_rgba(0,0,0,0.65)] hover:border-[#e22b35]/40 dark:hover:border-[#e22b35]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e22b35] ${
                    isPeekingRight
                      ? "lg:blur-[1.5px] lg:opacity-85 lg:pointer-events-none"
                      : ""
                  }`}
                >
                  <div className="relative h-[190px] w-full overflow-hidden bg-[#181B22]">
                    {blog.image && (
                      <img
                        src={blog.image}
                        alt={blog.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    )}
                  </div>

                  <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-5">
                    <div>
                      <span className="inline-block text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#e22b35] mb-1.5">
                        {blog.category}
                      </span>
                      <h3 className="text-[18px] font-bold leading-[1.25] tracking-[-0.015em] text-[#111318] dark:text-[#ffffff] line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-[1.6] text-[#4B5563] dark:text-[#9CA3AF] line-clamp-3">
                        {blog.description}
                      </p>
                    </div>

                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12px] font-medium transition-colors duration-300 bg-[#F3F4F6] dark:bg-white/[0.08] text-[#111318] dark:text-[#ffffff] border border-transparent dark:border-white/10 group-hover:bg-[#e22b35] group-hover:text-[#ffffff] group-hover:border-[#e22b35]">
                        {getCardCta(blog)}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {activeIndex < maxIndex && (
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[110px] z-20 backdrop-blur-[1.5px]"
              style={{
                background: isLight
                  ? "linear-gradient(90deg, rgba(247,246,242,0) 0%, rgba(247,246,242,0.42) 70%, rgba(247,246,242,0.75) 100%)"
                  : "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(5,6,9,0.42) 70%, rgba(5,6,9,0.75) 100%)",
                maskImage: "linear-gradient(to left, black 35%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to left, black 35%, transparent 100%)",
              }}
            />
          )}
        </div>
      </div>
    </section>
  );
}

export default BlogSection;
