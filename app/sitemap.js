export default async function sitemap() {
  const baseUrl = "https://hurricanefoodpackaging.co.ke";

  const pages = ['', '/shop', '/about'];

  return pages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: path === '' ? 1.0 : 0.8,
  }));
}