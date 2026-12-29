/*
  ALL WEBSITE PHOTOS ARE CONTROLLED FROM THIS FILE.

  Right now they are free stock photos loaded from Pexels.
  To use an original Mr. CAFE photo:
    1. Copy the photo into  public/images/photos/   (example: about.jpg)
    2. Change that line below from  pexels(1833586, 900)  to  local('about.jpg')
*/
const pexels = (id, width) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`

const local = (file) => `./images/photos/${file}`

export const photos = {
  // Best sellers - 2 large round photos (square, 800x800)
  menuLargeOne: pexels(33254639, 800),
  menuLargeTwo: pexels(1624487, 800),

  // Best sellers - 6 small round photos (square, 200x200)
  itemFriedChicken: pexels(8998353, 300),
  itemBurger: pexels(11299738, 300),
  itemWrap: pexels(2955819, 300),
  itemRice: pexels(1624487, 300),
  itemMilkshake: pexels(103566, 300),
  itemCoffee: pexels(312418, 300),

  // About - outlet interior (portrait, 810x920)
  about: pexels(1833586, 900),

  // Food categories (landscape, 900x600)
  catFriedChicken: pexels(12118977, 900),
  catBurgers: pexels(41239965, 900),
  catWraps: pexels(2955819, 900),
  catMaggi: pexels(2347311, 900),
  catBeverages: pexels(3727250, 900),

  // Why choose us (landscape, 800x570)
  why: pexels(6697264, 900),

  // Promotional banner background (wide, 1900x1100)
  promo: pexels(34407059, 1900),

  // Franchise - outlet exterior / interior (portrait, 800x1000)
  franchise: pexels(1307698, 1400),

  // Managing Director portrait (800x920). While null, an "AK" monogram is shown.
  // Example: director: local('anil-kotari.jpg'),
  director: null,

  // Testimonials - 2 small tilted photos (square, 400x400)
  testimonialOne: pexels(16962425, 500),
  testimonialTwo: pexels(1417945, 500),
}

// Gallery - add, remove or reorder freely
export const galleryPhotos = [
  { src: pexels(17121731, 900), alt: 'Stacked crispy chicken burgers with red chillies', tall: true },
  { src: pexels(60616, 900).replace('pexels-photo-60616', 'fried-chicken-chicken-fried-crunchy-60616'), alt: 'Basket of crispy fried chicken with lettuce' },
  { src: pexels(312418, 900), alt: 'Cup of coffee with latte art' },
  { src: pexels(8769141, 900), alt: 'Fried chicken, wraps, fries and a chicken burger', tall: true },
  { src: pexels(1307698, 900), alt: 'Cafe seating area and counter' },
  { src: pexels(12118979, 900), alt: 'Fried chicken served with french fries' },
  { src: pexels(103566, 900), alt: 'Strawberry milkshake with fresh strawberries' },
  { src: pexels(1603901, 900), alt: 'Grilled sandwich on a wooden board' },
  { src: pexels(2347311, 900), alt: 'Bowl of noodles with vegetables' },
  { src: pexels(1417945, 900), alt: 'Glass cup of tea with fresh leaves' },
]
