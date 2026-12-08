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
