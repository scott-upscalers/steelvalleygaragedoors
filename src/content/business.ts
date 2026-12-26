/**
 * Business facts, copied from business-info.md. Components read them from here
 * and never hard-code them.
 */
export const BUSINESS = {
  name: "Steel Valley Garage Door Service LLC",
  /** Used by the footer wordmark and wherever the full name would be too long. */
  shortName: "Steel Valley",
  category: "Garage Door Service, Repair & Installation",
  siteUrl: "https://steelvalleygaragedoors.com",
  phone: { display: "330-459-6522", href: "tel:+13304596522", e164: "+13304596522" },
  altPhone: { display: "234-367-9355", href: "tel:+12343679355", e164: "+12343679355" },
  email: "Steelvalleygds@yahoo.com",
  address: { street: "1630 Everett Ave.", city: "Youngstown", region: "OH", regionName: "Ohio", postalCode: "44514" },
  hours: {
    emergency: "24/7 emergency service",
    regular: "Monday to Saturday",
    sunday: "Sunday by special appointment",
  },
  yearsOfExperience: 30,
  serviceRadius: { miles: 60, center: "Akron, Ohio", latitude: 41.0814, longitude: -81.519 },
  promise:
    "We treat every customer like family and friends. We believe in providing fair, upfront, and honest pricing with reliable garage door services.",
  mascot: "Rollie",
  googleBusinessUrl:
    "https://www.google.com/maps/place/Steel+Valley+Garage+Door+Service/data=!4m2!3m1!1s0x0:0x92656b68860c2c99?sa=X&ved=1t:2428&hl=en&ictx=111",
} as const;

export const FULL_ADDRESS = `${BUSINESS.address.street}, ${BUSINESS.address.city}, ${BUSINESS.address.regionName} ${BUSINESS.address.postalCode}`;

export const AGENCY = { name: "Upscalers", url: "https://upscalers.us" } as const;
