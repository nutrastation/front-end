export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.nutrastation.co'
).replace(/\/+$/, '');

export const STORE_CONTACT = {
  address:
    '2nd floor, Shaaf Arcade, opp. Birds Aviary, Sector C, Bahria Enclave Islamabad',
  phoneDisplay: '+92325 8960036',
  phoneHref: 'tel:+923258960036',
  email: 'sales@nutrastation.co',
  emailHref: 'mailto:sales@nutrastation.co',
} as const;

export const FREE_DELIVERY_COPY = {
  short: 'Free delivery on orders Rs. 1,999+',
  banner:
    'Free delivery on orders Rs. 1,999+ · Buy 4 products, get 1 free · Cash on Delivery across Pakistan',
  detail:
    'Free delivery on orders Rs. 1,999+ (Rs. 250 flat delivery below Rs. 1,999) · 2–5 working days nationwide.',
} as const;

export const STORE_SOCIALS = [
  {
    name: 'Instagram',
    label: 'Instagram (@nutrastation.co)',
    handle: '@nutrastation.co',
    url: 'https://www.instagram.com/nutrastation.co/',
  },
  {
    name: 'Facebook',
    label: 'Facebook (Nutra Station)',
    handle: 'Nutra Station',
    url: 'https://www.facebook.com/profile.php?id=61583178764997',
  },
  {
    name: 'YouTube',
    label: 'YouTube (@nutrastation-co)',
    handle: '@nutrastation-co',
    url: 'https://www.youtube.com/@nutrastation-co',
  },
  {
    name: 'TikTok',
    label: 'TikTok (@nutrastation.co)',
    handle: '@nutrastation.co',
    url: 'https://www.tiktok.com/@nutrastation.co',
  },
  {
    name: 'Daraz',
    label: 'Daraz Store (NutraStation)',
    handle: 'NutraStation on Daraz',
    url: 'https://www.daraz.pk/shop/mjtfu87a/',
  },
] as const;

export const STORE_SAME_AS: string[] = STORE_SOCIALS.map((s) => s.url);
