/* ============================================================
   data.js — LatinoBar Content Data
   Edit this file to update menu items, events, hours, etc.
   ============================================================ */

/* ---------- MENU ----------
   Add / remove categories and items freely.
   Each item: { icon, name, desc, price }
------------------------------------------------------------ */
const menuData = {
  "Shots": [
    { icon: "🥃", name: "1. CZECH HEROIN",    desc: "Absinth, Coffee Liqueur", price: "12 ZŁ" },
    { icon: "🍸", name: "2. LOLLIPOP",        desc: "Ginger Syrup, Sour, Vodka", price: "12 ZŁ" },
    { icon: "🥂", name: "3. B52",             desc: "Coffee Liqueur, Absinth, Baileys", price: "12 ZŁ" },
    { icon: "🍹", name: "4. MONKEY BRAIN",    desc: "Peach Liqueur, Baileys, Grenadine, Jägermeister", price: "12 ZŁ" },
    { icon: "🍹", name: "5. LATINO PUNCH",   desc: "Tequila, Sour, Triple Sec", price: "12 ZŁ" },
    { icon: "🍹", name: "6. BUBBLE GUM",     desc: "Rum, Bubble Gum Syrup, Sour", price: "12 ZŁ" },
    { icon: "🔥", name: "7. TOUGH FIRE",      desc: "Vodka, Absinth, Cinnamon, Orange", price: "12 ZŁ" },
    { icon: "🍸", name: "8. TEQUILA BUM BUM", desc: "Tequila, Sprite", price: "12 ZŁ" },
    { icon: "🥝", name: "9. ADVENTURE",       desc: "Jägermeister, Kiwi Syrup, Red Bull", price: "12 ZŁ" },
    { icon: "🌹", name: "10. ROSE",           desc: "Vodka, Rum, Rose Syrup, Sour", price: "12 ZŁ" }
  ],
  "4 Shots Pack (20 ZŁ)": [
    { icon: "💙", name: "1. BLUE KAMIKAZE",   desc: "Blue Curaçao • Vodka • Sour (Pack of 4 Shots)", price: "20 ZŁ" },
    { icon: "💚", name: "2. GREEN KAMIKAZE",  desc: "Melon Liqueur • Vodka • Sour (Pack of 4 Shots)", price: "20 ZŁ" },
    { icon: "🤍", name: "3. SWEET DREAMS",    desc: "Whiskey • Baileys • Coconut Syrup (Pack of 4 Shots)", price: "20 ZŁ" },
    { icon: "🍍", name: "4. PIÑACOLADINAS",   desc: "Rum • Coconut Syrup • Pineapple Juice (Pack of 4 Shots)", price: "20 ZŁ" },
    { icon: "🍪", name: "5. COOKIES",         desc: "Coconut Vodka • Chocolate Syrup • Vanilla Syrup (Pack of 4 Shots)", price: "20 ZŁ" },
    { icon: "⚡", name: "6. SHOCKED",         desc: "Vodka • Triple Sec • Sour • Elderflower Liqueur (Pack of 4 Shots)", price: "20 ZŁ" }
  ],
  "Cocktails": [
    { icon: "🍹", name: "CAIPIRINHA",            desc: "Cachaça • Lime • Sugar", price: "20 ZŁ" },
    { icon: "🍸", name: "TEQUILA SUNRISE",       desc: "Tequila • Orange Juice • Grenadine", price: "20 ZŁ" },
    { icon: "🍹", name: "MOJITO",                desc: "Rum • Lime • Sugar • Mint • Soda", price: "20 ZŁ" },
    { icon: "🍸", name: "CUBA LIBRE",             desc: "Black Rum • Lime • Cola", price: "20 ZŁ" },
    { icon: "🍸", name: "GIN & TONIC",           desc: "Gin • Tonic • Lime", price: "20 ZŁ" },
    { icon: "🍸", name: "LONG ISLAND ICED TEA", desc: "Rum • Gin • Tequila • Vodka • Triple Sec • Sour • Cola", price: "22 ZŁ" },
    { icon: "🍸", name: "SEX ON THE BEACH",      desc: "Vodka • Peach Liqueur • Orange Juice • Cranberry Juice", price: "22 ZŁ" },
    { icon: "🥃", name: "WHISKEY SOUR",         desc: "Whiskey • Sour • Sweet • Angostura • Albumin", price: "22 ZŁ" },
    { icon: "🍸", name: "BLUE LAGOON",          desc: "Vodka • Blue Curaçao • Sour • Soda", price: "22 ZŁ" },
    { icon: "🌶️", name: "CINTA (Signature)",     desc: "Tequila • Sour Lime • Agave Syrup • Jalapeno • Corona Extra", price: "24 ZŁ" }
  ],
  "Energy Cocktails": [
    { icon: "⚡", name: "RED BULL VODKA",        desc: "Vodka mixed with Red Bull energy drink", price: "20 ZŁ" },
    { icon: "⚡", name: "RED BULL JÄGERMEISTER", desc: "Jägermeister mixed with Red Bull energy drink", price: "22 ZŁ" },
    { icon: "🌴", name: "TROPICAL RUM BULL",    desc: "Rum, Lemon, Red Bull Tropical Edition", price: "24 ZŁ" }
  ],
  "Draft Beer": [
    { icon: "🍺", name: "ŻYWIEC",                desc: "Local Polish lager on tap (0.3 L / 0.5 L)", price: "10 ZŁ / 12 ZŁ" },
    { icon: "🍺", name: "ŻYWIEC BIAŁE",          desc: "Wheat Polish beer on tap (0.3 L / 0.5 L)", price: "10 ZŁ / 12 ZŁ" },
    { icon: "🍺", name: "HEINEKEN",              desc: "Premium lager on tap (0.3 L / 0.5 L)", price: "12 ZŁ / 15 ZŁ" },
    { icon: "🍺", name: "MURPHY'S",              desc: "Irish stout on tap (0.3 L / 0.5 L)", price: "12 ZŁ / 15 ZŁ" }
  ],
  "Bottled Beer": [
    { icon: "🍾", name: "CORONA EXTRA 0.0%",     desc: "Non-alcoholic Mexican import lager", price: "13 ZŁ" },
    { icon: "🍾", name: "DESPERADOS",            desc: "Tequila-flavored bottled lager", price: "13 ZŁ" },
    { icon: "🍾", name: "OTHER BOTTLED BEER",    desc: "Ask our bartender for daily selection", price: "13 ZŁ" }
  ],
  "Spirits": [
    { icon: "🍸", name: "VODKA",                 desc: "Single pour (Mixers: Juice / Soda / Tonic / Cola: +7 ZŁ)", price: "13 ZŁ" },
    { icon: "🥃", name: "RUM",                   desc: "Single pour (Mixers: Juice / Soda / Tonic / Cola: +7 ZŁ)", price: "13 ZŁ" },
    { icon: "🍸", name: "GIN",                   desc: "Single pour (Mixers: Juice / Soda / Tonic / Cola: +7 ZŁ)", price: "13 ZŁ" },
    { icon: "🥃", name: "WHISKY",                desc: "Single pour (Mixers: Juice / Soda / Tonic / Cola: +7 ZŁ)", price: "14 ZŁ" }
  ]
};

