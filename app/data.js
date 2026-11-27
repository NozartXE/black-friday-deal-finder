// TrueDeal Friday — the verified deals.
// URL FIX (pipeline run 3, 27 Nov 2026): 38/44 store links are exact product pages
// verified via browser.search / browser.open; 6 keep search URLs (no exact page
// surfaced after repeated searches + opened pages): dyson-v9, pixel-11,
// jbl-charge-5, pokemon-multipack, hoka-kawana-3, kate-spade-lucy. Prices unchanged.
// B3 FIX (pipeline run 4, 28 Nov 2026, ~01:52 WIB): JBL Charge 5 now has an exact
// Target product page (Teal, A-82290116); HP OmniBook 5 now links the 256GB Starlit
// Blue variant (SKU 6690110) whose page shows comp $799.99, matching the dossier;
// Pokémon 24pk SWAPPED for the 10pk (24pk's 40% promo ended — now $46.49, above its
// old $39.99 usual price); Bluey Car Wash DROPPED (promo ended — now $29.99, the
// list price, so no deal). 38/43 exact product pages; 5 keep search URLs
// (dyson-v9, pixel-11, pokemon-multipack, hoka-kawana-3, kate-spade-lucy).
// B4 FIX (pipeline run 5, 28 Nov 2026, ~05:53 WIB / 27 Nov 22:53 UTC): all 5 remaining
// search URLs resolved — dyson-v9 SWAPPED for Dyson V12 Detect Slim (Walmart exact
// /ip/, $399.99/$729.99; no new-product V9 page exists, only a restored $199.99
// listing); pixel-11 SWAPPED for Pixel 11 Pro 256GB (Amazon exact /dp/B0H82XM1S2,
// $799/$1,099); pokemon-multipack now links its exact Target /p/ (A-94972363);
// hoka-kawana-3 SWAPPED for A New Day Allegra Tall Dress Boots (Target exact /p/,
// $27/$45; no en/us Hoka page exists); kate-spade-lucy SWAPPED for Universal Thread
// Stephanie Suede Ankle Boots (Target exact /p/, $36/$60; no katespadeoutlet.com
// product page exists). 43/43 exact product pages; stores now Amazon, Walmart,
// Best Buy, Target (Hoka and Kate Spade Outlet leave the board).
// Every price below was re-checked live on Fri 27 Nov 2026 (~07:15 UTC) against a named
// deals source that names the store; see work/deals-verified.md for the source of each
// price, the three resolved price conflicts, and the deals that were left out.
// Re-checked 28 Nov 2026 (~01:52 WIB / 27 Nov 18:52 UTC): jbl-charge-5, hp-omnibook-5,
// pokemon-multipack (swap), bluey-car-wash (drop) — see CHECKED_B3 below.
// DEAL SCORE is computed in main.js from the prices + the evidence bonus below:
//   score = clamp(30..98, round(%off + bonus + min(15, savings / 25)))
//   bonus 45 = record low or doorbuster headline; 35 = lowest seen / strong multi-source;
//   25 = verified multi-source; 15 = single-source or caveated.
// Verdict: TRUE LOW >= 85, STRONG 60-84, ROUTINE < 60.

export const CHECKED_AT = "2026-11-27T07:15:00Z";
export const CHECKED_B3 = "2026-11-27T18:52:00Z";
export const CHECKED_B4 = "2026-11-27T22:53:00Z";

