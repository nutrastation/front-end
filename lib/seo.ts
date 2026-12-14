export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductSeoConfig {
  title: string;
  description: string;
  h1: string;
  urduName: string;
  intro: string;
  imageAlts: string[];
  faqs: ProductFaqItem[];
}

export const PRODUCT_SEO: Record<string, ProductSeoConfig> = {
  'beetroot-powder': {
    title:
      'Beetroot Powder 100g (Chukandar Powder) Price in Pakistan — Rs. 799 | NutraStation',
    description:
      'Buy Beetroot Powder 100g (Chukandar Powder) online in Pakistan for Rs. 799. Cash on Delivery nationwide, how to use in water or smoothies + honest customer reviews.',
    h1: 'Beetroot Powder (Chukandar Powder)',
    urduName: 'Chukandar Powder',
    intro:
      'Order pure organic Beetroot Powder (Chukandar Powder) 100g online in Pakistan for Rs. 799 with nationwide Cash on Delivery in 2–5 working days and free delivery on orders Rs 1,999+.',
    imageAlts: [
      'NutraStation Beetroot Powder 100g Chukandar Powder organic superfood in Pakistan',
      'Pure dehydrated Beetroot Powder Chukandar smoothie mix lifestyle view NutraStation',
    ],
    faqs: [
      {
        question: 'What is the Beetroot Powder 100g (Chukandar Powder) price in Pakistan?',
        answer:
          'NutraStation Organic Beetroot Powder (100g pouch) is priced at Rs. 799 in Pakistan (original price Rs. 999). You can also save by pairing it inside The Everyday Energy Pack (Rs. 1,499) or 5 Roots of Wellness box (Rs. 1,999).',
      },
      {
        question: 'How do I use Beetroot Powder daily?',
        answer:
          'Mix 1 teaspoon (around 3–5g) of Beetroot Powder into a glass of plain water, fresh juice, yogurt, or a morning smoothie once a day, ideally 30 minutes before exercise or breakfast.',
      },
      {
        question: 'What does organic Chukandar Powder taste like?',
        answer:
          'It has a naturally mild, sweet, earthy beetroot flavour with no added sugar, artificial colours, or preservatives. Mixing it with lemon water, apple juice, or milk makes it smooth and refreshing.',
      },
      {
        question: 'Is Beetroot Powder safe for everyone?',
        answer:
          'Our Beetroot Powder is 100% pure dehydrated beetroot with zero fillers. However, please consult your doctor first if you are pregnant, breastfeeding, prone to kidney stones, or taking blood pressure or blood-thinning medication.',
      },
      {
        question: 'How does delivery and Cash on Delivery (COD) work across Pakistan?',
        answer:
          'We deliver nationwide to Karachi, Lahore, Islamabad, Rawalpindi, and all cities across Pakistan in 2–5 working days via Cash on Delivery. Free delivery on orders Rs 1,999+ (Rs 250 flat delivery below Rs 1,999).',
      },
      {
        question: 'How should I store Beetroot Powder and what is the shelf life?',
        answer:
          'Keep the zip-lock sealed tightly in a cool, dry cabinet away from moisture and direct sunlight. Avoid using a wet spoon. Stored properly, it stays fresh for 12–18 months from the batch packing date printed on the pack.',
      },
    ],
  },
  'moringa-capsules': {
    title:
      'Moringa Capsules 50 (Sohanjna) Price in Pakistan — Rs. 699 | NutraStation',
    description:
      'Buy Moringa Capsules 50 (Sohanjna) online in Pakistan for Rs. 699. 50 vegetarian capsules, COD nationwide, daily dosage how to use + honest customer reviews.',
    h1: 'Moringa Powder Capsules (Sohanjna)',
    urduName: 'Sohanjna',
    intro:
      'Buy 100% pure organic Moringa Capsules (Sohanjna) 50 count online in Pakistan for Rs. 699 with Cash on Delivery nationwide in 2–5 working days and free delivery on orders Rs 1,999+.',
    imageAlts: [
      'NutraStation Moringa Powder Capsules 50 count Sohanjna organic supplement Pakistan',
      'Organic Sohanjna Moringa leaf capsules lifestyle routine NutraStation Pakistan',
    ],
    faqs: [
      {
        question: 'What is the Moringa Capsules 50 (Sohanjna) price in Pakistan?',
        answer:
          'One bottle/pack of NutraStation Moringa Capsules (50 vegetarian capsules) costs Rs. 699 in Pakistan (original price Rs. 899). It is also included in The Everyday Energy Pack (Rs. 1,499) and 5 Roots of Wellness combo (Rs. 1,999).',
      },
      {
        question: 'How should I take Moringa Capsules?',
        answer:
          'Take 1 to 2 Moringa (Sohanjna) capsules daily with a full glass of water after breakfast or lunch.',
      },
      {
        question: 'Do Moringa Capsules have a strong taste or smell?',
        answer:
          'Because the pure organic moringa leaf powder is enclosed in vegetable cellulose capsules, there is virtually no bitterness while swallowing—just a subtle herbal aroma.',
      },
      {
        question: 'Are there any safety precautions before taking Sohanjna capsules?',
        answer:
          'NutraStation Moringa Capsules contain pure moringa leaf powder with no synthetic binders. Always consult your doctor first if you are pregnant, nursing, have thyroid conditions, or take diabetes or blood pressure medication.',
      },
      {
        question: 'Can I order Moringa Capsules via Cash on Delivery in Pakistan?',
        answer:
          'Yes! We ship across Pakistan (2–5 working days) with Cash on Delivery and WhatsApp order confirmation. Free delivery on orders Rs 1,999+ (Rs 250 shipping on orders below Rs 1,999).',
      },
      {
        question: 'How should I store Moringa Capsules and what is the expiry?',
        answer:
          'Store in a cool, dry place below 25°C away from humidity and direct sunlight, with the pack tightly closed. Shelf life is 18 months from packaging (see batch date on label).',
      },
    ],
  },
  'turmeric-powder': {
    title:
      'Organic Turmeric Powder (Haldi) 50g/100g Price in Pakistan | NutraStation',
    description:
      'Buy Organic Turmeric Powder (Haldi) 50g Rs. 250 or 100g Rs. 399 online in Pakistan. Pure golden milk haldi, COD nationwide, how to use + honest reviews.',
    h1: 'Organic Turmeric Powder (Haldi)',
    urduName: 'Haldi',
    intro:
      'Shop 100% pure stone-ground Organic Turmeric Powder (Haldi) in 50g (Rs. 250) and 100g (Rs. 399) packs online in Pakistan, delivered nationwide with Cash on Delivery in 2–5 working days.',
    imageAlts: [
      'NutraStation Organic Turmeric Powder Haldi 50g and 100g pouch Pakistan',
      'Pure Haldi Organic Turmeric Powder golden milk preparation NutraStation',
    ],
    faqs: [
      {
        question: 'What is the Organic Turmeric Powder (Haldi) price in Pakistan?',
        answer:
          'NutraStation Organic Turmeric Powder (Haldi) is available in 50g for Rs. 250 (compare Rs. 450) and 100g for Rs. 399 (compare Rs. 599). Free delivery applies on orders Rs 1,999+.',
      },
      {
        question: 'How do I use Organic Haldi for golden milk and cooking?',
        answer:
          'Stir ¼ to ½ teaspoon into warm milk (with a pinch of black pepper) for golden milk, blend into herbal kahwa, or use in everyday desi curries and lentils.',
      },
      {
        question: 'What does NutraStation Organic Turmeric Powder taste like?',
        answer:
          'It has a warm, earthy, slightly peppery aroma and rich natural golden colour—distinctly fresher and more vibrant than adulterated bazaar haldi, with zero artificial dyes or starch.',
      },
      {
        question: 'Should I check with a doctor before taking daily turmeric?',
        answer:
          'While safe in normal culinary amounts, please consult your physician first before taking concentrated daily haldi tonics if you are pregnant, breastfeeding, have gallbladder issues, or take blood thinners.',
      },
      {
        question: 'How fast is Cash on Delivery for Haldi across Pakistan?',
        answer:
          'Orders dispatch within 24 hours after WhatsApp confirmation and arrive anywhere in Pakistan in 2–5 working days via COD. Free delivery on orders Rs 1,999+ (Rs 250 standard shipping below Rs 1,999).',
      },
      {
        question: 'How do I store Turmeric Powder and how long does it last?',
        answer:
          'Keep it tightly sealed in an airtight jar or its resealable pouch away from kitchen steam and sunlight. Properly stored, it retains full aroma and potency for 18 months.',
      },
    ],
  },
  'ginger-powder': {
    title:
      'Ginger Powder 30g (Adrak Powder) Price in Pakistan — Rs. 499 | NutraStation',
    description:
      'Buy Ginger Powder 30g (Adrak Powder / Sonth) online in Pakistan for Rs. 499. 100% pure dried ginger, COD nationwide, how to use + honest customer reviews.',
    h1: 'Ginger Powder (Adrak Powder / Sonth)',
    urduName: 'Adrak Powder / Sonth',
    intro:
      'Buy 100% organic stone-ground Ginger Powder (Adrak Powder / Sonth) 30g online in Pakistan for Rs. 499 with nationwide Cash on Delivery in 2–5 working days and free delivery on orders Rs 1,999+.',
    imageAlts: [
      'NutraStation Organic Ginger Powder 30g Adrak Powder Sonth Pakistan',
      'Pure dried Adrak Ginger Powder tea and wellness ritual NutraStation',
    ],
    faqs: [
      {
        question: 'What is the Ginger Powder 30g (Adrak Powder) price in Pakistan?',
        answer:
          'NutraStation Organic Ginger Powder (30g) is Rs. 499 in Pakistan (original price Rs. 699). You can also get it bundled inside the 5 Roots of Wellness box (Rs. 1,999 with free delivery).',
      },
      {
        question: 'How do I use Adrak Powder daily?',
        answer:
          'Add a small pinch to ¼ teaspoon into hot water, green kahwa, herbal tea, warm honey water, or everyday cooking for digestion and seasonal warmth.',
      },
      {
        question: 'What is the taste and aroma of dried Ginger Powder?',
        answer:
          'It delivers a concentrated, zesty, warming ginger kick with a clean spicy aroma—much stronger than wet ginger per pinch, with zero fillers.',
      },
      {
        question: 'Are there any precautions with Ginger Powder?',
        answer:
          'Ginger Powder is a pure natural root spice. Consult your doctor before using concentrated ginger daily if you are pregnant, have acid reflux/ulcers, gallstones, or take blood-thinning medication.',
      },
      {
        question: 'Is Cash on Delivery available across Pakistan?',
        answer:
          'Yes, Cash on Delivery is available nationwide in 2–5 working days with WhatsApp confirmation. Free delivery on orders Rs 1,999+ (Rs 250 below Rs 1,999).',
      },
      {
        question: 'How should Ginger Powder be stored and what is its shelf life?',
        answer:
          'Reseal tightly after every scoop and store in a cool, dry place away from steam and moisture so it does not clump. Best used within 18 months of packaging.',
      },
    ],
  },
  'herbal-bliss-tea': {
    title: 'Herbal Tea Price in Pakistan — Rs. 599 | NutraStation',
    description:
      'Buy Herbal Bliss Tea 50g (Caffeine-Free Qahwa) online in Pakistan for Rs. 599. Chamomile, lemongrass, fennel & mint blend, COD nationwide + honest reviews.',
    h1: 'Herbal Bliss Tea (Botanical Herbal Qahwa)',
    urduName: 'Herbal Qahwa',
    intro:
      'Order NutraStation Herbal Bliss Tea (50g) online in Pakistan for Rs. 599—a caffeine-free botanical qahwa crafted for calm evenings and digestion, shipped across Pakistan via Cash on Delivery.',
    imageAlts: [
      'NutraStation Herbal Bliss Tea 50g caffeine-free herbal qahwa in Pakistan',
      'Chamomile lemongrass fennel mint Herbal Bliss Tea steeped cup NutraStation',
    ],
    faqs: [
      {
        question: 'What is the Herbal Bliss Tea 50g price in Pakistan?',
        answer:
          'A 50g pack of NutraStation Herbal Bliss Tea costs Rs. 599 in Pakistan (original price Rs. 799) and yields roughly 25–30 soothing cups.',
      },
      {
        question: 'How do I brew Herbal Bliss Tea?',
        answer:
          'Steep 1 level teaspoon of the whole-herb blend in 1 cup of freshly boiled water for 5–7 minutes covered. Strain and enjoy plain or with a touch of honey.',
      },
      {
        question: 'What does Herbal Bliss Tea taste like?',
        answer:
          'It has a naturally fragrant, crisp, gently sweet herbal flavour—soothing floral notes from chamomile balanced by citrusy lemongrass, cooling mint, and sweet fennel (saunf) with zero caffeine.',
      },
      {
        question: 'Is Herbal Bliss Tea safe to drink every night?',
        answer:
          'It is 100% whole herbs with no artificial flavouring or caffeine. Because the blend includes chamomile, fennel, and licorice root, please consult your doctor first if you are pregnant, breastfeeding, have high blood pressure, or have ragweed/daisy plant allergies.',
      },
      {
        question: 'How is Herbal Bliss Tea delivered in Pakistan?',
        answer:
          'We deliver via Cash on Delivery all over Pakistan in 2–5 working days. Free delivery on orders Rs 1,999+ (Rs 250 standard delivery fee below Rs 1,999).',
      },
      {
        question: 'How should I store Herbal Bliss Tea and how long does it last?',
        answer:
          'Store the resealable pack in a cool, dark cupboard away from moisture and strong kitchen odours to preserve volatile herbal oils. Shelf life is 12–18 months from packing.',
      },
    ],
  },
  'dust-glow': {
    title:
      'Ubtan Powder Face Mask 50g (Dust Glow) Price in Pakistan — Rs. 399 | NutraStation',
    description:
      'Buy Dust Glow Ubtan Powder Face Mask 50g online in Pakistan for Rs. 399. Herbal besan, haldi & sandalwood bridal ubtan, COD nationwide + honest reviews.',
    h1: 'Dust Glow (Herbal Ubtan Powder Face Mask)',
    urduName: 'Herbal Ubtan',
    intro:
      'Buy NutraStation Dust Glow Ubtan Powder Face Mask (50g) online in Pakistan for Rs. 399. Handcrafted from besan, sandalwood, turmeric, orange peel, rose petal, and multani mitti with nationwide Cash on Delivery.',
    imageAlts: [
      'NutraStation Dust Glow Ubtan Powder Face Mask 50g herbal bridal ubtan Pakistan',
      'Organic Ubtan Powder Dust Glow lifestyle skincare application NutraStation',
    ],
    faqs: [
      {
        question: 'What is the Dust Glow Ubtan Powder Face Mask 50g price in Pakistan?',
        answer:
          'Dust Glow (Ubtan) 50g is priced at Rs. 399 in Pakistan (original price Rs. 599), or get all 5 NutraGlow masks inside the 5 Shades of Glow box for Rs. 1,499.',
      },
      {
        question: 'How do I apply Dust Glow Ubtan Face Mask?',
        answer:
          'Mix 1–2 teaspoons with rose water (for oily skin) or milk/yogurt (for dry skin) into a smooth paste. Apply evenly on a clean face for 10–15 minutes, then rinse gently with lukewarm water 1–2 times weekly.',
      },
      {
        question: 'What is the texture and scent like? (Topical use only)',
        answer:
          'Dust Glow is for external skincare use only (not edible). It has a warm, traditional rose-and-sandalwood herbal aroma and a fine gentle exfoliating texture from chickpea flour and dried botanicals.',
      },
      {
        question: 'Is Ubtan safe for sensitive or acne-prone skin?',
        answer:
          'Our ubtan has zero synthetic fragrance or bleaching agents. Always perform a quick 24-hour patch test on your jawline or inner arm first, and consult a dermatologist if you have active eczema, open skin lesions, or medical skin conditions.',
      },
      {
        question: 'Do you ship Dust Glow Ubtan with Cash on Delivery?',
        answer:
          'Yes! We ship nationwide across Pakistan in 2–5 working days on Cash on Delivery. Free delivery on orders Rs 1,999+ (Rs 250 below Rs 1,999).',
      },
      {
        question: 'How should I store Dust Glow and what is its shelf life?',
        answer:
          'Keep the dry powder tightly sealed in a cool, dry place (never store outside the bathroom moisture zone or dip wet fingers into the pack). Shelf life is 18 months dry from packaging.',
      },
    ],
  },
  'earth-glow': {
    title:
      'Multani Mitti Face Mask 50g (Earth Glow) Price in Pakistan — Rs. 299 | NutraStation',
    description:
      'Buy Earth Glow Multani Mitti Face Mask 50g online in Pakistan for Rs. 299 (100g Rs. 499). Pure Fuller’s earth clay for oily skin, COD nationwide + reviews.',
    h1: 'Earth Glow (100% Pure Multani Mitti Face Mask)',
    urduName: 'Multani Mitti',
    intro:
      'Order 100% natural Earth Glow Multani Mitti Face Mask 50g (Rs. 299) or 100g (Rs. 499) online in Pakistan with nationwide Cash on Delivery in 2–5 working days and free delivery on orders Rs 1,999+.',
    imageAlts: [
      'NutraStation Earth Glow Multani Mitti Face Mask 50g Fullers Earth clay Pakistan',
      'Pure Multani Mitti clay face pack Earth Glow oily skin care NutraStation',
    ],
    faqs: [
      {
        question: 'What is the Multani Mitti Face Mask 50g (Earth Glow) price in Pakistan?',
        answer:
          'NutraStation Earth Glow (100% Pure Multani Mitti) costs Rs. 299 for 50g (original price Rs. 499) and Rs. 499 for the 100g pack.',
      },
      {
        question: 'How do I mix and use Multani Mitti on my face?',
        answer:
          'Mix 1–2 teaspoons with rose water (arq-e-gulab) or plain water into a lump-free paste. Apply to face or oily T-zone, rinse when 70–80% dry (before it cracks tightly), and follow with moisturizer.',
      },
      {
        question: 'What does Earth Glow smell and feel like? (Topical use only)',
        answer:
          'This mineral clay is strictly for external skincare use (not edible). It has a clean, cooling earthy scent like wet rain-kissed soil and leaves oily skin feeling matte and refreshed.',
      },
      {
        question: 'Is Multani Mitti safe if I have dry or sensitive skin?',
        answer:
          'Because pure Fuller’s earth absorbs oil strongly, sensitive or dry skin types should mix it with yogurt/milk and rinse early while still damp. Patch test first and ask a dermatologist if treating active skin conditions.',
      },
      {
        question: 'Can I buy Earth Glow Multani Mitti with COD across Pakistan?',
        answer:
          'Yes! Cash on Delivery is available across Pakistan in 2–5 working days, confirmed on WhatsApp. Free delivery on orders Rs 1,999+ (Rs 250 shipping below Rs 1,999).',
      },
      {
        question: 'How should I store Multani Mitti and when does it expire?',
        answer:
          'Store sealed away from damp air so the clay powder stays dry and silky. Unmixed dry clay stays fresh for up to 24 months; discard any leftover wet paste after each use.',
      },
    ],
  },
  'beet-glow': {
    title:
      'Beetroot Face Mask 50g (Beet Glow) Price in Pakistan — Rs. 399 | NutraStation',
    description:
      'Buy Beet Glow Beetroot Face Mask 50g (Chukandar Mask) online in Pakistan for Rs. 399. Rose petal & kaolin clay, COD nationwide, how to use + honest reviews.',
    h1: 'Beet Glow (Beetroot & Chukandar Face Mask)',
    urduName: 'Chukandar Face Mask',
    intro:
      'Buy NutraStation Beet Glow Beetroot (Chukandar) Face Mask 50g online in Pakistan for Rs. 399—blended with dried beetroot, rose petal powder, and gentle kaolin clay with Cash on Delivery nationwide.',
    imageAlts: [
      'NutraStation Beet Glow Beetroot Face Mask 50g Chukandar glow mask Pakistan',
      'Beetroot and rose petal Beet Glow face mask lifestyle routine NutraStation',
    ],
    faqs: [
      {
        question: 'What is the Beetroot Face Mask 50g (Beet Glow) price in Pakistan?',
        answer:
          'NutraStation Beet Glow Face Mask (50g) is Rs. 399 in Pakistan (original price Rs. 599), or included in the 5 Shades of Glow gift box (Rs. 1,499).',
      },
      {
        question: 'How do I apply Beet Glow Face Mask?',
        answer:
          'Mix 1 teaspoon with yogurt or rose water to form a silky pink paste. Apply to clean skin for 10 minutes, then massage gently while rinsing with lukewarm water.',
      },
      {
        question: 'What is its aroma and finish? (Topical use only)',
        answer:
          'Beet Glow is formulated for external facial use only (not for consumption). It has a gentle floral-earthy scent from crushed rose petals and beetroot, rinsing cleanly for a fresh, rosy look.',
      },
      {
        question: 'Is Beet Glow safe for dull or sensitive skin?',
        answer:
          'Yes, kaolin clay is milder than heavy clays and paired with rose and beetroot. Always patch test on a small spot first, and consult a dermatologist before use if you have rosacea or broken skin.',
      },
      {
        question: 'What are the Cash on Delivery and shipping terms?',
        answer:
          'We ship across Pakistan within 2–5 working days on Cash on Delivery. Free delivery on orders Rs 1,999+ (Rs 250 flat rate below Rs 1,999).',
      },
      {
        question: 'How do I store Beet Glow and what is its shelf life?',
        answer:
          'Keep tightly sealed away from humidity and direct sun (which fades natural beetroot pigments). Shelf life is 12–18 months from packing date.',
      },
    ],
  },
  'citrus-glow': {
    title: 'Citrus Face Mask 50g Price in Pakistan — Rs. 399 | NutraStation',
    description:
      'Buy Citrus Glow Orange Peel Face Mask 50g online in Pakistan for Rs. 399. Natural tan-care scrub & mask, COD nationwide, how to use + honest reviews.',
    h1: 'Citrus Glow (Orange & Lemon Peel Face Mask)',
    urduName: 'Santra Peel Face Mask',
    intro:
      'Shop NutraStation Citrus Glow Face Mask (50g) online in Pakistan for Rs. 399—crafted with sun-dried orange peel (santra chilka), lemon peel, sandalwood, and chickpea flour with Cash on Delivery nationwide.',
    imageAlts: [
      'NutraStation Citrus Glow Face Mask 50g orange peel tan scrub Pakistan',
      'Sun-dried citrus peel Citrus Glow facial mask lifestyle NutraStation',
    ],
    faqs: [
      {
        question: 'What is the Citrus Glow Face Mask 50g price in Pakistan?',
        answer:
          'Citrus Glow (50g) is priced at Rs. 399 in Pakistan (original price Rs. 599), and is also part of the 5 Shades of Glow 5-mask gift box (Rs. 1,499).',
      },
      {
        question: 'How do I use Citrus Glow for tan removal and oily skin?',
        answer:
          'Mix 1 teaspoon with rose water or raw milk into a spreadable paste. Massage gently in circular motions, leave on for 5–8 minutes, and rinse with cool water 1–2 times weekly.',
      },
      {
        question: 'What does Citrus Glow feel and smell like? (Topical use only)',
        answer:
          'Strictly for topical facial use (not edible), it carries a crisp, zesty citrus-and-sandalwood scent with fine natural scrub grains that lift surface oil and dust.',
      },
      {
        question: 'Any skin safety precautions with citrus peel masks?',
        answer:
          'Natural citrus peels can feel tingly on sensitive skin. Do a patch test first, avoid the eye area, wear sunscreen during daytime, and consult a dermatologist if you have active acne cysts or broken skin.',
      },
      {
        question: 'How fast do you deliver Citrus Glow in Pakistan?',
        answer:
          'We dispatch Cash on Delivery orders within 24 hours across Pakistan for 2–5 working day delivery. Free delivery on orders Rs 1,999+ (Rs 250 below Rs 1,999).',
      },
      {
        question: 'How should Citrus Glow be stored and what is the expiry?',
        answer:
          'Reseal tightly after use in a dry, cool cabinet away from sunlight. Stored dry, it stays aromatic and fresh for 18 months.',
      },
    ],
  },
  'golden-glow': {
    title:
      'Haldi Face Mask 50g (Golden Glow) Price in Pakistan — Rs. 399 | NutraStation',
    description:
      'Buy Golden Glow Haldi Face Mask 50g online in Pakistan for Rs. 399. Wild Kasturi haldi, sandalwood & besan mask, COD nationwide + honest customer reviews.',
    h1: 'Golden Glow (Kasturi Haldi Face Mask)',
    urduName: 'Kasturi Haldi Mask',
    intro:
      'Buy NutraStation Golden Glow Haldi Face Mask (50g) online in Pakistan for Rs. 399—made with wild Kasturi haldi (anti-staining cosmetic turmeric), sandalwood, and besan with Cash on Delivery nationwide.',
    imageAlts: [
      'NutraStation Golden Glow Haldi Face Mask 50g Kasturi turmeric Pakistan',
      'Kasturi Haldi and sandalwood Golden Glow face mask lifestyle NutraStation',
    ],
    faqs: [
      {
        question: 'What is the Haldi Face Mask 50g (Golden Glow) price in Pakistan?',
        answer:
          'NutraStation Golden Glow (Haldi Face Mask, 50g) is Rs. 399 in Pakistan (original price Rs. 599), or included in the 5 Shades of Glow box at Rs. 1,499.',
      },
      {
        question: 'How do I apply Golden Glow without yellow staining?',
        answer:
          'We use wild Kasturi Manjal specifically chosen to minimize staining. Mix 1 teaspoon with milk, yogurt, aloe vera gel, or rose water, leave on for 10–12 minutes, and rinse thoroughly with cool water.',
      },
      {
        question: 'What is the scent and texture of Golden Glow? (Topical use only)',
        answer:
          'For external skincare use only (not culinary haldi). It blends creamy chickpea flour with soothing sandalwood and warm aromatic wild turmeric for a smooth, calming paste.',
      },
      {
        question: 'Is Golden Glow safe for acne-prone or reactive skin?',
        answer:
          'While Kasturi haldi is traditionally used for blemish care without harsh bleaching chemicals, always patch test for 24 hours first and consult a dermatologist if using prescription retinoids or treating severe acne.',
      },
      {
        question: 'Can I order Golden Glow on Cash on Delivery in Pakistan?',
        answer:
          'Yes! Nationwide Cash on Delivery across Pakistan in 2–5 working days after WhatsApp confirmation. Free delivery on orders Rs 1,999+ (Rs 250 below Rs 1,999).',
      },
      {
        question: 'How should I store Golden Glow and what is its shelf life?',
        answer:
          'Keep tightly closed in a cool, dry place away from bathroom humidity and direct sun. Shelf life is 18 months from packing.',
      },
    ],
  },
  'everyday-energy-pack': {
    title:
      'Beetroot + Turmeric + Moringa Combo — Everyday Energy Pack Rs. 1,499 | NutraStation Pakistan',
    description:
      'Buy The Everyday Energy Pack (Beetroot 100g + Turmeric 100g + Moringa 50 Capsules) in Pakistan for Rs. 1,499. Save 21%, COD nationwide, how to use + reviews.',
    h1: 'The Everyday Energy Pack (Beetroot, Haldi & Sohanjna Combo)',
    urduName: 'Chukandar, Haldi & Sohanjna Pack',
    intro:
      'Order The Everyday Energy Pack online in Pakistan for Rs. 1,499 (save 21% off Rs. 1,897)—combining Beetroot Powder 100g, Organic Turmeric Powder (Haldi) 100g, and Moringa Capsules (Sohanjna) 50 count with Cash on Delivery nationwide.',
    imageAlts: [
      'NutraStation Everyday Energy Pack Beetroot 100g Turmeric 100g Moringa 50 Capsules Pakistan',
      'Beetroot Haldi and Moringa daily wellness combo lifestyle NutraStation Pakistan',
      'Included Organic Beetroot Powder 100g Chukandar in Everyday Energy Pack',
      'Included Organic Turmeric Powder 100g Haldi in Everyday Energy Pack',
      'Included Organic Moringa Capsules 50 count Sohanjna in Everyday Energy Pack',
    ],
    faqs: [
      {
        question: 'What is The Everyday Energy Pack price in Pakistan and what is inside?',
        answer:
          'The Everyday Energy Pack is Rs. 1,499 in Pakistan (worth Rs. 1,897 individually—saving Rs. 398 / 21%). It includes Beetroot Powder (100g), Organic Turmeric Powder (100g), and Moringa Capsules (50 capsules).',
      },
      {
        question: 'How do I use all 3 products in The Everyday Energy Pack daily?',
        answer:
          'Take 1–2 Moringa capsules with water after breakfast, mix 1 tsp Beetroot Powder in water/juice before lunch or workout, and stir ½ tsp Turmeric Powder into warm golden milk or evening meals.',
      },
      {
        question: 'What do the blends inside the pack taste like?',
        answer:
          'Beetroot Powder is subtly sweet and earthy, Turmeric Powder is warm and aromatic for milk or food, and Moringa Capsules are tasteless plant capsules with mild herbal notes.',
      },
      {
        question: 'Are there any medical or safety precautions for this combo?',
        answer:
          'All three items are 100% pure organic single-ingredient herbs without additives. Please consult your doctor first if you are pregnant, breastfeeding, have gallbladder or kidney stone history, or take blood thinners, BP, or diabetes medicines.',
      },
      {
        question: 'How does Cash on Delivery and shipping work for this combo?',
        answer:
          'Delivered nationwide across Pakistan in 2–5 working days via Cash on Delivery. Standard shipping is Rs 250, or add any item of Rs 500+ to unlock free delivery on orders Rs 1,999+.',
      },
      {
        question: 'How should I store the 3 packs and what is the expiry?',
        answer:
          'Seal each pouch tightly after use in a cool, dry pantry away from moisture and sunlight. Shelf life is 12–18 months from the batch date printed on each pack.',
      },
    ],
  },
  '5-shades-of-glow': {
    title:
      '5 Face Masks Gift Box (Ubtan, Multani Mitti, Haldi) Rs. 1,499 | NutraStation',
    description:
      'Buy 5 Shades of Glow Herbal Face Masks Gift Box (5 x 50g: Ubtan, Multani Mitti, Haldi, Beetroot, Citrus) in Pakistan for Rs. 1,499. COD nationwide + reviews.',
    h1: '5 Shades of Glow (5 Herbal Face Masks Gift Box)',
    urduName: '5 Face Masks Gift Box (Ubtan, Multani Mitti, Haldi)',
    intro:
      'Shop the 5 Shades of Glow Gift Box online in Pakistan for Rs. 1,499 (save 21% off Rs. 1,895)—featuring five full-size 50g packs of Dust Glow Ubtan, Earth Glow Multani Mitti, Golden Glow Haldi, Beet Glow, and Citrus Glow with nationwide Cash on Delivery.',
    imageAlts: [
      'NutraStation 5 Shades of Glow 5 Face Masks Gift Box Ubtan Multani Mitti Haldi Pakistan',
      'All 5 organic NutraGlow face masks ritual gift box lifestyle NutraStation',
    ],
    faqs: [
      {
        question: 'What is the 5 Shades of Glow Gift Box price in Pakistan?',
        answer:
          'The 5 Shades of Glow Gift Box (5 × 50g full-size masks = 250g total) costs Rs. 1,499 in Pakistan instead of Rs. 1,895 separately—a 21% bundle saving.',
      },
      {
        question: 'How do I rotate the 5 face masks during the week?',
        answer:
          'Use Earth Glow (Multani Mitti) for oily T-zone days, Dust Glow (Ubtan) for bridal exfoliation, Citrus Glow after sun exposure, Beet Glow for dull mornings, and Golden Glow (Haldi) to calm blemishes—2–3 masks per week total.',
      },
      {
        question: 'What do these masks smell and feel like? (Topical use only)',
        answer:
          'All five blends are strictly for external skincare use (non-edible), featuring authentic earthy clay, sandalwood, rose, haldi, and citrus peel botanicals with zero synthetic perfume.',
      },
      {
        question: 'Is the gift box safe for all skin types?',
        answer:
          'They contain 100% natural clays, besan, and herbs with zero harsh bleaches or parabens. Patch test each blend on a small area before full application, and consult a dermatologist if you have reactive skin disorders.',
      },
      {
        question: 'How does Cash on Delivery work across Pakistan?',
        answer:
          'We ship nationwide on Cash on Delivery in 2–5 working days. Shipping is Rs 250 on this box alone, or enjoy free delivery on orders Rs 1,999+ when paired with another favourite.',
      },
      {
        question: 'How long do the 5 mask packs last in storage?',
        answer:
          'Keep every pouch sealed dry away from bathroom steam. Unmixed botanical powders stay potent for 18 months from batch packing.',
      },
    ],
  },
  '5-roots-of-wellness': {
    title:
      '5 Roots of Wellness Superfood Bundle Rs. 1,999 | NutraStation Pakistan',
    description:
      'Buy 5 Roots of Wellness Superfood Bundle (Turmeric, Ginger, Beetroot, Moringa, Herbal Tea) in Pakistan for Rs. 1,999 with FREE COD delivery nationwide.',
    h1: '5 Roots of Wellness (5 Superfoods & Herbs Gift Box)',
    urduName: '5 Organic Superfoods Bundle',
    intro:
      'Order the 5 Roots of Wellness Superfood Bundle online in Pakistan for Rs. 1,999 (save 33% off Rs. 2,995) with FREE nationwide Cash on Delivery in 2–5 working days—combining Turmeric 50g, Ginger 30g, Beetroot 100g, Moringa 50 Capsules, and Herbal Bliss Tea 50g.',
    imageAlts: [
      'NutraStation 5 Roots of Wellness Superfood Bundle Haldi Adrak Chukandar Moringa Tea Pakistan',
      'Organic 5 Roots of Wellness daily superfood box lifestyle NutraStation Pakistan',
    ],
    faqs: [
      {
        question: 'What is the 5 Roots of Wellness bundle price in Pakistan?',
        answer:
          'The 5 Roots of Wellness Gift Box costs Rs. 1,999 in Pakistan (worth Rs. 2,995 separately—saving 33%) and qualifies automatically for free delivery on orders Rs 1,999+.',
      },
      {
        question: 'How do I fit all 5 superfoods into my daily routine?',
        answer:
          'Take Moringa Capsules (1–2) after breakfast, mix Beetroot Powder (1 tsp) before workouts or lunch, cook or brew Turmeric/Ginger during the day, and unwind at night with caffeine-free Herbal Bliss Tea.',
      },
      {
        question: 'What do the blends inside 5 Roots of Wellness taste like?',
        answer:
          'You get earthy-sweet beetroot, warm golden turmeric, zesty spicy ginger, mellow herbal chamomile-fennel tea, and tasteless easy-swallow moringa leaf capsules.',
      },
      {
        question: 'Should I check with a doctor before taking these superfoods?',
        answer:
          'Every item is pure whole plant food with zero fillers. Please consult your physician first if you are pregnant, breastfeeding, or taking prescription blood thinners, blood sugar, or blood pressure medicines.',
      },
      {
        question: 'Does 5 Roots of Wellness include free Cash on Delivery?',
        answer:
          'Yes! At Rs. 1,999, this bundle automatically unlocks free delivery on orders Rs 1,999+ anywhere in Pakistan within 2–5 working days via Cash on Delivery.',
      },
      {
        question: 'How should I store the bundle and what is the shelf life?',
        answer:
          'Reseal each pouch tightly in a cool, dry cupboard away from moisture and sunlight. Each pack carries a 12–18 month shelf life from packing.',
      },
    ],
  },
};

