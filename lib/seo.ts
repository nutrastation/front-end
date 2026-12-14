export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface ProductCrossLink {
  slug: string;
  anchorText: string;
  note: string;
}

export interface ProductSeoConfig {
  title: string;
  description: string;
  h1: string;
  urduName: string;
  intro: string;
  imageAlts: string[];
  crossLinks?: ProductCrossLink[];
  faqs: ProductFaqItem[];
}

export const PRODUCT_SEO: Record<string, ProductSeoConfig> = {
  'beetroot-powder': {
    title:
      'Beetroot Powder 100g (Chukandar Powder) Price in Pakistan — Rs. 799 | NutraStation',
    description:
      'Beetroot powder price in Pakistan is Rs. 799 (100g). Buy Chukandar powder online in Pakistan with Cash on Delivery nationwide, how to use in water/smoothie + honest reviews.',
    h1: 'Beetroot Powder (Chukandar Powder)',
    urduName: 'Chukandar Powder',
    intro:
      'Checking the beetroot powder price in Pakistan? NutraStation 100% organic Beetroot Powder (Chukandar Powder, 100g) is Rs. 799 with nationwide Cash on Delivery in 2–5 working days and free delivery on orders Rs 1,999+.',
    imageAlts: [
      'Beetroot powder price in Pakistan Rs 799 — NutraStation 100g Chukandar powder pouch',
      'Buy organic Chukandar beetroot powder online Pakistan for morning routine smoothie',
    ],
    crossLinks: [
      {
        slug: 'beet-glow',
        anchorText: 'Explore Beet Glow beetroot face mask for your skin routine',
        note: 'Pair inside-out nutrition with topical beetroot skincare',
      },
    ],
    faqs: [
      {
        question: 'Chukandar powder ke fayde kya hain aur kese use karein?',
        answer:
          'Organic chukandar (beetroot) powder is a convenient whole-food part of an active morning routine—rich in natural beetroot nitrates and antioxidants. Mix 1 teaspoon into a glass of water, a smoothie, or fresh juice once a day before breakfast or workouts.',
      },
      {
        question: 'What is the beetroot powder price in Pakistan (100g)?',
        answer:
          'NutraStation Chukandar Powder (100g) is Rs. 799 in Pakistan (compare Rs. 999). When you buy beetroot powder online in Pakistan through our value combos—like The Everyday Energy Pack (Rs. 1,499) or 5 Roots of Wellness (Rs. 1,999)—you save even more.',
      },
      {
        question: 'What does Beetroot Powder taste like if mixed in plain water?',
        answer:
          'Honestly, pure dehydrated chukandar has an earthy taste and can feel slightly karwa (bitter-earthy) to first-timers in plain water. Mix 1 teaspoon with a squeeze of lemon or a touch of honey in water, juice, or a fruit smoothie for a naturally pleasant taste.',
      },
      {
        question: 'Is Beetroot Powder safe to use daily?',
        answer:
          'It contains 100% pure dehydrated beetroot with zero preservatives or added colour. If you are pregnant, breastfeeding, taking any medication, or managing diabetes or another medical condition, ask your doctor first.',
      },
      {
        question: 'How does Cash on Delivery (COD) work across Pakistan?',
        answer:
          'We deliver nationwide to all cities in Pakistan within 2–5 working days via Cash on Delivery after WhatsApp confirmation. Free delivery on orders Rs 1,999+ (Rs 250 flat delivery below Rs 1,999).',
      },
      {
        question: 'How should I store Chukandar Powder and what is its shelf life?',
        answer:
          'Reseal the pouch tightly in a cool, dry place away from moisture and sunlight, and always use a dry spoon. Shelf life is 12–18 months from the batch packing date on the label.',
      },
    ],
  },
  'moringa-capsules': {
    title:
      'Moringa Capsules 50 (Sohanjna) Price in Pakistan — Rs. 699 | NutraStation',
    description:
      'Moringa capsules price in Pakistan is Rs. 699 (50 Capsules). Buy pure Sohanjna capsules online with nationwide Cash on Delivery, daily dosage + honest reviews.',
    h1: 'Moringa Powder Capsules (Sohanjna)',
    urduName: 'Sohanjna',
    intro:
      'Looking for the moringa capsules price in Pakistan? NutraStation 100% pure organic Moringa Capsules (Sohanjna, 50 Capsules) are Rs. 699 with Cash on Delivery across Pakistan in 2–5 working days.',
    imageAlts: [
      'Moringa capsules price in Pakistan Rs 699 — NutraStation 50 Capsules Sohanjna pack',
      'Pure Sohanjna capsules 50 count morning wellness routine NutraStation Pakistan',
    ],
    crossLinks: [
      {
        slug: 'beetroot-powder',
        anchorText: 'Add Beetroot Powder to your morning routine',
        note: 'Popular morning pairing alongside Sohanjna capsules',
      },
    ],
    faqs: [
      {
        question: 'Sohanjna ke fayde kya hain aur moringa capsules kese use karein?',
        answer:
          'Sohanjna (Moringa oleifera) leaves naturally offer plant vitamins, minerals, and antioxidants for an easy daily morning routine. Take 1 to 2 capsules a day with a glass of water after breakfast or lunch.',
      },
      {
        question: 'What is the moringa capsules price in Pakistan (50 Capsules)?',
        answer:
          'NutraStation Sohanjna Capsules (50 Capsules) cost Rs. 699 in Pakistan (original price Rs. 899). They are also included inside The Everyday Energy Pack (Rs. 1,499) and 5 Roots of Wellness (Rs. 1,999).',
      },
      {
        question: 'Do Sohanjna capsules have a bitter taste?',
        answer:
          'No—the pure organic moringa leaf powder is enclosed inside vegetarian cellulose capsules, so you get zero leafy bitterness when swallowing with water.',
      },
      {
        question: 'Are Moringa Capsules safe for everyone?',
        answer:
          'Our capsules contain pure moringa leaf powder with no fillers. If you are pregnant, breastfeeding, taking any medication, or managing diabetes or another health condition, ask your doctor first.',
      },
      {
        question: 'How does Cash on Delivery work across Pakistan?',
        answer:
          'Orders ship nationwide within 2–5 working days via Cash on Delivery after WhatsApp confirmation. Free delivery on orders Rs 1,999+ (Rs 250 below Rs 1,999).',
      },
      {
        question: 'How should I store Moringa Capsules and what is the expiry?',
        answer:
          'Store the sealed pack in a cool, dry cabinet below 25°C away from humidity and direct sunlight. Shelf life is 18 months from packaging (see batch date on pack).',
      },
    ],
  },
  'turmeric-powder': {
    title:
      'Organic Turmeric Powder (Haldi) 50g/100g Price in Pakistan | NutraStation',
    description:
      'Turmeric powder price in Pakistan: Haldi 50g Rs. 250 & 100g Rs. 399. Pure stone-ground haldi for golden milk & daily routines, COD nationwide + honest reviews.',
    h1: 'Organic Turmeric Powder (Haldi)',
    urduName: 'Haldi',
    intro:
      'Compare pure turmeric powder price in Pakistan: NutraStation stone-ground Organic Turmeric Powder (Haldi) is Rs. 250 for 50g and Rs. 399 for 100g—delivered across Pakistan via Cash on Delivery in 2–5 working days.',
    imageAlts: [
      'Turmeric powder price in Pakistan — NutraStation pure organic Haldi 50g and 100g',
      'Haldi wala doodh golden milk organic turmeric powder Pakistan NutraStation',
    ],
    crossLinks: [
      {
        slug: 'golden-glow',
        anchorText: 'Try Golden Glow Kasturi haldi face mask for glowing skin',
        note: 'External haldi skincare formulated to rinse cleanly',
      },
    ],
    faqs: [
      {
        question: 'Asli haldi kese pehchanein?',
        answer:
          'Pure organic haldi has a warm, earthy aroma and a rich deep-orange-gold colour rather than neon yellow dye. In warm water, pure ground haldi slowly settles leaving a light golden tint, whereas chalky starch or artificial dyes leave heavy cloudy sediment or neon streaks.',
      },
      {
        question: 'Haldi wala doodh kese banayein?',
        answer:
          'Warm 1 cup of milk on low heat, stir in ¼ to ½ teaspoon of NutraStation Organic Haldi with a pinch of black pepper (and optionally a tiny pinch of ginger powder or honey), simmer for 2 minutes, and enjoy as a comforting evening ritual.',
      },
      {
        question: 'What is the haldi powder price in Pakistan (50g and 100g)?',
        answer:
          'NutraStation Organic Turmeric Powder is Rs. 250 for 50g (compare Rs. 450) and Rs. 399 for 100g (compare Rs. 599). Free delivery applies on orders Rs 1,999+.',
      },
      {
        question: 'Should I ask a doctor before taking daily haldi drinks?',
        answer:
          'While safe in normal home cooking amounts, if you are pregnant, breastfeeding, taking medication, or managing diabetes or another medical condition, ask your doctor first before adding daily concentrated turmeric.',
      },
      {
        question: 'How fast is Cash on Delivery for Organic Haldi in Pakistan?',
        answer:
          'We dispatch nationwide after WhatsApp confirmation for 2–5 working day COD delivery. Free delivery on orders Rs 1,999+ (Rs 250 shipping below Rs 1,999).',
      },
      {
        question: 'How do I store Organic Turmeric Powder and how long does it last?',
        answer:
          'Seal tightly in an airtight jar or its zip pouch away from kitchen steam and direct sun. Stored properly, it stays aromatic for 18 months from packing.',
      },
    ],
  },
  'ginger-powder': {
    title:
      'Ginger Powder 30g (Adrak Powder) Price in Pakistan — Rs. 499 | NutraStation',
    description:
      'Ginger powder price in Pakistan is Rs. 499 (30g). Pure organic Adrak powder for kahwa, chai & cooking, COD nationwide, how to use + honest reviews.',
    h1: 'Ginger Powder (Adrak Powder)',
    urduName: 'Adrak Powder',
    intro:
      'Check the ginger powder price in Pakistan: NutraStation pure dried Ginger Powder (Adrak Powder, 30g) is Rs. 499 with nationwide Cash on Delivery in 2–5 working days and free delivery on orders Rs 1,999+.',
    imageAlts: [
      'Ginger powder price in Pakistan Rs 499 — NutraStation 30g Adrak powder pack',
      'Pure organic Adrak powder for adrak wali chai and daily wellness NutraStation',
    ],
    crossLinks: [
      {
        slug: 'turmeric-powder',
        anchorText: 'Pair Adrak with Organic Haldi for warm evening drinks',
        note: 'Classic winter & evening pantry duo',
      },
    ],
    faqs: [
      {
        question: 'Adrak powder ke fayde kya hain aur adrak wali chai kese banayein?',
        answer:
          'Dried adrak powder adds natural warmth and comforting flavour to daily teas and meals without peeling fresh root. For adrak wali chai, simmer 1 cup of water and milk with tea leaves and add a small pinch (1/8 to ¼ tsp) of NutraStation Ginger Powder before straining.',
      },
      {
        question: 'What is the adrak powder price in Pakistan (30g)?',
        answer:
          'NutraStation Organic Ginger Powder (30g) is Rs. 499 in Pakistan (original price Rs. 699). It is also part of the 5 Roots of Wellness superfood bundle (Rs. 1,999 with free delivery).',
      },
      {
        question: 'What does dried Ginger Powder taste like?',
        answer:
          'It has a bright, zesty, warming ginger flavour and concentrated spicy aroma—so a small pinch goes a long way in chai, kahwa, or curries.',
      },
      {
        question: 'Are there any safety precautions for daily Ginger Powder?',
        answer:
          'It is 100% pure dried ginger root with zero additives. If you are pregnant, breastfeeding, taking any medication, or managing diabetes or another health condition, ask your doctor first.',
      },
      {
        question: 'Is Cash on Delivery available across Pakistan?',
        answer:
          'Yes! Cash on Delivery is available nationwide in 2–5 working days after WhatsApp order confirmation. Free delivery on orders Rs 1,999+ (Rs 250 flat shipping below Rs 1,999).',
      },
      {
        question: 'How should I store Adrak Powder and what is its shelf life?',
        answer:
          'Keep the pouch tightly sealed in a cool, dry cupboard away from stove steam so the fine powder stays free-flowing. Best used within 18 months of packaging.',
      },
    ],
  },
  'herbal-bliss-tea': {
    title: 'Herbal Tea Price in Pakistan — Rs. 599 | NutraStation',
    description:
      'Herbal tea price in Pakistan is Rs. 599 (50g). Caffeine-free evening herbal tea with chamomile, lemongrass, fennel & mint. COD nationwide + honest reviews.',
    h1: 'Herbal Bliss Tea (Evening Herbal Tea)',
    urduName: 'Herbal Qahwa',
    intro:
      'Looking for an evening herbal tea price in Pakistan? NutraStation Herbal Bliss Tea (50g) is Rs. 599—a 100% caffeine-free botanical qahwa for your calming evening ritual, shipped across Pakistan with Cash on Delivery.',
    imageAlts: [
      'Herbal tea price in Pakistan Rs 599 — NutraStation Herbal Bliss Tea 50g pouch',
      'Caffeine-free evening herbal tea ritual with chamomile lemongrass fennel mint',
    ],
    crossLinks: [
      {
        slug: 'ginger-powder',
        anchorText: 'Add a pinch of Ginger Powder to warm herbal kahwa',
        note: 'Warming spice companion for your evening cup',
      },
    ],
    faqs: [
      {
        question: 'Raat ko herbal tea peene ke fayde kya hain?',
        answer:
          'Steeping a caffeine-free chamomile, lemongrass, fennel (saunf), and mint blend at night is a soothing evening ritual after dinner—helping you unwind comfortably without tea or coffee caffeine keeping you awake.',
      },
      {
        question: 'What is the herbal tea price in Pakistan (50g)?',
        answer:
          'One 50g pack of NutraStation Herbal Bliss Tea is Rs. 599 in Pakistan (compare Rs. 799) and brews around 25–30 warm cups.',
      },
      {
        question: 'How do I brew Herbal Bliss Tea and what does it taste like?',
        answer:
          'Steep 1 teaspoon in 1 cup of freshly boiled water for 5–7 minutes covered, then strain. It tastes gently floral and minty-sweet from fennel and lemongrass, with zero artificial flavouring.',
      },
      {
        question: 'Is Herbal Bliss Tea safe to drink every evening?',
        answer:
          'Our blend contains whole natural herbs without caffeine or additives. If you are pregnant, breastfeeding, taking any medication, or managing diabetes or another health condition, ask your doctor first.',
      },
      {
        question: 'How does Cash on Delivery work across Pakistan?',
        answer:
          'We deliver nationwide in 2–5 working days via Cash on Delivery after WhatsApp confirmation. Free delivery on orders Rs 1,999+ (Rs 250 below Rs 1,999).',
      },
      {
        question: 'How should I store Herbal Bliss Tea and what is its expiry?',
        answer:
          'Keep the pack sealed airtight in a cool, dark cupboard away from humidity and strong spice odours. Shelf life is 12–18 months from packing.',
      },
    ],
  },
  'dust-glow': {
    title:
      'Ubtan Powder Face Mask 50g (Dust Glow) Price in Pakistan — Rs. 399 | NutraStation',
    description:
      'Ubtan powder price in Pakistan is Rs. 399 (50g). Buy bridal ubtan (Dust Glow) with besan, sandalwood, haldi & rose petal in Pakistan. COD nationwide + reviews.',
    h1: 'Dust Glow (Herbal Ubtan Powder Face Mask)',
    urduName: 'Bridal Ubtan',
    intro:
      'Checking the ubtan powder price in Pakistan? NutraStation Dust Glow bridal ubtan face mask (50g) is Rs. 399—handcrafted with chickpea flour (besan), sandalwood, turmeric, orange peel, rose petal, and multani mitti with nationwide Cash on Delivery.',
    imageAlts: [
      'Ubtan powder price in Pakistan Rs 399 — NutraStation Dust Glow 50g pack',
      'Traditional bridal ubtan Pakistan Dust Glow herbal face mask application',
    ],
    crossLinks: [
      {
        slug: 'golden-glow',
        anchorText: 'Compare with Golden Glow Kasturi haldi face pack',
        note: 'Explore another traditional botanical mask for glowing skin',
      },
    ],
    faqs: [
      {
        question: 'Ubtan lagane ka tarika kya hai aur kitni der lagana chahiye?',
        answer:
          'Mix 1–2 teaspoons of Dust Glow Ubtan with rose water (for oily skin) or milk/yogurt (for normal to dry skin) into a smooth paste. Apply evenly to a clean face for 10–15 minutes—just until comfortable, before it cracks—then rinse gently with lukewarm water 1–2 times a week.',
      },
      {
        question: 'What is the ubtan powder price in Pakistan (50g)?',
        answer:
          'Dust Glow (50g) is Rs. 399 in Pakistan (original price Rs. 599), or save with all five masks in the 5 Shades of Glow Gift Box (Rs. 1,499).',
      },
      {
        question: 'What does Dust Glow Ubtan smell and feel like? (External use only)',
        answer:
          'Dust Glow is for external skincare use only (not edible). It carries a natural rose-and-sandalwood scent with fine herbal grains for gentle exfoliation.',
      },
      {
        question: 'Is this bridal ubtan safe for sensitive skin?',
        answer:
          'It contains 100% natural botanicals without synthetic perfume or bleach. Perform a 24-hour patch test first; if you are pregnant, breastfeeding, taking skin medication, or have a skin condition, ask your doctor first.',
      },
      {
        question: 'How fast is Cash on Delivery across Pakistan?',
        answer:
          'Delivered nationwide within 2–5 working days via Cash on Delivery after WhatsApp confirmation. Free delivery on orders Rs 1,999+ (Rs 250 below Rs 1,999).',
      },
      {
        question: 'How should I store Dust Glow and what is its shelf life?',
        answer:
          'Keep the dry powder sealed in a cool, dry place away from bathroom steam. Unmixed powder lasts 18 months from the batch date on the pack.',
      },
    ],
  },
  'earth-glow': {
    title:
      'Multani Mitti Face Mask 50g (Earth Glow) Price in Pakistan — Rs. 299 | NutraStation',
    description:
      'Multani mitti price in Pakistan: Earth Glow 50g Rs. 299 & 100g Rs. 499. Pure Multani Mitti for oily skin & pores, COD nationwide, how to mix + honest reviews.',
    h1: 'Earth Glow (100% Pure Multani Mitti Face Mask)',
    urduName: 'Multani Mitti',
    intro:
      'Check the Multani Mitti price in Pakistan: NutraStation Earth Glow 100% natural Multani Mitti for oily skin is Rs. 299 (50g) and Rs. 499 (100g), shipped across Pakistan via Cash on Delivery in 2–5 working days.',
    imageAlts: [
      'Multani mitti price in Pakistan Rs 299 — NutraStation Earth Glow 50g pack',
      'Pure Multani Mitti for oily skin face mask ritual NutraStation Pakistan',
    ],
    crossLinks: [
      {
        slug: 'citrus-glow',
        anchorText: 'Alternate oily-skin days with Citrus Glow face scrub',
        note: 'Botanical oil-control pairing',
      },
    ],
    faqs: [
      {
        question: 'Multani mitti lagane ka tarika kya hai aur is me kya milayein?',
        answer:
          'For oily skin, mix 1–2 teaspoons of Earth Glow Multani Mitti with pure rose water (arq-e-gulab) or plain water into a smooth paste; for normal or sensitive skin, mix with yogurt or milk. Apply to the face or T-zone, rinse when 70–80% dry before it cracks, and apply a light moisturizer.',
      },
      {
        question: 'What is the multani mitti price in Pakistan (50g and 100g)?',
        answer:
          'Earth Glow Pure Multani Mitti is Rs. 299 for 50g (compare Rs. 499) and Rs. 499 for 100g. It is also included inside the 5 Shades of Glow box (Rs. 1,499).',
      },
      {
        question: 'What does Earth Glow smell and feel like? (External use only)',
        answer:
          'Strictly for topical facial use (not edible), it has a clean cooling mineral scent and gives oily skin a refreshed, matte finish.',
      },
      {
        question: 'Is Multani Mitti safe if I have sensitive skin?',
        answer:
          'Pure Fuller’s earth absorbs oil strongly, so rinse before it dries completely and patch test 24 hours before first use. If you are pregnant, breastfeeding, using prescription skin medication, or have a medical condition, ask your doctor first.',
      },
      {
        question: 'How does Cash on Delivery work across Pakistan?',
        answer:
          'Nationwide Cash on Delivery arrives in 2–5 working days after WhatsApp confirmation. Free delivery on orders Rs 1,999+ (Rs 250 below Rs 1,999).',
      },
      {
        question: 'How should I store Multani Mitti and what is its expiry?',
        answer:
          'Reseal tightly in a dry cupboard away from moisture. Dry mineral clay stays fresh for up to 24 months; discard any leftover wet paste after use.',
      },
    ],
  },
  'beet-glow': {
    title:
      'Beetroot Face Mask 50g (Beet Glow) Price in Pakistan — Rs. 399 | NutraStation',
    description:
      'Beetroot face mask price in Pakistan is Rs. 399 (50g). Buy Chukandar face mask (Beet Glow) with rose petal & kaolin clay, COD nationwide + honest reviews.',
    h1: 'Beet Glow (Beetroot & Chukandar Face Mask)',
    urduName: 'Chukandar Face Mask',
    intro:
      'Looking for the beetroot face mask price in Pakistan? NutraStation Beet Glow Chukandar face mask (50g) is Rs. 399—blended with pure dried beetroot, rose petal powder, and gentle kaolin clay with Cash on Delivery nationwide.',
    imageAlts: [
      'Beetroot face mask price in Pakistan Rs 399 — NutraStation Beet Glow 50g pack',
      'Chukandar face mask Pakistan for glowing skin ritual NutraStation',
    ],
    crossLinks: [
      {
        slug: 'beetroot-powder',
        anchorText: 'Add Beetroot Powder inside-out to your morning routine',
        note: 'Chukandar inside-out routine: drink in smoothies, mask externally',
      },
      {
        slug: '5-shades-of-glow',
        anchorText: 'Save with the 5 Shades of Glow mask set',
        note: 'Includes Beet Glow plus 4 other natural masks',
      },
    ],
    faqs: [
      {
        question: 'Chukandar chehre par lagane ke fayde kya hain?',
        answer:
          'In an external skincare routine, pure dried chukandar (beetroot) combined with rose petal powder and mild kaolin clay gently polishes dull skin for a fresh, rosy-looking glow without synthetic dyes or bleaches. Pair it with our drinkable Beetroot Powder for an inside-out daily habit.',
      },
      {
        question: 'What is the beetroot face mask price in Pakistan (50g)?',
        answer:
          'Beet Glow (50g) costs Rs. 399 in Pakistan (original price Rs. 599), and is also included in the 5 Shades of Glow gift box at Rs. 1,499.',
      },
      {
        question: 'How do I use Beet Glow and what does it smell like? (External use only)',
        answer:
          'Mix 1 teaspoon with yogurt or rose water for 10 minutes and rinse gently. Formulated for topical skincare only (not for eating), it has a subtle floral rose-and-beetroot scent.',
      },
      {
        question: 'Is Beet Glow safe for sensitive skin?',
        answer:
          'Kaolin clay is mild for most skin types. Always patch test 24 hours before first use; if you are pregnant, breastfeeding, taking skin medication, or managing any skin condition, ask your doctor first.',
      },
      {
        question: 'How fast is Cash on Delivery in Pakistan?',
        answer:
          'We deliver across Pakistan in 2–5 working days on Cash on Delivery after WhatsApp confirmation. Free delivery on orders Rs 1,999+ (Rs 250 below Rs 1,999).',
      },
      {
        question: 'How should I store Beet Glow and what is the expiry?',
        answer:
          'Keep sealed tightly away from bathroom steam and direct sun so natural beetroot colour stays vibrant. Shelf life is 12–18 months from packing.',
      },
    ],
  },
  'citrus-glow': {
    title: 'Citrus Face Mask 50g Price in Pakistan — Rs. 399 | NutraStation',
    description:
      'Citrus face mask price in Pakistan is Rs. 399 (50g). Orange peel, lemon peel, sandalwood & chickpea flour scrub/mask for oily skin, COD nationwide + reviews.',
    h1: 'Citrus Glow (Citrus Face Mask)',
    urduName: 'Citrus Face Mask',
    intro:
      'Check the citrus face mask price in Pakistan: NutraStation Citrus Glow (50g) is Rs. 399—crafted from sun-dried orange peel powder, lemon peel, sandalwood, and chickpea flour with Cash on Delivery across Pakistan.',
    imageAlts: [
      'Citrus face mask price in Pakistan Rs 399 — NutraStation Citrus Glow 50g pack',
      'Sun-dried orange peel citrus face mask for oily skin NutraStation Pakistan',
    ],
    crossLinks: [
      {
        slug: 'earth-glow',
        anchorText: 'Rotate with Earth Glow Multani Mitti on oily skin days',
        note: 'Complements citrus oil-control exfoliation',
      },
    ],
    faqs: [
      {
        question: 'Citrus face mask ke fayde kya hain?',
        answer:
          'Blended with sun-dried orange peel (a natural source of vitamin C), lemon peel, sandalwood, and chickpea flour, Citrus Glow gently lifts daily dirt and excess oil for a refreshed, clean look—ideal for oily skin routines.',
      },
      {
        question: 'What is the citrus face mask price in Pakistan (50g)?',
        answer:
          'NutraStation Citrus Glow (50g) is Rs. 399 in Pakistan (compare Rs. 599), and is also included in the 5 Shades of Glow 5-mask box (Rs. 1,499).',
      },
      {
        question: 'How do I apply Citrus Glow and what is its texture? (External use only)',
        answer:
          'Mix 1 teaspoon with rose water or raw milk, massage lightly in circular motions, leave on for 5 minutes, and rinse cleanly. For external skincare use only (not edible), it has a crisp citrus-and-sandalwood aroma.',
      },
      {
        question: 'Is Citrus Glow safe for sensitive skin?',
        answer:
          'Citrus peels can feel tingly on delicate skin. Do a 24-hour patch test first, avoid the eye area, and apply sunscreen during the day. If you are pregnant, breastfeeding, using skin medication, or have a skin condition, ask your doctor first.',
      },
      {
        question: 'How does Cash on Delivery work across Pakistan?',
        answer:
          'Delivered nationwide within 2–5 working days via Cash on Delivery after WhatsApp confirmation. Free delivery on orders Rs 1,999+ (Rs 250 flat rate below Rs 1,999).',
      },
      {
        question: 'How should Citrus Glow be stored and when does it expire?',
        answer:
          'Store sealed dry in a cool cupboard out of direct sunlight. Stored properly, it stays fresh for 18 months from packing.',
      },
    ],
  },
  'golden-glow': {
    title:
      'Haldi Face Mask 50g (Golden Glow) Price in Pakistan — Rs. 399 | NutraStation',
    description:
      'Haldi face pack price in Pakistan is Rs. 399 (50g). Buy Golden Glow turmeric face mask with wild Kasturi haldi, sandalwood & besan, COD nationwide + reviews.',
    h1: 'Golden Glow (Kasturi Haldi Face Mask)',
    urduName: 'Haldi Face Mask',
    intro:
      'Check the haldi face pack price in Pakistan: NutraStation Golden Glow turmeric face mask (50g) is Rs. 399—crafted with wild Kasturi haldi, sandalwood, and chickpea flour (besan) with nationwide Cash on Delivery.',
    imageAlts: [
      'Haldi face pack price in Pakistan Rs 399 — NutraStation Golden Glow 50g pack',
      'Turmeric face mask Pakistan Kasturi haldi skincare ritual NutraStation',
    ],
    crossLinks: [
      {
        slug: 'turmeric-powder',
        anchorText: 'Explore edible Organic Turmeric Powder (Haldi) for golden milk',
        note: 'Separate culinary-grade Haldi for drinks & cooking',
      },
      {
        slug: 'dust-glow',
        anchorText: 'Pair with Dust Glow herbal ubtan for event prep',
        note: 'Traditional besan & sandalwood exfoliating ubtan',
      },
    ],
    faqs: [
      {
        question:
          'Haldi chehre par lagane ke fayde kya hain aur chehra peela ho jaye to kya karein?',
        answer:
          'Golden Glow uses wild Kasturi haldi (cosmetic turmeric chosen specifically to minimize yellow staining) alongside sandalwood and besan to soothe your skin and support a natural golden glow. To avoid any leftover tint, mix 1 teaspoon with milk, yogurt, or aloe vera gel, rinse after 10–12 minutes with cool water, and gently wipe with a rose-water cotton pad or milk cleanser if needed.',
      },
      {
        question: 'What is the haldi face pack price in Pakistan (50g)?',
        answer:
          'NutraStation Golden Glow Turmeric Face Mask (50g) is Rs. 399 in Pakistan (original price Rs. 599), or get it inside the 5 Shades of Glow box (Rs. 1,499).',
      },
      {
        question: 'What does Golden Glow smell and feel like? (External use only)',
        answer:
          'Strictly for topical facial use (not for cooking—shop our Organic Turmeric Powder for kitchen/haldi milk use). It has a warm sandalwood-and-besan paste texture.',
      },
      {
        question: 'Is this turmeric face mask safe for reactive skin?',
        answer:
          'It contains zero artificial dyes or harsh bleaching agents. Perform a 24-hour patch test first; if you are pregnant, breastfeeding, using skin medication, or managing a skin condition, ask your doctor first.',
      },
      {
        question: 'How does Cash on Delivery work across Pakistan?',
        answer:
          'Nationwide Cash on Delivery arrives in 2–5 working days after WhatsApp confirmation. Free delivery on orders Rs 1,999+ (Rs 250 below Rs 1,999).',
      },
      {
        question: 'How should I store Golden Glow and what is its expiry?',
        answer:
          'Keep tightly sealed away from bathroom humidity and sunlight. Stored dry, it stays fresh for 18 months from packing.',
      },
    ],
  },
  'everyday-energy-pack': {
    title:
      'Beetroot + Turmeric + Moringa Combo — Everyday Energy Pack Rs. 1,499 | NutraStation Pakistan',
    description:
      'Superfood bundle price in Pakistan: Beetroot (Chukandar) 100g + Turmeric (Haldi) 100g + Moringa (Sohanjna) 50 Capsules for Rs. 1,499. COD nationwide + reviews.',
    h1: 'The Everyday Energy Pack (Beetroot, Haldi & Sohanjna Combo)',
    urduName: 'Chukandar, Haldi & Sohanjna Pack',
    intro:
      'Shop our popular beetroot turmeric moringa combo in Pakistan for a superfood bundle price of Rs. 1,499 (save 21% off Rs. 1,897)—pairing Beetroot Powder (Chukandar) 100g, Organic Turmeric Powder (Haldi) 100g, and Moringa Capsules (Sohanjna) 50 Capsules with Cash on Delivery nationwide.',
    imageAlts: [
      'Beetroot turmeric moringa combo Pakistan — Everyday Energy Pack Rs 1,499',
      'Chukandar haldi and sohanjna superfood bundle morning routine NutraStation',
      'Included Chukandar Beetroot Powder 100g in Everyday Energy Pack',
      'Included Organic Haldi Turmeric Powder 100g in Everyday Energy Pack',
      'Included Sohanjna Moringa Capsules 50 Capsules in Everyday Energy Pack',
    ],
    faqs: [
      {
        question: 'Chukandar, haldi aur sohanjna combo roz kese use karein?',
        answer:
          'For a simple daily routine: take 1–2 sohanjna (moringa) capsules with water after breakfast, mix 1 teaspoon chukandar (beetroot) powder into water, juice, or a smoothie once a day, and stir ½ teaspoon organic haldi (turmeric) into warm milk or meals in the evening.',
      },
      {
        question: 'What is this superfood bundle price in Pakistan and what is inside?',
        answer:
          'The Everyday Energy Pack is Rs. 1,499 in Pakistan (worth Rs. 1,897 separately, saving 21%). Inside you get Beetroot Powder (Chukandar, 100g), Organic Turmeric Powder (Haldi, 100g), and Moringa Capsules (Sohanjna, 50 Capsules).',
      },
      {
        question: 'What do the 3 items inside taste like?',
        answer:
          'Chukandar powder is mildly sweet and earthy (mix with lemon or honey in water/smoothie if it feels slightly karwa), haldi powder is warm and golden for milk or food, and sohanjna capsules are tasteless vegetarian capsules.',
      },
      {
        question: 'Are there any safety precautions before using all three together?',
        answer:
          'All three items are 100% organic single-ingredient herbs with zero fillers. If you are pregnant, breastfeeding, taking any medication, or managing diabetes or another health condition, ask your doctor first.',
      },
      {
        question: 'How does Cash on Delivery and shipping work?',
        answer:
          'Delivered across Pakistan in 2–5 working days via Cash on Delivery. Standard shipping is Rs 250, or add Rs 500+ to unlock free delivery on orders Rs 1,999+.',
      },
      {
        question: 'How should I store the combo packs and what is the shelf life?',
        answer:
          'Seal each pouch tightly after use in a cool, dry cupboard away from moisture and sunlight. Shelf life is 12–18 months from the batch date on each pack.',
      },
    ],
  },
  '5-shades-of-glow': {
    title:
      '5 Face Masks Gift Box (Ubtan, Multani Mitti, Haldi) Rs. 1,499 | NutraStation',
    description:
      'Face mask gift box price in Pakistan is Rs. 1,499. Natural face mask set online (5 x 50g: Ubtan, Multani Mitti, Haldi, Beetroot, Citrus), COD nationwide + reviews.',
    h1: '5 Shades of Glow (5 Herbal Face Masks Gift Box)',
    urduName: '5 Face Masks Gift Box',
    intro:
      'Compare the face mask gift box price in Pakistan: order the 5 Shades of Glow natural face mask set online in Pakistan for Rs. 1,499 (save 21% off Rs. 1,895)—including Dust Glow Ubtan, Earth Glow Multani Mitti, Golden Glow Haldi, Beet Glow, and Citrus Glow (5 × 50g) with Cash on Delivery.',
    imageAlts: [
      'Face mask gift box price in Pakistan Rs 1,499 — 5 Shades of Glow set',
      'Natural face mask set online Pakistan for glowing skin and oily skin routines',
    ],
    faqs: [
      {
        question: '5 face masks haftay me kese use karein, konsa kab lagayein?',
        answer:
          'Rotate 2–3 masks per week based on what your skin needs: use Earth Glow (Multani Mitti) on oily-skin days, Dust Glow (Ubtan) for weekly gentle exfoliation or event prep, Citrus Glow after dusty outdoor days, Beet Glow for a fresh morning routine, and Golden Glow (Haldi) when you want calm evening care.',
      },
      {
        question: 'What is the face mask gift box price in Pakistan?',
        answer:
          'The 5 Shades of Glow Box (five 50g packs = 250g total) is Rs. 1,499 in Pakistan instead of Rs. 1,895 individually (21% bundle savings).',
      },
      {
        question: 'What are these masks made of and how do they feel? (External use only)',
        answer:
          'All five blends are strictly for topical facial use (non-edible), combining whole herbs, clays, besan, sandalwood, and dried peels with zero synthetic perfume.',
      },
      {
        question: 'Are all 5 masks safe for sensitive skin?',
        answer:
          'Every blend uses natural ingredients without harsh bleaching chemicals. Patch test each blend 24 hours before full facial use; if you are pregnant, breastfeeding, using skin medication, or have a skin condition, ask your doctor first.',
      },
      {
        question: 'How does Cash on Delivery work across Pakistan?',
        answer:
          'Delivered nationwide within 2–5 working days via Cash on Delivery. Shipping is Rs 250 for the box alone, or unlock free delivery on orders Rs 1,999+ by adding one extra favourite.',
      },
      {
        question: 'How should I store the 5 mask packs and when do they expire?',
        answer:
          'Reseal each dry pouch tightly away from bathroom steam and moisture. Unmixed powders stay fresh for 18 months from packing.',
      },
    ],
  },
  '5-roots-of-wellness': {
    title:
      '5 Roots of Wellness Superfood Bundle Rs. 1,999 | NutraStation Pakistan',
    description:
      'Superfood gift box price in Pakistan is Rs. 1,999 with free delivery. Wellness bundle Pakistan COD: Haldi, Adrak, Chukandar, Sohanjna 50 Capsules & Herbal Tea.',
    h1: '5 Roots of Wellness (5 Superfoods & Herbs Gift Box)',
    urduName: '5 Organic Superfoods Bundle',
    intro:
      'Check our superfood gift box price in Pakistan: the 5 Roots of Wellness bundle is Rs. 1,999 (save 33% off Rs. 2,995) with nationwide Cash on Delivery and free delivery on orders Rs. 1,999+—uniting Turmeric 50g, Ginger 30g, Beetroot 100g, Moringa 50 Capsules, and Herbal Bliss Tea 50g.',
    imageAlts: [
      'Superfood gift box price in Pakistan Rs 1,999 — 5 Roots of Wellness COD bundle',
      'Wellness bundle Pakistan COD morning and evening superfood routine NutraStation',
    ],
    faqs: [
      {
        question: '5 Roots of Wellness roz kese use karein?',
        answer:
          'Build an easy morning-to-evening routine: take 1–2 Moringa (Sohanjna) capsules with water after breakfast, mix 1 tsp Beetroot (Chukandar) powder in water or a smoothie before lunch, add Organic Haldi and Adrak powder to warm milk or meals during the day, and wind down with caffeine-free Herbal Bliss Tea as your evening ritual.',
      },
      {
        question: 'What is the superfood gift box price in Pakistan and does it get free delivery?',
        answer:
          '5 Roots of Wellness is Rs. 1,999 in Pakistan (worth Rs. 2,995 separately—a 33% saving) and automatically qualifies for free delivery on orders Rs. 1,999+ nationwide.',
      },
      {
        question: 'What do the 5 products inside taste like?',
        answer:
          'Beetroot is earthy-sweet (great with lemon or honey), Turmeric and Ginger add warm spice to chai or golden milk, Herbal Bliss Tea is floral and minty without caffeine, and Moringa Capsules are tasteless plant capsules.',
      },
      {
        question: 'Are there any safety precautions for this wellness bundle?',
        answer:
          'Every item is 100% pure botanical food with zero artificial fillers. If you are pregnant, breastfeeding, taking any medication, or managing diabetes or another health condition, ask your doctor first.',
      },
      {
        question: 'How does Cash on Delivery work across Pakistan?',
        answer:
          'Orders dispatch within 24 hours after WhatsApp confirmation and reach all major cities and towns in Pakistan in 2–5 working days via COD—with free delivery on orders Rs. 1,999+ included.',
      },
      {
        question: 'How should I store the 5 packs and what is the shelf life?',
        answer:
          'Keep every pack sealed tightly in a cool, dry cabinet away from moisture and sunlight. Shelf life is 12–18 months from batch packing.',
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
      'Shop organic superfoods in Pakistan: beetroot, moringa & turmeric powder Pakistan (Beetroot 100g Rs. 799, Moringa 50 Capsules Rs. 699, Haldi from Rs. 250), Ginger & Herbal Tea. COD nationwide.',
    h1: 'NutraHealth — Organic Superfoods in Pakistan',
    bannerCopy:
      'Shop pure organic superfoods in Pakistan—featuring beetroot, moringa, and turmeric powder in Pakistan alongside dried ginger and evening herbal tea with nationwide Cash on Delivery.',
    canonicalPath: '/collections/nutrahealth',
  },
  nutraglow: {
    title: 'Natural Face Masks & Ubtan in Pakistan | NutraStation',
    description:
      'Buy natural face masks Pakistan and ubtan and face mask Pakistan online: Dust Glow Ubtan Rs. 399, Earth Glow Multani Mitti Rs. 299, Golden Glow Haldi, Beet Glow & Citrus Glow. COD nationwide.',
    h1: 'NutraGlow — Natural Face Masks & Ubtan',
    bannerCopy:
      'Discover natural face masks in Pakistan: small-batch ubtan and face mask blends crafted with Multani Mitti, Kasturi Haldi, beetroot, citrus peel, and besan for glowing and oily skin routines.',
    canonicalPath: '/collections/nutraglow',
  },
  combos: {
    title:
      'Organic Skincare & Superfood Combo Gift Boxes in Pakistan | NutraStation',
    description:
      'Shop superfood bundle Pakistan & face mask gift box Pakistan: Everyday Energy Pack (Rs. 1,499), 5 Shades of Glow Face Mask Box (Rs. 1,499), and 5 Roots of Wellness (Rs. 1,999).',
    h1: 'Combos — Superfood Bundles & Face Mask Gift Boxes',
    bannerCopy:
      'Save up to 33% on every superfood bundle in Pakistan and natural face mask gift box in Pakistan—packed fresh with nationwide Cash on Delivery and free delivery on orders Rs 1,999+.',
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
      'Explore all 13 NutraStation natural skincare face masks, ubtans, beetroot powder, moringa capsules, haldi, ginger, herbal tea & bundles in Pakistan with Cash on Delivery.',
    h1: 'Shop All Organic Products',
    bannerCopy:
      'Every NutraStation blend—from natural skincare masks and ubtans to organic superfoods in Pakistan and value gift boxes.',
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
      'Learn how to choose and mix natural ubtan, Multani Mitti, beetroot, citrus peel, and Kasturi haldi face masks for oily skin and glowing skin routines in Pakistan.',
    category: 'NutraGlow Guide',
    readTime: '4 min read',
    publishedAt: '2026-06-15',
    updatedAt: '2026-12-15',
    excerpt:
      'How to match traditional clay and herbal powder masks to oily skin, dullness, or event prep across humid summers and dry winters.',
    relatedSlugs: ['dust-glow', 'earth-glow', 'golden-glow', '5-shades-of-glow'],
    sections: [
      {
        heading: '1. Choose the right base for your skincare routine',
        body: [
          'Not every traditional powder serves the same purpose. Multani Mitti (Earth Glow, Rs. 299) strongly absorbs excess oil for oily skin routines in warm humid weather.',
          'Traditional herbal ubtan (Dust Glow, Rs. 399) blends chickpea flour (besan), sandalwood, rose petal, orange peel, and turmeric for gentle exfoliation and glowing skin before special events.',
        ],
      },
      {
        heading: '2. Pair dry powders with the right mixer',
        body: [
          'For oily skin, mix 1–2 teaspoons with pure rose water (arq-e-gulab). For dry winter skin, switch to raw milk, plain yogurt, or pure aloe vera gel.',
          'Always patch test on the jawline 24 hours first, and ask your doctor or dermatologist first if you are managing a skin condition or using prescription topical products.',
        ],
      },
    ],
  },
  {
    slug: 'health-benefits-of-moringa-sohanjna-capsules',
    title: 'Moringa (Sohanjna) Capsules: Simple Daily Morning Routine in Pakistan',
    metaTitle: 'Moringa (Sohanjna) 50 Capsules Usage Guide in Pakistan | NutraStation',
    description:
      'Learn how 50 organic moringa (Sohanjna) capsules fit into a balanced morning routine in Pakistan, plus safe daily usage and storage tips.',
    category: 'NutraHealth Guide',
    readTime: '3 min read',
    publishedAt: '2026-06-15',
    updatedAt: '2026-12-15',
    excerpt:
      'Why Sohanjna leaf powder capsules (50 Capsules) are a convenient whole-food step for busy Pakistani mornings without caffeine.',
    relatedSlugs: ['moringa-capsules', 'everyday-energy-pack', '5-roots-of-wellness'],
    sections: [
      {
        heading: 'Why Sohanjna is part of daily wellness routines',
        body: [
          'Shade-dried Moringa oleifera leaves naturally supply whole-food plant vitamins, minerals, and amino acids.',
          'NutraStation Moringa Capsules (50 Capsules, Rs. 699) enclose 100% pure leaf powder inside vegetarian capsules with zero synthetic binders.',
        ],
      },
      {
        heading: 'How to take Moringa Capsules safely',
        body: [
          'Take 1–2 capsules daily with water after breakfast or lunch as part of your morning routine. If you are pregnant, breastfeeding, taking any medication, or managing diabetes or another condition, ask your doctor first.',
        ],
      },
    ],
  },
  {
    slug: 'beetroot-powder-chukandar-stamina-circulation',
    title: 'Beetroot Powder (Chukandar) for Morning Smoothies & Active Routines',
    metaTitle: 'Beetroot Powder (Chukandar) Mixing & Daily Use Guide | NutraStation',
    description:
      'How dehydrated organic Beetroot Powder (Chukandar Powder, 100g) fits into morning routines in Pakistan, plus simple lemon & honey drink recipes.',
    category: 'NutraHealth Guide',
    readTime: '3 min read',
    publishedAt: '2026-06-15',
    updatedAt: '2026-12-15',
    excerpt:
      'From lemon-honey water to morning smoothies—how 1 teaspoon of pure dehydrated Chukandar powder fits effortlessly into busy days.',
    relatedSlugs: ['beetroot-powder', 'everyday-energy-pack', 'beet-glow'],
    sections: [
      {
        heading: 'Whole beetroot convenience without daily juicing',
        body: [
          'Fresh beetroots spoil quickly. Dehydrating organic roots into fine Beetroot Powder (100g, Rs. 799) keeps vibrant beetroot nutrition ready in seconds.',
        ],
      },
      {
        heading: 'How to mix Chukandar Powder so it tastes great',
        body: [
          'Stir 1 teaspoon into water, juice, or a fruit smoothie once a day. If pure beetroot water tastes slightly karwa to you, adding fresh lemon juice and a little honey balances the earthy flavour right away.',
        ],
      },
    ],
  },
  {
    slug: 'organic-haldi-golden-milk-and-ginger-guide',
    title: 'Organic Haldi & Adrak Powder: Haldi Wala Doodh & Evening Rituals',
    metaTitle: 'Organic Haldi Wala Doodh & Adrak Chai Guide | NutraStation',
    description:
      'Learn how to spot asli haldi and prepare soothing haldi wala doodh or adrak wali chai using pure stone-ground Organic Turmeric and Ginger Powder.',
    category: 'NutraHealth Guide',
    readTime: '4 min read',
    publishedAt: '2026-06-15',
    updatedAt: '2026-12-15',
    excerpt:
      'Simple tips to recognize pure haldi and make comforting bedtime haldi doodh or warming adrak chai at home in minutes.',
    relatedSlugs: ['turmeric-powder', 'ginger-powder', 'herbal-bliss-tea', '5-roots-of-wellness'],
    sections: [
      {
        heading: 'Haldi wala doodh in 3 minutes',
        body: [
          'Simmer 1 cup of dairy or plant milk with ¼–½ teaspoon NutraStation Organic Turmeric Powder (Haldi, Rs. 250 for 50g / Rs. 399 for 100g), a tiny pinch of Ginger Powder (Adrak, Rs. 499), and a crack of black pepper for a relaxing evening ritual.',
        ],
      },
      {
        heading: 'Purity checks & doctor-first note',
        body: [
          'Asli haldi carries a natural warm aroma and golden hue without neon dyes or cornstarch. If you are pregnant, breastfeeding, taking any medication, or managing diabetes or another health condition, ask your doctor first before taking daily concentrated spices.',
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
          'Place your order online without paying upfront. Our team confirms your order via WhatsApp before dispatch, dispatches within 24 hours, and delivers across Pakistan in 2–5 working days via courier.',
      },
      {
        question: 'How do I qualify for free delivery?',
        answer:
          'Free delivery on orders Rs 1,999+ nationwide! Orders below Rs 1,999 carry a flat Rs 250 nationwide shipping fee.',
      },
      {
        question: 'How can I track my NutraStation order?',
        answer:
          'Visit our Track Order page with your order number (e.g. NS1005) and mobile number, or message us on WhatsApp at +92325 8960036.',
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
        question: 'Should I ask a doctor before taking NutraHealth supplements?',
        answer:
          'Yes—if you are pregnant, breastfeeding, taking any medication, or managing diabetes or another health condition, ask your doctor first. For NutraGlow topical masks, perform a 24-hour patch test first and ask your doctor or dermatologist if you have a skin condition.',
      },
      {
        question: 'How should I store my masks and superfood powders?',
        answer:
          'Reseal every pouch tightly in a cool, dry cabinet away from moisture, steam, and direct sunlight. Always use a clean, dry spoon. Properly stored, powders stay fresh for 12–18 months from packing.',
      },
      {
        question: 'What if my parcel arrives damaged or with the wrong item?',
        answer:
          'Contact us on WhatsApp (+92325 8960036) or email sales@nutrastation.co within 48 hours of delivery with clear photos and we will send a free replacement right away.',
      },
    ],
  },
];