export const deals = [
  {
    id: "dyson-v12", title: "Dyson V12 Detect Slim Cordless Vacuum", store: "Walmart",
    category: "Home & TVs", price: 399.99, was: 729.99, bonus: 35,
    url: "https://www.walmart.com/ip/Dyson-V12-Detect-Slim-Cordless-Vacuum-Yellow-Nickel-New-Newest-Gen/20092957067?selected=true",
    checked: CHECKED_B4, source: "Walmart product page (Yellow/Nickel), read 28 Nov 2026; Slickdeals, 18 Nov 2026",
    evidence: [
      "Walmart's own page shows $399.99, was $729.99 — $330 off, 45% off, a Black Friday Deal with 100+ bought since yesterday.",
      "Slickdeals (18 Nov) lists the same $399.99 at Walmart and at Dyson's own store; deal roundups repeat $399.99 on 27 Nov. Replaces the Dyson V9, for which no new-product Walmart page exists (only a restored $199.99 listing).",
    ],
    cross: "Also $399.99 at Dyson's own store (Slickdeals, 18 Nov 2026).",
  },
  {
    id: "shark-detect", title: "Shark Detect Lift-Away Upright Vacuum", store: "Walmart",
    category: "Home & TVs", price: 144, was: 380, bonus: 45,
    url: "https://www.walmart.com/ip/Shark-Detect-Lift-Away-ADV-Upright-Vacuum-Pet-Friendly-Floor-Detect-Direction-Detect-PowerFins-Self-Cleaning-Brushroll-LA490-Mauve/14422865087",
    checked: CHECKED_AT, source: "DealNews, Walmart Black Friday Top 100, 26 Nov 2026",
    evidence: [
      "DealNews Top 100 lists it from $144, down from $380 — 62% off, the deepest vacuum cut in the sale.",
      "In Walmart's live Black Friday event (online 23–29 Nov), free shipping over $35.",
    ],
    cross: null,
  },
  {
    id: "sony-xm5", title: "Sony WH-1000XM5 Wireless Headphones", store: "Best Buy",
    category: "Audio", price: 169.99, was: 398, bonus: 45,
    url: "https://www.bestbuy.com/product/sony-wh-1000xm5-wireless-noise-cancelling-over-the-ear-headphones-black/J7XSRH5CXG/sku/6505727?utm_source=meta&utm_medium=feed&fs=tozabj",
    checked: CHECKED_AT, source: "Best Buy product page (SKU 6505727) + HotHardware, 20 Nov 2026",
    evidence: [
      "Best Buy's own page shows the Doorbuster at $169.99, save $228.01 off the $398 comparable value.",
      "HotHardware and Slickdeals both call it an all-time low; the sale runs through 28 Nov.",
    ],
    cross: null,
  },
  {
    id: "ring-doorbell-2k", title: "Ring Battery Doorbell 2K", store: "Amazon",
    category: "Tech", price: 40, was: 100, bonus: 45,
    url: "https://www.amazon.com/dp/B0G2D1R15Q",
    checked: CHECKED_AT, source: "Yahoo Shopping Black Friday roundup, 22 Nov 2026",
    evidence: [
      "Yahoo's roundup lists $40, down from $100 — 60% off, the deepest smart-home cut we verified.",
      "Corroborated by the 26 Nov Amazon Black Friday roundup summary ($40 from $100).",
    ],
    cross: null,
  },
  {
    id: "crock-pot-7qt", title: "Crock-Pot 7-qt Manual Slow Cooker", store: "Walmart",
    category: "Kitchen", price: 32, was: 80, bonus: 45,
    url: "https://www.walmart.com/ip/15289615155",
    checked: CHECKED_AT, source: "BoldNews kitchen roundup + GrayVine, 25 Nov 2026",
    evidence: [
      "Three sources agree on $32 (BoldNews, DailyFox, GrayVine); Yahoo's table line of $35 is the outlier — resolved to $32.",
      "Yahoo's editors call it the lowest price seen anywhere online for this cooker.",
    ],
    cross: null,
  },
  {
    id: "fire-tv-stick-4k", title: "Amazon Fire TV Stick 4K (2026)", store: "Target",
    category: "Tech", price: 19.99, was: 59.99, bonus: 35,
    url: "https://www.target.com/p/amazon-fire-tv-stick-4k-simple-4k-streaming-new-fire-tv-remote-all-your-apps-in-one-place-free-38-live-tv-find-shows-faster-with-alexa/-/A-1012349327?TCID=OGS&AFID=google&CPNG=Electronics&adgroup=8-6&srsltid=AYCX9vKB7bgN5y4nlWKREBCkH-H20nGJ2YEleRApn_bdT6dfwbQaaTBJQD8",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read the price straight off Target's product page on 22 Nov: $19.99, was $59.99 — 67% off, the deepest cut on the board.",
      "Target's own press release (17 Nov) confirms up to 50% off select streaming devices, 22–29 Nov.",
    ],
    cross: null,
  },
  {
    id: "stephanie-boots", title: "Women's Genuine Suede Stephanie Ankle Boots - Universal Thread", store: "Target",
    category: "Fashion", price: 36, was: 60, bonus: 15,
    url: "https://www.target.com/p/women-39-s-morisa-stephanie-ankle-boots-universal-thread-8482-cognac-8-5/-/A-95153239",
    checked: CHECKED_B4, source: "Target product page (Cognac 8.5), read 28 Nov 2026; Target Black Friday boots category page, 28 Nov 2026",
    evidence: [
      "Target's product page (Cognac 8.5, A-95153239) shows $36.00 in stock, 4.6 stars from 31 ratings.",
      "Target's Black Friday boots page lists the Stephanie at $36.00, reg $60.00 — 40% off; genuine suede, zip closure, cushioned insole. Replaces the Kate Spade Lucy wristlet, for which no katespadeoutlet.com product page exists.",
    ],
    cross: null,
  },
  {
    id: "tcl-65-s4", title: "TCL 65\" S4CF Series LED 4K TV", store: "Best Buy",
    category: "Home & TVs", price: 229.99, was: 469.99, bonus: 45,
    url: "https://www.bestbuy.com/site/-/6687112.p?skuId=6687112",
    checked: CHECKED_AT, source: "Best Buy corporate release via BusinessWire, 17 Nov 2026",
    evidence: [
      "Best Buy's own announcement lists the doorbuster: save $240, sale price $229.99.",
      "USA Today (20 Nov) repeats the $229.99 price as a current Best Buy Black Friday offer.",
    ],
    cross: null,
  },
  {
    id: "hp-omnibook-5", title: "HP OmniBook 5 14\" 2K OLED Touchscreen Laptop", store: "Best Buy",
    category: "Tech", price: 449.99, was: 799.99, bonus: 45,
    url: "https://www.bestbuy.com/product/hp-omnibook-5-14-2k-oled-touchscreen-laptop-intel-core-5-series-3-2026-8gb-memory-256gb-ssd-starlit-blue/J3KSW748W6",
    checked: CHECKED_B3, source: "Best Buy corporate release via BusinessWire, 17 Nov 2026; Best Buy 256GB Starlit Blue page (SKU 6690110), read 28 Nov 2026",
    evidence: [
      "Best Buy's announcement: save $350, sale price $449.99 — the headline laptop doorbuster.",
      "The linked 256GB Starlit Blue listing (SKU 6690110) shows the same $449.99 with a $799.99 comparable value — the $799.99 'was' matches this page exactly.",
    ],
    cross: null,
  },
  {
    id: "airpods-pro-3", title: "Apple AirPods Pro 3", store: "Amazon",
    category: "Audio", price: 149, was: 249, bonus: 45,
    url: "https://www.amazon.com/dp/B0FQFB8FMG/ref=mp_s_a_1_7",
    checked: CHECKED_AT, source: "MacRumors, 25 Nov 2026; 9to5Mac, 23–25 Nov 2026",
    evidence: [
      "MacRumors (25 Nov): record low $149.00 on Amazon, down from $249.00; back in stock after selling out.",
      "9to5Mac tracked the fall step by step: $179, then $169, then $149 on 23 Nov — the $179 figure in older roundups is superseded.",
    ],
    cross: "Also $149 at Walmart (DealNews) and $149.99 at Best Buy.",
  },
  {
    id: "bose-qc-headphones", title: "Bose QuietComfort Headphones", store: "Amazon",
    category: "Audio", price: 169, was: 359, bonus: 35,
    url: "https://www.amazon.com/dp/B0CCZ26B5V/ref=cm_sw_r_cso_fb_apan_dp_S2TG8MDZ7WFY65673PTZ",
    checked: CHECKED_AT, source: "Yahoo Shopping roundup, 22 Nov 2026; PopSci audio roundup",
    evidence: [
      "Yahoo's editors: $169, down from $359, 'just about as low as the product gets'.",
      "PopSci and SammyGuru (23 Nov) both list the same $169 at Amazon.",
    ],
    cross: "Also $169.99 at Target (Benable, read on Target's page 22 Nov).",
  },
  {
    id: "roomba-105", title: "iRobot Roomba 105 Robot Vacuum/Mop Combo", store: "Amazon",
    category: "Tech", price: 169, was: 320, bonus: 35,
    url: "https://www.amazon.com/dp/B0DWG2BB7X",
    checked: CHECKED_AT, source: "Yahoo Shopping Black Friday roundup via QuantoSei, 22 Nov 2026",
    evidence: [
      "Yahoo's roundup table lists $169, down from $320 — 47% off.",
      "Listed alongside the Dyson V9 in the same roundup's home-goods picks.",
    ],
    cross: null,
  },
  {
    id: "ninja-slushi", title: "Ninja SLUSHi 96-oz Frozen Drink Machine", store: "Walmart",
    category: "Kitchen", price: 169, was: 319, bonus: 35,
    url: "https://www.walmart.com/ip/Ninja-SLUSHi-96-Oz-Frozen-Drink-Machine-with-RapidChill-Technology-5-Presets-Dishwasher-Safe-Slushy-Maker-FS310GN-Green/18893414176",
    checked: CHECKED_AT, source: "DealNews, Walmart Black Friday, 26 Nov 2026",
    evidence: [
      "DealNews: $169, down from $319 — and $61 less than Amazon, Target or Best Buy charge for the same machine.",
      "Walmart's own creator page shows the same $169.00 / was $319.00.",
    ],
    cross: "DealNews notes Amazon, Target and Best Buy all charge about $61 more.",
  },
  {
    id: "lego-jesko", title: "LEGO Technic Koenigsegg Jesko Absolut Grey Hypercar (42173)", store: "Walmart",
    category: "Toys", price: 24.99, was: 49.99, bonus: 35,
    url: "https://www.walmart.com/ip/LEGO-Technic-Koenigsegg-Jesko-Absolut-Grey-Hypercar-Sports-Car-Building-Toy-Set-Boys-Girls-Vehicle-Racing-Car-Kids-Buildable-Model-Kit-Sports-Car-Toy/5305163212",
    checked: CHECKED_AT, source: "Walmart Top 100 Toys page + DealNews, 26 Nov 2026",
    evidence: [
      "Walmart's own Top 100 Toys page: now $24.99, was $49.99, you save $25.00.",
      "DealNews and pepperdeals (24 Nov) list the identical $24.99 price.",
    ],
    cross: null,
  },
  {
    id: "lego-red-panda", title: "LEGO Creator 3-in-1 Red Panda (31394)", store: "Walmart",
    category: "Toys", price: 15, was: 29.99, bonus: 35,
    url: "https://www.walmart.com/ip/LEGO-Creator-3-1-Cute-Animals-Red-Panda-Building-Toy-Girls-Boys-Ages-8-3-Building-Options-Bookshelf-Bedroom-Decor-Gift-Idea-Kids-31394/18640609617",
    checked: CHECKED_AT, source: "Walmart product page + DealNews LEGO at Walmart, 26 Nov 2026",
    evidence: [
      "Walmart's page shows $15.00, was $29.99 for the 3-in-1 set (31394).",
      "DealNews lists the same set at $15, down from $30 (rounded).",
    ],
    cross: null,
  },
  {
    id: "ninja-flip", title: "Ninja Flip Toaster Oven & Air Fryer", store: "Amazon",
    category: "Kitchen", price: 140, was: 250, bonus: 35,
    url: "https://www.amazon.com/dp/B0D1CXL52G/ref=cm_sw_r_cso_fb_apan_dp_AM35YZFHN1K88YRKY6XS",
    checked: CHECKED_AT, source: "GrayVine kitchen deals + BoldNews, 25 Nov 2026",
    evidence: [
      "GrayVine and BoldNews both list $140, down from $250 — save $110.",
      "Yahoo's trending list showed $150, but its own detailed entry says $140; resolved to $140.",
    ],
    cross: null,
  },
  {
    id: "kitchenaid-mixer", title: "KitchenAid Deluxe Tilt-Head Stand Mixer 4.5-qt", store: "Amazon",
    category: "Kitchen", price: 279, was: 450, bonus: 35,
    url: "https://www.amazon.com/dp/B08VJJLDF4/ref=as_li_ss_tl",
    checked: CHECKED_AT, source: "GrayVine kitchen deals + cashwalklabs, 25 Nov 2026",
    evidence: [
      "GrayVine lists $279, down from $450 — save $171.",
      "Cashwalklabs repeats the same $279 price in its kitchen roundup.",
    ],
    cross: null,
  },
  {
    id: "macbook-air-m5", title: "Apple MacBook Air 13-inch (M5, 16GB/512GB)", store: "Best Buy",
    category: "Tech", price: 1049, was: 1299, bonus: 35,
    url: "https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-sky-blue/JJGCQLK8RP/sku/6455385",
    checked: CHECKED_AT, source: "Best Buy corporate release via BusinessWire, 17 Nov 2026; Cult of Mac",
    evidence: [
      "Best Buy's announcement: $250 off, sale price $1,049 for the 16GB/512GB model.",
      "Cult of Mac confirms the same $1,049 at Amazon and Best Buy; CNN notes it has been as low as $900 before, so this is strong, not a record low.",
    ],
    cross: "Also $1,049 at Amazon (Cult of Mac).",
  },
  {
    id: "galaxy-s26-fe", title: "Samsung Galaxy S26 FE 128GB", store: "Best Buy",
    category: "Tech", price: 499.99, was: 699.99, bonus: 45,
    url: "https://www.bestbuy.com/product/samsung-galaxy-s26-fe-128gb-unlocked-graphite/6687704",
    checked: CHECKED_AT, source: "Best Buy corporate release via BusinessWire, 17 Nov 2026; SammyGuru 26 Nov",
    evidence: [
      "Best Buy's announcement: save $200, sale price $499.99 — a listed doorbuster.",
      "SammyGuru re-checked the price on 26 Nov: $499.99 at Best Buy, down from $699.99.",
    ],
    cross: null,
  },
  {
    id: "beats-studio-pro", title: "Beats Studio Pro Wireless Headphones", store: "Amazon",
    category: "Audio", price: 149.95, was: 299.99, bonus: 25,
    url: "https://www.amazon.com/dp/B0C8PR4W22/ref=cm_sw_r_cp_ud_dp_GG80YSY5T0Y4AZZHQG22_1",
    checked: CHECKED_AT, source: "Consequence headphone roundup, 19 Nov 2026; DealNews",
    evidence: [
      "Consequence (19 Nov) lists $149.95 at Amazon, half the $299.99 retail price.",
      "DealNews lists the same headphones at $149.99 in Best Buy's Black Friday Beats lineup. The $139.95 figure in one older list was not corroborated.",
    ],
    cross: "Also $149.99 at Best Buy (DealNews).",
  },
  {
    id: "beats-solo-4", title: "Beats Solo 4 Wireless Headphones", store: "Best Buy",
    category: "Audio", price: 99.99, was: 199.95, bonus: 25,
    url: "https://www.bestbuy.com/product/beats-solo-4-wireless-on-ear-headphones-matte-black/JJGCQXWKWL/sku/6501020?utm_source=meta&utm_medium=feed&fs=toy8da",
    checked: CHECKED_AT, source: "Yahoo Shopping roundup, 22 Nov 2026; DealNews Best Buy Beats lineup",
    evidence: [
      "Yahoo's roundup lists $100, half off the $200 list price.",
      "DealNews prices the Best Buy listing at $99.99 (was $199.95) — the exact live price.",
    ],
    cross: null,
  },
  {
    id: "roku-stick-plus", title: "Roku Streaming Stick Plus (2025)", store: "Target",
    category: "Tech", price: 34.99, was: 59.99, bonus: 35,
    url: "https://www.target.com/p/roku-streaming-stick-plus-2025-4k-and-hdr-streaming-device-with-voice-remote-free-and-live-tv-access/-/A-94570937",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $34.99 (was $59.99, 42% off) straight off Target's product page.",
      "Target's press release confirms up to 30% off select streaming devices in the 22–29 Nov sale.",
    ],
    cross: null,
  },
  {
    id: "keurig-kmini", title: "Keurig K-Mini Mate Single-Serve Coffee Maker", store: "Target",
    category: "Kitchen", price: 49.99, was: 79.99, bonus: 35,
    url: "https://www.target.com/p/keurig-k-mini-mate-single-serve-k-cup-pod-coffee-maker/-/A-94469594?preselect=94469587&clkid=1ac364dbNaeb211f0ae7147dbbcc2860d&cpng=PTID1&TCID=AFL-1ac364dbNaeb211f0ae7147dbbcc2860d&afsrc=1&lnm=1216445&afid=Krazy%20Coupon%20Lady%2C%20LLC&ref=tgt_adv_xasd0002",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $49.99 (was $79.99, 38% off) off Target's product page.",
      "Target's press release confirms up to 50% off select Keurig small appliances, 22–29 Nov.",
    ],
    cross: null,
  },
  {
    id: "bissell-little-green", title: "BISSELL Little Green Portable Carpet Cleaner", store: "Target",
    category: "Home & TVs", price: 94.99, was: 129.99, bonus: 35,
    url: "https://www.target.com/p/bissell-little-green-portable-carpet-cleaner/-/A-85269255",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $94.99 (was $129.99, 27% off) off Target's product page.",
      "Target's press release confirms up to 50% off select Bissell floorcare, 22–29 Nov.",
    ],
    cross: null,
  },
  {
    id: "dyson-v8", title: "Dyson V8 Cyclone Cordless Stick Vacuum", store: "Target",
    category: "Home & TVs", price: 299.99, was: 399.99, bonus: 35,
    url: "https://www.target.com/p/dyson-v8-cyclone-cordless-vacuum-carpet-cleaner-285m-9-8-34-cleaning-path-beige-black/-/A-95085835?ref=tgt_soc_odp&afid=fbig&cpng=meta_shopping_tags",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $299.99 (was $399.99, 25% off) off Target's product page.",
      "The same list's Instagram carousel repeats the $299.99 price.",
    ],
    cross: null,
  },
  {
    id: "samsung-65-u8000h", title: "Samsung 65\" 4K Crystal Series U8000H Smart TV", store: "Target",
    category: "Home & TVs", price: 299.99, was: 399.99, bonus: 35,
    url: "https://www.target.com/p/samsung-65-34-4k-crystal-series-samsungvision-ai-companion-smart-tizen-os-tv-un65u8000h/-/A-95003227",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $299.99 (was $399.99, 25% off) off Target's product page — the TV doorbuster of the list.",
      "Target's press release confirms up to 30% off select Samsung TVs, 22–29 Nov.",
    ],
    cross: null,
  },
  {
    id: "jbl-charge-5", title: "JBL Charge 5 Portable Bluetooth Speaker", store: "Target",
    category: "Audio", price: 124.99, was: 179.99, bonus: 35,
    url: "https://www.target.com/p/jbl-charge-5-portable-bluetooth-waterproof-speaker-teal/-/A-82290116?media_type=image",
    checked: CHECKED_B3, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026; Target product page (Teal), read 28 Nov 2026",
    evidence: [
      "Target's product page (Teal, A-82290116) shows $124.99 in stock; Benable read the same $124.99 (was $179.99, 31% off) off the page on 22 Nov.",
      "The same list's Instagram carousel repeats the $124.99 price.",
    ],
    cross: null,
  },
  {
    id: "beats-pill", title: "Beats Pill Wireless Bluetooth Speaker", store: "Target",
    category: "Audio", price: 94.99, was: 149.99, bonus: 35,
    url: "https://www.target.com/p/beats-pill-wireless-bluetooth-speaker-pink/-/A-94663373?content_id=STORY-48121&preselect=92268975",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $94.99 (was $149.99, 37% off) off Target's product page.",
      "Target's press release confirms up to 50% off select Beats speakers, 22–29 Nov.",
    ],
    cross: null,
  },
  {
    id: "bose-qc-earbuds", title: "Bose QuietComfort Wireless Noise Cancelling Earbuds", store: "Target",
    category: "Audio", price: 129.99, was: 179.99, bonus: 35,
    url: "https://www.target.com/p/bose-quietcomfort-true-wireless-bluetooth-earbuds-black/-/A-92407083?preselect=95194855",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $129.99 (was $179.99, 28% off) off Target's product page — $50 off in the same Bose line as the headphones deal.",
      "The same list's Instagram carousel repeats the $129.99 price.",
    ],
    cross: null,
  },
  {
    id: "airpods-4", title: "Apple AirPods 4", store: "Walmart",
    category: "Audio", price: 89, was: 129.99, bonus: 35,
    url: "https://www.walmart.com/ip/Apple-AirPods-4/11381374703?athAsset=eyJhdGhjcGlkIjoiMTEzODEzNzQ3MDMiLCJhdGhzdGlkIjoiQ1MwNTV%2BQ1MwMDQiLCJhdGhwb3NiIjoiMCIsImF0aGFuY2lkIjoiMTc3Nzk2MDE2NjQiLCJhdGhyayI6MC4wfQ==&athena=true&athbdg=L1102",
    checked: CHECKED_AT, source: "Slickdeals, 17 Nov 2026; DealSelected; Walmart in-store photo, 27 Nov",
    evidence: [
      "Slickdeals: Walmart has the AirPods 4 (MXP63LL/A) at $89, down from $129.99.",
      "A Walmart in-store Black Friday photo posted 27 Nov shows the same $89.00 shelf price, $40.99 off.",
    ],
    cross: null,
  },
  {
    id: "pixel-11-pro", title: "Google Pixel 11 Pro 256GB (Unlocked)", store: "Amazon",
    category: "Tech", price: 799, was: 1099, bonus: 35,
    url: "https://www.amazon.com/Google-Pixel-11-Pro-Smartphone/dp/B0H82XM1S2?ref_=ast_sto_dp&th=1&tag=theverge02-20",
    checked: CHECKED_B4, source: "9to5Google Black Friday deals, 27 Nov 2026; WhistleOut, Best Buy Pixel 11 Pro, 27 Nov 2026",
    evidence: [
      "9to5Google (27 Nov): Pixel 11 Pro from $799 (Reg. $1,099) at Amazon and Best Buy — $300 off the new flagship.",
      "WhistleOut confirms the same $799 unlocked price at Best Buy with no activation or plan strings; TechRadar and DansDeals call $799 a record low. Replaces the Pixel 11, for which no Amazon /dp/ page surfaced after five searches.",
    ],
    cross: "Also $799 at Best Buy (9to5Google, 27 Nov).",
  },
  {
    id: "samsung-55-u8000h", title: "Samsung 55\" 4K Crystal Series U8000H Smart TV", store: "Target",
    category: "Tech", price: 249.99, was: 329.99, bonus: 35,
    url: "https://www.target.com/p/samsung-55-34-4k-crystal-series-samsungvision-ai-companion-smart-tizen-os-tv-un55u8000h/-/A-95003224",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $249.99 (was $329.99, 24% off) off Target's product page.",
      "Target's press release confirms up to 30% off select Samsung TVs, 22–29 Nov.",
    ],
    cross: null,
  },
  {
    id: "hot-wheels-20pack", title: "Hot Wheels Toy Cars & Trucks 20-Pack", store: "Target",
    category: "Toys", price: 35.99, was: 48.99, bonus: 35,
    url: "https://www.taRGET.COM/p/hot-wheels-toy-cars-trucks-20-pack-set-of-20-1-64-scale-vehicles-styles-may-vary/-/A-1010742830",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $35.99 (was $48.99, 27% off) off Target's product page — 20 cars at about $1.80 each.",
      "Target's press release confirms up to 50% off select Hot Wheels toys, 22–29 Nov.",
    ],
    cross: null,
  },
  {
    id: "pokemon-multipack", title: "Pokémon TGT Battle Figure Multipack - 10pk", store: "Target",
    category: "Toys", price: 34.99, was: 63.99, bonus: 25,
    url: "https://www.Target.Com/p/pok-233-mon-tgt-battle-figure-multipack-10pk/-/A-94972363",
    checked: CHECKED_B4, source: "Target category pages (JSON-LD), read 28 Nov 2026; Target product page (A-94972363), read 28 Nov 2026",
    evidence: [
      "Target's product page (A-94972363) shows the 10-pack at $34.99, was $63.99 — a new lower price, 45% off, 4.6 stars from 27 ratings, in stock.",
      "Honest caveat: the same 10-pack was $20.99 during Target's early-November 40% toy promo and $34.99 on the shelf before that, so $34.99 is a good current price, not the promo low — scored as strong, not a record low. It replaces the 24-pack, whose promo price ended (now $46.49).",
    ],
    cross: null,
  },
  {
    id: "monster-jam-truck", title: "Monster Jam Grave Digger RC Monster Truck 1:64", store: "Target",
    category: "Toys", price: 14.99, was: 24.99, bonus: 25,
    url: "https://www.target.com/p/monster-jam-grave-digger-rc-monster-truck-1-64-scale/-/A-89194258?irgwc=1&clkid=169a790dNa10711ef9e55d3719f0d879d&cpng=PTID3&lnm=1945656&afid=Target+-+Creator+Branded+Portal&ref=tgt_adv_xasd0002&im_link_scheme=https",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $14.99 (was $24.99, 40% off) off Target's product page.",
      "Target's press release confirms up to 50% off select toys, 22–29 Nov.",
    ],
    cross: null,
  },
  {
    id: "allegra-boots", title: "Women's Allegra Tall Dress Boots - A New Day", store: "Target",
    category: "Fashion", price: 27, was: 45, bonus: 15,
    url: "https://www.target.com/p/women-39-s-allegra-wide-width-tall-dress-boots-a-new-day-8482-cognac-8-5w/-/A-1011080247",
    checked: CHECKED_B4, source: "Target product page (Cognac 8.5W), read 28 Nov 2026; Target Black Friday boots category page, 28 Nov 2026",
    evidence: [
      "Target's product page (Cognac 8.5W, A-1011080247) shows $27.00 in stock, 4.6 stars from 19 ratings.",
      "Target's Black Friday boots page lists the Allegra at $27.00, reg $45.00 — 40% off; memory-foam insole, zip closure. The linked wide-width variant is $27.00, as is the regular-width Allegra. Replaces the Hoka Kawana 3, for which no en/us Hoka page exists.",
    ],
    cross: null,
  },
  {
    id: "instant-pot-duo", title: "Instant Pot Duo 7-in-1, 6-Quart", store: "Amazon",
    category: "Kitchen", price: 59.99, was: 109.99, bonus: 15,
    url: "https://www.amazon.com/dp/B00FLYWNYQ/ref=pd_hp_d_btf_ci_mcx_mr_ca_id_hp_d",
    checked: CHECKED_AT, source: "20somethingfinance Amazon Black Friday list, published 25 Nov 2026",
    evidence: [
      "20somethingfinance lists $59.99 (list price $109.99) in its live Amazon Black Friday Week deals.",
      "Caution: the $109.99 'was' is the list price, not a tracked usual price — so the evidence bonus is kept low.",
    ],
    cross: null,
  },
  {
    id: "apple-watch-s12", title: "Apple Watch Series 12 GPS 42mm", store: "Walmart",
    category: "Tech", price: 299, was: 399, bonus: 45,
    url: "https://www.walmart.com/ip/Apple-Watch-Series-12-GPS-42mm-Black-Aluminum-Case-with-Black-Sport-Band-M-L/20989561129",
    checked: CHECKED_AT, source: "DealNews Walmart Black Friday + 9to5Toys, 23 Nov 2026",
    evidence: [
      "DealNews lists the 42mm GPS at $299, down from $399 — $100 off.",
      "9to5Toys flagged it as a new all-time low; stupiddope (23 Nov) confirms the same $299.",
    ],
    cross: null,
  },
  {
    id: "vizio-75-qled", title: "VIZIO 75\" Class 4K QLED Smart TV", store: "Walmart",
    category: "Home & TVs", price: 348, was: 428, bonus: 35,
    url: "https://www.walmart.com/ip/VIZIO-75-Class-Class-Quantum-4K-QLED-HDR-Limited-Edition-Smart-TV-NEW-2026-VQD75X-10/20164274962",
    checked: CHECKED_AT, source: "DealNews Walmart Black Friday; stupiddope, 23 Nov 2026",
    evidence: [
      "DealNews and stupiddope both list the 75-inch QLED at $348, down from $428.",
      "A 19% cut on a big-screen TV: decent value, but not a blowout — scored as routine, not a top deal.",
    ],
    cross: null,
  },
  {
    id: "ipad-a16", title: "Apple iPad A16 11-inch Wi-Fi 128GB", store: "Target",
    category: "Tech", price: 399.99, was: 449, bonus: 15,
    url: "https://www.target.com/p/apple-ipad-a16-10-9-inch-wi-fi-128gb-2025-11th-generation-pink/-/A-85966360?TCID=SMP-6989923327954-6990663355354-6990733790954&media_type=image&preselect=85966333",
    checked: CHECKED_AT, source: "shopmacdeals (Target $399.99), 16 Nov 2026; Kicks&Grips (Amazon $399)",
    evidence: [
      "shopmacdeals lists the Target price at $399.99, $50 off Apple's $449.",
      "Honest caveat: the same tablet was $324 last Black Friday, so $399 is $50 below Apple's price but not a record low.",
    ],
    cross: "Also $399 at Amazon (Kicks&Grips, 23 Nov).",
  },
  {
    id: "switch-2-bundle", title: "Nintendo Switch 2 + Mario Kart World bundle", store: "Walmart",
    category: "Tech", price: 499, was: 549, bonus: 25,
    url: "https://www.walmart.com/ip/Nintendo-Switch-2-Mario-Kart-World-Bundle/16422361549",
    checked: CHECKED_AT, source: "DealNews Walmart Top 100; stupiddope, 23 Nov 2026",
    evidence: [
      "DealNews lists the bundle at $499 in Walmart's Top 100 Black Friday deals.",
      "Only 9% off the $549 bundle price — the story is the bundle being in stock at a cut, not the discount size.",
    ],
    cross: null,
  },
  {
    id: "barbie-dreamhouse", title: "Barbie DreamHouse Dollhouse 2026", store: "Target",
    category: "Toys", price: 185.99, was: 214.99, bonus: 15,
    url: "https://www.target.com/p/barbie-dreamhouse-dollhouse-2026-2-pools-2-slides-2-houses-elevator-with-3-levels-38-65-pieces-including-furniture-38-accessories/-/A-94998522",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $185.99 (was $214.99, 14% off) off Target's product page.",
      "Benable notes it was in stock at Target on 22 Nov while Mattel's own shop was out — but 14% is a small cut, scored as routine.",
    ],
    cross: null,
  },
  {
    id: "kitchenaid-hand-mixer", title: "KitchenAid Ultra Power 5-Speed Hand Mixer", store: "Target",
    category: "Kitchen", price: 44.99, was: 59.99, bonus: 25,
    url: "https://www.target.com/p/kitchenaid-5-speed-ultra-power-hand-mixer-khm512/-/A-1002879477",
    checked: CHECKED_AT, source: "Benable Target Black Friday list, prices read on Target pages 22 Nov 2026",
    evidence: [
      "Benable read $44.99 (was $59.99, 25% off) off Target's product page.",
      "Target's press release confirms up to 50% off select small appliances, 22–29 Nov.",
    ],
    cross: null,
  },
];

export const CATEGORIES = ["Audio", "Tech", "Home & TVs", "Kitchen", "Toys", "Fashion"];
export const STORES = ["Amazon", "Walmart", "Best Buy", "Target"];