export interface CollectionSeoConfig {
  title: string;
  description: string;
  h1: string;
  bannerCopy: string;
  canonicalPath: string;
}

export const COLLECTION_SEO: Record<string, CollectionSeoConfig> = {
  nutrahealth: {
    title:
      'Organic Superfoods in Pakistan — Beetroot, Moringa, Haldi | NutraStation',
    description:
      'Shop 100% organic superfoods in Pakistan: Beetroot (Chukandar) Powder Rs. 799, Moringa (Sohanjna) Capsules Rs. 699, Turmeric (Haldi) from Rs. 250, Ginger & Herbal Tea. COD nationwide.',
    h1: 'NutraHealth — Organic Superfoods in Pakistan',
    bannerCopy:
      'Pure stone-ground roots, dehydrated superfood powders, vegetarian moringa capsules, and caffeine-free herbal tea with nationwide Cash on Delivery.',
    canonicalPath: '/collections/nutrahealth',
  },
  nutraglow: {
    title: 'Natural Face Masks & Ubtan in Pakistan | NutraStation',
    description:
      'Buy natural face masks and bridal ubtan online in Pakistan: Dust Glow Ubtan Rs. 399, Earth Glow Multani Mitti Rs. 299, Golden Glow Haldi, Beet Glow & Citrus Glow. COD nationwide.',
    h1: 'NutraGlow — Natural Face Masks & Ubtan',
    bannerCopy:
      'Small-batch botanical face masks and traditional ubtans crafted with Multani Mitti, Kasturi Haldi, besan, sandalwood, and sun-dried peels.',
    canonicalPath: '/collections/nutraglow',
  },
  combos: {
    title:
      'Organic Skincare & Superfood Combo Gift Boxes in Pakistan | NutraStation',
    description:
      'Save up to 33% on NutraStation value bundles in Pakistan: Everyday Energy Pack (Rs. 1,499), 5 Shades of Glow Face Mask Box (Rs. 1,499), and 5 Roots of Wellness (Rs. 1,999).',
    h1: 'Combos — Value Bundles & Gift Boxes',
    bannerCopy:
      'Curated NutraGlow and NutraHealth bundles packed for daily routines and gifting, with Cash on Delivery nationwide and free delivery on orders Rs 1,999+.',
    canonicalPath: '/collections/combos',
  },
  nutracare: {
    title: 'NutraCare Hair & Body Oils Coming Soon | NutraStation Pakistan',
    description:
      'NutraCare natural hair and body oils are launching soon at NutraStation Pakistan. Subscribe for early access.',
    h1: 'NutraCare',
    bannerCopy: 'Restorative natural hair and body oils — coming soon.',
    canonicalPath: '/collections/nutracare',
  },
  all: {
    title:
      'Shop All Organic Skincare & Superfoods in Pakistan | NutraStation',
    description:
      'Explore all 13 NutraStation organic face masks, ubtans, beetroot powder, moringa capsules, haldi, ginger, herbal tea & value combos with Cash on Delivery across Pakistan.',
    h1: 'Shop All Organic Products',
    bannerCopy:
      'Every NutraStation blend—from natural face masks and ubtans to pure superfood powders, capsules, and combo gift boxes.',
    canonicalPath: '/products',
  },
};

