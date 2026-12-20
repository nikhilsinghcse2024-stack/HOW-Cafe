import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';
import { MENU_CATEGORIES } from '../data/menu';
import { useApp } from '../context/AppContext';

export const SEOHead: React.FC = () => {
  const { menuItems, route } = useApp();

  useEffect(() => {
    const title =
      route.page === 'menu'
        ? `Full Pure Veg Menu – ${siteConfig.brandName}, Kamla Nagar, Agra`
        : route.page === 'admin'
        ? `Admin Dashboard – ${siteConfig.brandName}`
        : route.page === 'privacy'
        ? `Privacy Policy – ${siteConfig.brandName}`
        : route.page === 'terms'
        ? `Terms of Service – ${siteConfig.brandName}`
        : route.page === 'refund'
        ? `Refund Policy – ${siteConfig.brandName}`
        : siteConfig.seo.defaultTitle;

    document.title = title;

    const existing = document.getElementById('howcafe-jsonld');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'howcafe-jsonld';
    script.type = 'application/ld+json';

    const cafeSchema = {
      '@context': 'https://schema.org',
      '@type': 'CafeOrCoffeeShop',
      name: siteConfig.brandName,
      description: siteConfig.seo.defaultDescription,
      url: typeof window !== 'undefined' ? window.location.origin : siteConfig.seo.siteUrl,
      telephone: '+91-97610-22187',
      servesCuisine: ['Vegetarian', 'Cafe', 'Fast Food', 'Italian', 'Chinese', 'Beverages'],
      priceRange: siteConfig.priceRangeSchema,
      openingHours: siteConfig.hours.schemaHours,
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteConfig.contact.addressLine1,
        addressLocality: 'Kamla Nagar, Agra',
        addressRegion: 'Uttar Pradesh',
        postalCode: '282005',
        addressCountry: 'IN',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: siteConfig.contact.geo.latitude,
        longitude: siteConfig.contact.geo.longitude,
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(siteConfig.rating.ratingValue),
        reviewCount: String(siteConfig.rating.reviewCount),
        bestRating: '5',
        worstRating: '1',
      },
      hasMenu: {
        '@type': 'Menu',
        name: 'HOW Cafe Pure Veg Menu',
        hasMenuSection: MENU_CATEGORIES.map((cat) => ({
          '@type': 'MenuSection',
          name: cat.name,
          hasMenuItem: menuItems
            .filter((i) => i.category === cat.id)
            .map((item) => ({
              '@type': 'MenuItem',
              name: item.name,
              description: item.description,
              suitableForDiet: 'https://schema.org/VegetarianDiet',
              offers: {
                '@type': 'Offer',
                price: String(item.price),
                priceCurrency: 'INR',
              },
            })),
        })),
      },
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.seo.siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Menu', item: `${siteConfig.seo.siteUrl}/#menu` },
        { '@type': 'ListItem', position: 3, name: 'Order', item: `${siteConfig.seo.siteUrl}/#order` },
        { '@type': 'ListItem', position: 4, name: 'Reserve', item: `${siteConfig.seo.siteUrl}/#reserve` },
      ],
    };

    script.textContent = JSON.stringify([cafeSchema, breadcrumbSchema]);
    document.head.appendChild(script);
  }, [menuItems, route.page]);

  return null;
};
