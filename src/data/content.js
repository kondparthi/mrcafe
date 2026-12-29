/* ALL WEBSITE TEXT IS IN THIS FILE (from the client's content document). */
import { photos } from './images.js'

export const contact = {
  phones: ['9704294998', '7989419206'],
  email: 'franchise@mrcafe.in',
}

export const nav = [
  { label: 'Home', id: 'home' },
  { label: 'Menu', id: 'menu' },
  { label: 'About', id: 'about' },
  { label: 'Why Us', id: 'why-us' },
  { label: 'Franchise', id: 'franchise' },
  { label: 'Locations', id: 'presence' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Contact', id: 'contact' },
]

export const hero = {
  eyebrow: 'Welcome to Mr. CAFE',
  title: 'Every Bite Has a Delicious Story!',
  text: 'Discover a world of irresistible flavours at Mr. CAFE. From crispy fried chicken and delicious burgers to refreshing beverages and satisfying meals, we bring together great taste, quality, and happiness in every serving.',
  primary: 'Explore Our Menu',
  secondary: 'Become a Franchise Partner',
}

export const bestSellers = {
  eyebrow: 'Freshly Prepared. Full of Flavour.',
  title: 'Discover Our Bestselling Delights',
  text: 'Every craving deserves something special! Explore our customer favourites, prepared to deliver delicious flavours and satisfying experiences with every bite.',
  cta: 'Explore Full Menu',
  groups: [
    {
      photo: photos.menuLargeOne,
      alt: 'Crispy fried chicken pieces on a black plate',
      items: [
        { name: 'Crispy Fried Chicken', text: 'Golden, crunchy, and irresistibly delicious.', photo: photos.itemFriedChicken },
        { name: 'Chicken Burgers', text: 'Delicious layers of flavour in every bite.', photo: photos.itemBurger },
        { name: 'Sandwiches & Wraps', text: 'Fresh, flavourful, and perfect for any time.', photo: photos.itemWrap },
      ],
    },
    {
      photo: photos.menuLargeTwo,
      alt: 'Chicken served over spiced rice',
      items: [
        { name: 'Rice Bowls', text: 'Wholesome and satisfying meals for every craving.', photo: photos.itemRice },
        { name: 'Milkshakes & Lassis', text: 'Cool, creamy, and refreshing treats.', photo: photos.itemMilkshake },
        { name: 'Tea & Coffee', text: 'Your favourite beverages, made for every moment.', photo: photos.itemCoffee },
      ],
    },
  ],
}

export const about = {
  eyebrow: 'Our Story. Our Passion. Our Taste.',
  title: 'A Delicious Journey That Keeps Growing!',
  paragraphs: [
    "Mr. CAFE is more than just a food destination. It's a place where great flavours, quality ingredients, and memorable experiences come together.",
    'What started with just seven varieties of tea has evolved into a growing food and beverage brand offering over 20 varieties of teas, coffees, lassis, milkshakes, crispy fried chicken, sandwiches, burgers, wraps, Maggi bowls, and rice bowls.',
    'With an expanding presence across Hyderabad, Kurnool, Khammam, Vijayawada, Visakhapatnam, Wanaparthy, Addanki, and other locations, we continue to bring our signature food experiences closer to our customers.',
  ],
  belief: 'Our journey is driven by one simple belief: great food creates great memories.',
  cta: 'Know More About Us',
}

export const categories = {
  eyebrow: 'Something for Every Craving',
  title: 'Explore a World of Delicious Choices',
  text: "Whether you're looking for a quick bite, a refreshing drink, or a satisfying meal, Mr. CAFE has something to make every moment delicious.",
  items: [
    { name: 'Fried Chicken', photo: photos.catFriedChicken },
    { name: 'Burgers', photo: photos.catBurgers },
    { name: 'Wraps', photo: photos.catWraps },
    { name: 'Maggi Bowls', photo: photos.catMaggi },
    { name: 'Beverages', photo: photos.catBeverages },
  ],
}

export const why = {
  eyebrow: 'The Mr. CAFE Difference',
  title: 'Great Taste. Quality Service. Happy Moments.',
  text: 'At Mr. CAFE, we believe every customer deserves more than just a meal. We focus on creating enjoyable food experiences through delicious offerings, consistent quality, and friendly service.',
  tagline: 'Something for All', // tagline from the logo
  highlightsTitle: 'Our Highlights',
  highlights: [
    { title: 'A Menu Full of Variety', text: "From crispy fried chicken and delicious burgers to refreshing teas, coffees, and milkshakes, there's something for everyone." },
    { title: 'Quality You Can Enjoy', text: 'We are committed to maintaining food quality and delivering satisfying flavours across our growing outlets.' },
    { title: 'Customer-Centric Experience', text: 'Every customer matters. We strive to make every visit enjoyable with welcoming service and attention to detail.' },
    { title: 'Growing Food Brand', text: 'Our expanding presence across multiple cities reflects our ambition to bring the Mr. CAFE experience to more communities.' },
    { title: 'Multiple Business Formats', text: 'From regular outlets to kiosks and strategic retail partnerships, we continue exploring new ways to serve customers.' },
    { title: 'Passion for Innovation', text: 'We continuously expand our menu and introduce new food experiences to match changing customer preferences.' },
  ],
}

export const promo = {
  eyebrow: 'Crispy. Juicy. Delicious.',
  title: 'Happiness Is Served Fresh at Mr. CAFE!',
  paragraphs: [
    'From the first crunchy bite of our signature fried chicken to the last sip of your favourite milkshake, every moment at Mr. CAFE is made to be enjoyed.',
    'Bring your friends, share your favourites, and make every craving a delicious experience.',
  ],
  cta: 'Discover Our Menu',
}

export const franchise = {
  eyebrow: "Grow With a Brand That's Going Places",
  title: 'Your Business Journey Starts with Mr. CAFE!',
  paragraphs: [
    'Have a passion for business and a taste for success? Become a part of the growing Mr. CAFE family.',
    'With an evolving menu, expanding market presence, and experience across different outlet formats, we invite aspiring entrepreneurs and business partners to join our growth journey.',
    "Whether you're planning to establish a full-scale outlet or explore a kiosk opportunity, Mr. CAFE offers exciting possibilities to grow together.",
  ],
  listTitle: 'Why Partner With Us?',
  list: [
    'An established and growing food brand.',
    'Diverse food and beverage offerings.',
    'Multiple outlet and kiosk formats.',
    'Expanding brand presence.',
    'Opportunities for territory-based partnerships.',
  ],
  primary: 'Get Franchise Details',
  secondary: 'Contact Our Team',
}

export const presence = {
  eyebrow: 'Expanding Our Footprint',
  title: 'Bringing the Taste of Mr. CAFE to More Cities!',
  paragraphs: [
    'From our growing presence in Telangana and Andhra Pradesh to new opportunities across India, Mr. CAFE continues to expand its reach through dedicated franchise partners and strategic collaborations.',
    'Our partnership with Metro – Cash & Carry India has further strengthened our expansion journey, helping us reach customers through convenient retail locations.',
    'We are constantly exploring new markets, new partnerships, and new opportunities to bring the Mr. CAFE experience to more people.',
  ],
  cities: ['Hyderabad', 'Kurnool', 'Khammam', 'Vijayawada', 'Visakhapatnam', 'Wanaparthy', 'Addanki'],
  // VERIFY WITH CLIENT BEFORE LAUNCH: outlet numbers and the 100+ target
  // (the original target date was March 2026). Set show: false to hide a stat.
  stats: [
    { value: 20, label: 'Tea Varieties', text: 'Expanding beverage selection.', show: true },
    { value: 8, label: 'Established Locations', text: 'Presence across multiple cities and towns.', show: true },
    { value: 13, label: 'Years of Leadership Experience', text: "Managing Director's professional experience.", show: true },
    { value: 100, label: 'Growth Vision', text: 'Previously announced outlet expansion target.', show: true },
  ],
  cta: 'Explore Franchise Opportunities',
}

export const leadership = {
  eyebrow: 'The Vision Behind Mr. CAFE',
  title: 'Driven by Experience. Inspired by Passion.',
  name: 'Mr. Anil Kotari',
  initials: 'AK',
  role: 'Managing Director – DEVTANS FOODS PVT. LTD.',
  introBefore: 'Our Managing Director, ',
  introAfter: ', brings over 13 years of professional experience in leading customer service departments across multinational companies.',
  paragraphs: [
    "His understanding of customer expectations and commitment to continuous improvement have played an important role in shaping Mr. CAFE's growth and menu evolution.",
    'Under his leadership, Mr. CAFE has grown from offering just seven tea varieties to an extensive menu featuring more than 20 types of teas, coffees, lassis, milkshakes, fried chicken, sandwiches, burgers, wraps, Maggi bowls, and rice bowls.',
    'His vision continues to guide the brand towards new opportunities, innovation, and expansion.',
  ],
}

export const crispyExpress = {
  eyebrow: 'Introducing Our Crispy Side',
  title: 'Meet Crispy Express',
  subtitle: 'A World of Crunchy Goodness!',
  paragraphs: [
    'Love crispy fried chicken? Crispy Express brings you the irresistible crunch and delicious flavours that make every meal special.',
    'Created to celebrate the love of fried chicken and quick bites, Crispy Express is another exciting part of the Mr. CAFE journey.',
    'Get ready for delicious moments, satisfying bites, and flavours worth coming back for.',
  ],
  cta: 'Explore Crispy Express',
}

export const testimonials = {
  eyebrow: 'Love From Our Customers',
  title: 'Your Smiles Make Every Bite Worth It!',
  text: 'We love being part of your food moments! Your appreciation and continued support inspire us to serve better and bring more delicious experiences to every visit.',
  // THESE ARE THE CLIENT'S SAMPLE DRAFTS, NOT REAL REVIEWS.
  // Replace each quote with an approved customer review, put the customer's
  // name in "name", and set sample: false. That removes the "Sample review" label.
  items: [
    { quote: 'Absolutely loved the food! The taste, quality, and overall experience make Mr. CAFE a great place to enjoy with friends and family.', name: '', sample: true },
    { quote: 'Great variety of food and beverages. There is something for everyone, and the experience is always enjoyable!', name: '', sample: true },
    { quote: 'One of my favourite places for delicious snacks and crispy chicken. Looking forward to visiting again!', name: '', sample: true },
  ],
}

export const gallery = {
  eyebrow: 'A Glimpse of Our World',
  title: 'Delicious Moments. Memorable Experiences.',
  text: 'Take a look at the flavours, people, and places that make Mr. CAFE special. From our signature food creations to our welcoming outlets, every picture tells a part of our journey.',
}

export const getInTouch = {
  eyebrow: "We'd Love to Hear From You",
  title: "Let's Start a Conversation!",
  text: "Whether you're a customer looking for great food, an entrepreneur exploring franchise opportunities, or a business interested in partnering with us, we're just a call away.",
  cta: 'Send an Enquiry',
  types: ['General enquiry', 'Franchise opportunity', 'Business partnership'],
}