export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  excerpt: string;
  relatedSlugs: string[];
  sections: { heading: string; body: string[] }[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: 'natural-skincare-ubtan-and-multani-mitti-guide',
    title: 'Natural Skincare Secrets in Pakistan: Ubtan vs Multani Mitti vs Kasturi Haldi',
    metaTitle: 'Natural Skincare Guide: Ubtan, Multani Mitti & Haldi Masks | NutraStation',
    description:
      'Learn how to choose and mix natural ubtan, Multani Mitti, beetroot, citrus peel, and Kasturi haldi face masks for Pakistani weather without harsh chemicals.',
    category: 'NutraGlow Guide',
    readTime: '4 min read',
    publishedAt: '2026-06-15',
    updatedAt: '2026-12-14',
    excerpt:
      'How to match traditional clay and herbal powder masks to oily, tan-prone, dull, or breakout-prone skin across humid summers and dry winters.',
    relatedSlugs: ['dust-glow', 'earth-glow', 'golden-glow', '5-shades-of-glow'],
    sections: [
      {
        heading: '1. Choose the right base for your skin concern',
        body: [
          'Not every traditional powder serves the same purpose. Multani Mitti (Earth Glow, Rs. 299) strongly absorbs excess sebum and cools T-zone shine, making it ideal for humid summer weeks.',
          'Traditional herbal ubtan (Dust Glow, Rs. 399) blends chickpea flour (besan), sandalwood, rose petal, orange peel, and turmeric to polish away dull surface buildup before events or Eid.',
        ],
      },
      {
        heading: '2. Pair dry powders with the right mixer',
        body: [
          'For oily or congested skin, mix 1–2 teaspoons with pure rose water (arq-e-gulab). For dry or winter-tight skin, switch to raw milk, plain yogurt, or pure aloe vera gel so your barrier stays comfortable.',
          'Always patch test on the jawline first, avoid harsh scrubbing, and rinse clay masks slightly before they crack completely dry.',
        ],
      },
    ],
  },
  {
    slug: 'health-benefits-of-moringa-sohanjna-capsules',
    title: 'Moringa (Sohanjna) Benefits & Daily Routine in Pakistan',
    metaTitle: 'Moringa (Sohanjna) Benefits & How to Use in Pakistan | NutraStation',
    description:
      'Discover why Moringa oleifera (Sohanjna) is called the miracle tree, how 50 organic moringa capsules support daily nutrition, and safe dosage tips.',
    category: 'NutraHealth Guide',
    readTime: '3 min read',
    publishedAt: '2026-06-15',
    updatedAt: '2026-12-14',
    excerpt:
      'Why Sohanjna leaf powder capsules are one of the simplest whole-food additions for steady daily nutrition without caffeine crashes.',
    relatedSlugs: ['moringa-capsules', 'everyday-energy-pack', '5-roots-of-wellness'],
    sections: [
      {
        heading: 'Why Sohanjna is valued across South Asia',
        body: [
          'Shade-dried Moringa oleifera leaves naturally supply plant-based micronutrients, amino acids, iron, and antioxidants in whole-food form.',
          'NutraStation Moringa Capsules (50 vegetarian capsules, Rs. 699) deliver 100% pure leaf powder without bitter taste or synthetic binders.',
        ],
      },
      {
        heading: 'Best time to take Moringa Capsules',
        body: [
          'Take 1–2 capsules with water after breakfast or lunch for steady daytime vitality. If you are pregnant, breastfeeding, or managing thyroid, blood sugar, or blood pressure medications, check with your doctor first.',
        ],
      },
    ],
  },
  {
    slug: 'beetroot-powder-chukandar-stamina-circulation',
    title: 'Beetroot Powder (Chukandar) for Stamina, Circulation & Smoothies',
    metaTitle: 'Beetroot Powder (Chukandar) Benefits & Daily Use | NutraStation',
    description:
      'How dehydrated organic Beetroot Powder (Chukandar Powder) supports natural stamina and workouts, plus easy 30-second drink ideas in Pakistan.',
    category: 'NutraHealth Guide',
    readTime: '3 min read',
    publishedAt: '2026-06-15',
    updatedAt: '2026-12-14',
    excerpt:
      'From pre-workout citrus coolers to daily smoothies—how 1 teaspoon of pure dehydrated Chukandar powder fits effortlessly into busy mornings.',
    relatedSlugs: ['beetroot-powder', 'everyday-energy-pack', 'beet-glow'],
    sections: [
      {
        heading: 'Whole beetroot convenience without daily juicing',
        body: [
          'Fresh beetroots spoil quickly and stain blenders. Dehydrating organic roots into fine Beetroot Powder (100g, Rs. 799) keeps natural dietary nitrates, potassium, and vibrant colour ready in seconds.',
        ],
      },
      {
        heading: 'Simple ways to mix Chukandar Powder',
        body: [
          'Whisk 1 teaspoon into cold water with a squeeze of lemon 30 minutes before exercise, or stir into yogurt and banana smoothies. Pairing it with Turmeric 100g and Moringa Capsules inside The Everyday Energy Pack (Rs. 1,499) covers morning stamina and immunity together.',
        ],
      },
    ],
  },
  {
    slug: 'organic-haldi-golden-milk-and-ginger-guide',
    title: 'Organic Haldi & Adrak Powder: Golden Milk & Immunity Rituals',
    metaTitle: 'Organic Haldi Golden Milk & Adrak Powder Guide | NutraStation',
    description:
      'How pure stone-ground Organic Turmeric (Haldi) and Ginger (Adrak / Sonth) support nightly golden milk, warm kahwa, and clean everyday cooking.',
    category: 'NutraHealth Guide',
    readTime: '4 min read',
    publishedAt: '2026-06-15',
    updatedAt: '2026-12-14',
    excerpt:
      'Why purity matters for haldi and adrak—and how to prepare comforting bedtime golden milk or warming kahwa in under five minutes.',
    relatedSlugs: ['turmeric-powder', 'ginger-powder', 'herbal-bliss-tea', '5-roots-of-wellness'],
    sections: [
      {
        heading: 'Haldi doodh (Golden Milk) in 3 minutes',
        body: [
          'Simmer 1 cup of dairy or plant milk with ¼–½ teaspoon NutraStation Organic Turmeric Powder (Haldi, Rs. 250 for 50g / Rs. 399 for 100g), a tiny pinch of Ginger Powder (Adrak, Rs. 499), and a crack of black pepper.',
          'Black pepper helps support natural curcumin absorption, while warm milk makes it a soothing bedtime habit.',
        ],
      },
      {
        heading: 'Purity checks & medical note',
        body: [
          'Pure root powders contain zero yellow dye or cornstarch fillers. Always consult a physician if you are pregnant, breastfeeding, or taking blood-thinning medication.',
        ],
      },
    ],
  },
];

