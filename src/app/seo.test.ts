import { metadata } from "./layout";
import robots from "./robots";
import sitemap from "./sitemap";

test("publishes canonical, social, and favicon metadata", () => {
  expect(metadata.metadataBase?.toString()).toBe("https://goal-make-a-clone-site-of.vercel.app/");
  expect(metadata.alternates?.canonical).toBe("/");
  expect(metadata.openGraph).toMatchObject({
    type: "website",
    url: "/",
    images: [{ url: "/media/og-candy.png", width: 1200, height: 630 }],
  });
  expect(metadata.twitter).toMatchObject({ card: "summary_large_image" });
  expect(metadata.icons).toMatchObject({ icon: "/media/favicon.png" });
});

test("allows indexing and lists the production homepage", () => {
  expect(robots()).toMatchObject({
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://goal-make-a-clone-site-of.vercel.app/sitemap.xml",
  });
  expect(sitemap()).toEqual([
    expect.objectContaining({ url: "https://goal-make-a-clone-site-of.vercel.app", priority: 1 }),
  ]);
});

