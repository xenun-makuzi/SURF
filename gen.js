const fs = require('fs');

const products = [];

/* ---------- HELPERS ---------- */
const genId = (prefix, i) => `${prefix}-${String(i).padStart(2, '0')}`;

/* ---------- RACING SLIDES (30) ---------- */
for (let i = 1; i <= 30; i++) {
  products.push({
    id: genId('race', i),
    name: `Racing Water Slide ${i}`,
    category: 'Water Slides',
    sub_category: 'Racing Slides',
    price: 320 + i * 5,
    image: `race-${i}.jpg`,
    description: 'High-speed competitive racing slide.',
    specs: { Dimensions: '35ft L x 15ft W x 18ft H' },
    upsell_ids: ['gen-01']
  });
}

/* ---------- POOL SLIDES (30) ---------- */
for (let i = 1; i <= 30; i++) {
  products.push({
    id: genId('pool', i),
    name: `Pool Water Slide ${i}`,
    category: 'Water Slides',
    sub_category: 'Pool Slides',
    price: 280 + i * 5,
    image: `pool-${i}.jpg`,
    description: 'Water slide with pool landing.',
    specs: { Dimensions: '30ft L x 15ft W x 15ft H' },
    upsell_ids: ['gen-01']
  });
}

/* ---------- SNOW MACHINES (10) ---------- */
for (let i = 1; i <= 10; i++) {
  products.push({
    id: genId('snow', i),
    name: `Snow Machine ${i}`,
    category: 'Snow Machines',
    sub_category: 'Snow Effects',
    price: 85 + i * 5,
    image: `snow-${i}.jpg`,
    description: 'Foam snow machine for events.',
    specs: { Coverage: 'Up to 800 sq ft' },
    upsell_ids: []
  });
}

/* ---------- TABLES (10) ---------- */
for (let i = 1; i <= 10; i++) {
  products.push({
    id: genId('table', i),
    name: `Event Table ${i}`,
    category: 'Tables & Chairs',
    sub_category: 'Tables',
    price: 10 + i,
    image: `table-${i}.jpg`,
    description: 'Standard folding event table.',
    specs: { Seats: '6–8' },
    upsell_ids: []
  });
}

/* ---------- CHAIRS (10) ---------- */
for (let i = 1; i <= 10; i++) {
  products.push({
    id: genId('chair', i),
    name: `Event Chair ${i}`,
    category: 'Tables & Chairs',
    sub_category: 'Chairs',
    price: 3 + i,
    image: `chair-${i}.jpg`,
    description: 'Durable event chair.',
    specs: { Type: 'Plastic' },
    upsell_ids: []
  });
}

/* ---------- TENTS (10) ---------- */
for (let i = 1; i <= 10; i++) {
  products.push({
    id: genId('tent', i),
    name: `Event Tent ${i}`,
    category: 'Tents',
    sub_category: 'Event Tents',
    price: 120 + i * 50,
    image: `tent-${i}.jpg`,
    description: 'Professional outdoor event tent.',
    specs: { Size: `${10 + i * 5}x${10 + i * 5} ft` },
    upsell_ids: []
  });
}

/* ---------- PLAY HOUSES (10) ---------- */
for (let i = 1; i <= 10; i++) {
  products.push({
    id: genId('play', i),
    name: `Kids Play House ${i}`,
    category: 'Play Houses',
    sub_category: 'Kids Play Houses',
    price: 95 + i * 5,
    image: `play-${i}.jpg`,
    description: 'Colorful kids play house.',
    specs: { Ages: '3–8' },
    upsell_ids: []
  });
}

/* ---------- EQUIPMENT ---------- */
products.push({
  id: 'gen-01',
  name: 'Quiet Run Generator',
  category: 'Equipment',
  sub_category: 'Power',
  price: 95,
  image: 'generator.jpg',
  description: 'Runs up to two blowers.',
  specs: { Fuel: 'Gas Included' },
  upsell_ids: []
});

/* ---------- WRITE FILE ---------- */
fs.writeFileSync(
  'invventory.json',
  JSON.stringify({ products }, null, 2)
);

console.log('✅ invventory.json generated:', products.length, 'items');