export const SITE_FAQS: { category: string; items: ProductFaqItem[] }[] = [
  {
    category: 'Orders, Pricing & Delivery (COD)',
    items: [
      {
        question: 'How does Cash on Delivery (COD) work across Pakistan?',
        answer:
          'Place your order online without paying upfront. Our team confirms your order via WhatsApp before dispatch, dispatches within 24 hours, and delivers across Pakistan in 2–5 working days via courier (pay cash at your doorstep).',
      },
      {
        question: 'How do I qualify for free delivery?',
        answer:
          'Free delivery on orders Rs 1,999+ nationwide! Orders below Rs 1,999 carry a flat Rs 250 nationwide shipping fee.',
      },
      {
        question: 'How can I track my NutraStation order?',
        answer:
          'Visit our Track Order page with your order number (e.g. NS1005) and mobile number, or tap the WhatsApp button to message our support team directly at +92325 8960036.',
      },
      {
        question: 'What happens when I order 5 single products?',
        answer:
          'With our Buy 4, get 1 free offer, adding any 5 single products (non-combo items) automatically makes the lowest-priced item free at checkout and in your cart.',
      },
    ],
  },
  {
    category: 'Products, Safety & Storage',
    items: [
      {
        question: 'Are NutraStation powders and face masks 100% natural?',
        answer:
          'Yes. All NutraGlow masks and NutraHealth superfoods are packed fresh in small batches in Pakistan using whole herbs, roots, and clays with zero artificial colours, parabens, preservatives, or synthetic fragrance.',
      },
      {
        question: 'Should I consult a doctor before taking NutraHealth supplements?',
        answer:
          'Yes—while our superfoods are pure whole botanicals, please consult your doctor before daily use if you are pregnant, breastfeeding, managing a medical condition, or taking blood thinners, blood sugar, or blood pressure medications. For NutraGlow topical masks, always perform a 24-hour patch test first.',
      },
      {
        question: 'How should I store my masks and superfood powders?',
        answer:
          'Reseal every pouch tightly in a cool, dry cabinet away from moisture, steam, and direct sunlight. Always use a clean, dry spoon. Properly stored, powders retain freshness for 12–18 months from packing.',
      },
      {
        question: 'What if my parcel arrives damaged or with the wrong item?',
        answer:
          'Contact us on WhatsApp (+92325 8960036) or email sales@nutrastation.co within 48 hours of delivery with clear photos and we will send a free replacement right away.',
      },
    ],
  },
];
