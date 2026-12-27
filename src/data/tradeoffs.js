/**
 * "When buying direct isn't worth it": honest limits shown on every product page.
 * Every line restates a fact published elsewhere on the site (lead times on the
 * product, MOQ, sampling and supply-and-ship policy in sitewideFaqs and the handoff
 * policies). Do not add claims here that the site does not already make.
 */
const PHONE_SLUGS = new Set([
  'phone-replacement-screens-china-ireland',
  'phone-replacement-batteries-china-ireland',
  'phone-charging-ports-back-glass-cameras-china-ireland',
  'phone-accessories-wholesale-china-ireland',
  'refurbished-phones-wholesale-china-ireland',
]);

// Hair pages that take small first orders (owner, 2026-12-27).
const SMALL_ORDER_HAIR_SLUGS = new Set([
  'human-hair-extensions-wholesale-china',
  'private-label-hair-extensions-china',
  'genius-weft-hair-extensions-wholesale-china',
  'human-hair-toppers-wigs-wholesale-china',
]);

const lowerFirst = (t) => (/^[A-Z][a-z]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t);

export function tradeoffsFor(product) {
  const c = product.categorySlug;
  const isPhone = PHONE_SLUGS.has(product.slug);
  const items = [];

  if (isPhone) {
    items.push(product.slug === 'phone-accessories-wholesale-china-ireland'
      ? {
          title: 'You only want a few of each line',
          text: 'We sell accessories wholesale, by the batch. For a few pieces, a local wholesaler is quicker.',
        }
      : {
          title: 'You need one part for one repair',
          text: 'We sell phones and parts wholesale, by the batch. For a single part today, a local supplier is quicker.',
        });
  } else if (SMALL_ORDER_HAIR_SLUGS.has(product.slug)) {
    items.push({
      title: 'You have a client in the chair tomorrow',
      text: 'Parcels typically take 4–6 days to the UK and 7–10 working days to Ireland and Australia, and hair made to order takes longer. For tomorrow, buy locally and order from us for your next clients.',
    });
  } else {
    items.push({
      title: 'You need it in days, not weeks',
      text: `Factory lead time: ${lowerFirst(product.leadTime)}. If you need stock this week, buy it locally and order from the factory for the next run.`,
    });
  }

  if (c === 'construction-materials') {
    items.push({
      title: 'Your order is small',
      text: 'Construction-material orders typically start at €15,000, because the factory sets a minimum and a container has to be worth shipping. For a few pallets, a local merchant is simpler.',
    });
  } else if (SMALL_ORDER_HAIR_SLUGS.has(product.slug)) {
    items.push({
      title: 'You want one printed box in one custom shade',
      text: 'Sample packs and small first orders are fine. Printed packaging and custom shades have factory minimums, so they make sense once you know what sells.',
    });
  } else if (c !== 'machinery' && !isPhone) {
    items.push({
      title: 'Your order is small',
      text: 'Factory minimums mean typical orders run €3,000 to €10,000. For a handful of units, buying locally is simpler.',
    });
  }

  if (c === 'machinery') {
    items.push({
      title: 'You rely on a dealer for same-day parts and service',
      text: 'Buying from the factory means planning spares with the order. Weigh parts support, service and resale value against the saving before you commit.',
    });
  } else if (!isPhone) {
    items.push({
      title: 'You don\'t want to pay for samples',
      text: 'Samples cost money and add one to three weeks. We don\'t skip them: approving a sample is what stops a wrong order being made.',
    });
  }

  if (c === 'construction-materials') {
    items.push({
      title: 'The factory can\'t evidence the certification your project needs',
      text: 'We check the documents before you order. If the right certificates aren\'t there, we tell you, and you should buy from a supplier who has them.',
    });
  } else if (c === 'electronics' && !isPhone) {
    items.push({
      title: 'Your customers will only accept one named brand',
      text: 'We source factory and own-brand models. If a single brand name is what sells, buy through that brand\'s distributor.',
    });
  } else if (c === 'hospitality' || c === 'furniture') {
    items.push({
      title: 'You need the supplier to install it',
      text: 'We supply and ship. Your own contractor installs.',
    });
  } else if (c === 'packaging') {
    items.push({
      title: 'You sell mainly into Great Britain',
      text: 'Great Britain charges provisional anti-dumping duty of up to 52.97% on certain glass containers from China. If your jars are caught by it, a UK or non-Chinese supplier may work out cheaper, and we will tell you so.',
    });
  } else if (c === 'cutting-tools') {
    items.push({
      title: 'You only use a few blades a month',
      text: 'Merchant stock suits small, irregular buying. Factory-direct pays off when you buy for stock.',
    });
  }

  return items;
}