/* ---------- SIGNATURE DRINKS ----------
   Displayed in the Signature Drinks carousel section.
   Each item: { name, desc, price }
------------------------------------------------------------ */
const drinksData = [
  { name: "La Habana Sunset", desc: "Aged rum, passionfruit, amber bitters, flamed orange peel",     price: "€12.00" },
  { name: "Oaxaca Smoke",     desc: "Mezcal, mole bitters, agave, smoked salt rim",                  price: "€13.00" },
  { name: "Amanecer Dorado",  desc: "Tequila, mango, chili tincture, gold dust",                     price: "€12.50" },
  { name: "Noche Latina",     desc: "Pisco, hibiscus, lime, sparkling wine top",                      price: "€13.50" },
];

/* ---------- WEEKLY EVENTS ----------
   Displayed in the Events section.
   Each item: { day, sub, name, info }
   day  — short label shown on the badge e.g. "FRI", "MON-THU"
   sub  — small text below the day e.g. "Weekly", "Daily"
   name — event title
   info — description / time info
------------------------------------------------------------ */
const eventsData = [
  { day: "FRI",     sub: "Weekly", name: "Latin Night",  info: "Live percussion & reggaeton - doors 8 PM"       },
  { day: "SAT",     sub: "Weekly", name: "DJ Night",     info: "Resident DJ sets until close - from 9 PM"       },
  { day: "MON-THU", sub: "Daily",  name: "Happy Hour",   info: "Selected cocktails & beer - 5 PM to 7 PM"       },
];

/* ---------- GALLERY ----------
   Displayed in the Gallery grid section.
   Each item: { label, tint, g }
   tint — CSS rgba color overlay for the tile
   g    — grid span class (g1 = large, g4 = wide, g7 = tall)
------------------------------------------------------------ */
const galleryData = [
  { img: "public/dining.jpeg",  title: "Dining & Booths",            desc: "Warm ambient booth seating designed for groups & celebrations." },
  { img: "public/shot.jpeg",    title: "Signature Shots",            desc: "Handcrafted tequila & liqueur shot selections." },
  { img: "public/bottle.jpeg",  title: "Top-Shelf Bottle Showcase",  desc: "Curated premium agave spirits, tequilas & aged rums." },
  { img: "public/shot1.jpeg",   title: "Fiesta Night Pours",         desc: "Vibrant nightlife energy & specialty cocktail shots." },
  { img: "public/dining2.jpeg", title: "Bar & Atmosphere",           desc: "Warm glowing lights and lively Latin bar ambiance." },
  { img: "public/corona.jpeg",  title: "Ice Cold Drafts & Imports",  desc: "Chilled Mexican lagers served with fresh lime." }
];

/* ---------- BAR OPENING HOURS ----------
   Displayed in the Location & Hours section.
   Each item: { day, hours }
   Use "Closed" as the hours value for closed days.
------------------------------------------------------------ */
const hoursData = [
  { day: "Monday",    hours: "17:00 - 00:00" },
  { day: "Tuesday",   hours: "17:00 - 00:00" },
  { day: "Wednesday", hours: "17:00 - 00:00" },
  { day: "Thursday",  hours: "17:00 - 00:00" },
  { day: "Friday",    hours: "17:00 - 03:00" },
  { day: "Saturday",  hours: "17:00 - 03:00" },
  { day: "Sunday",    hours: "Closed"         },
];
