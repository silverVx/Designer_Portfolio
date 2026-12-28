(() => {
"use strict";

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

const INITIAL_PER_CAT = 4;
const MAX_PER_CAT = 4;
const MAX_BRAND_IDENTITY = 4;

/* ================================================================
   PORTFOLIO DATA (All entries carry Problem · Idea · How · Result)
   ================================================================ */
const WORKS = {
  /* ---- 01. Social & Promotional (4 Curated Real Posts) ---- */
  hazelnut: {
    t: "Hazelnut Cream Latte",
    tag: "Grizzly Cafe · Seasonal Post",
    imgs: ["img/projects/Social Media Hazelnut coffee post.jpg"],
    accent: "#8c5332",
    problem: "Seasonal cafe drinks scroll past in under two seconds when cluttered copy competes with the drink visual.",
    idea: "Anchor bold condensed HAZELNUT lettering above the rim beside an Available Now sticker and warm cream contrast.",
    how: "Paired ultra-bold sans display type with italicized CREAM LATTE subcopy and tones matched to the chilled espresso swirl.",
    result: "Delivers immediate appetite clarity with a clear Visit Us Today callout for local cafe traffic."
  },
  biryani: {
    t: "Special Tasty Biriyani",
    tag: "Promotional Food Post",
    imgs: ["img/projects/Prmotional briyani post.jpg"],
    accent: "#d97706",
    problem: "Delivery promos frequently hide ordering numbers or make headlines fight against warm spiced dishes.",
    idea: "Raise the earthen handi pot center-frame over saffron gold while framing BIRIYANI bold across the warm dark top.",
    how: "Layered outlined repeating background type, a circular Free Home Delivery badge, Call Now pill, and footer contact bar.",
    result: "High appetite impulse paired with zero-friction Call Now action on square social feeds."
  },
  mogumePasta: {
    t: "Mogume! Crafting To Craving",
    tag: "Food Banner Promo",
    imgs: ["img/projects/Promotional Mogume Pasta Ad.jpg"],
    accent: "#b81d24",
    problem: "Restaurant combo banners easily bury food photography under boxy discount badges and dense menus.",
    idea: "Separate bold red appetite copy on the left with a dynamic wavy seam revealing crisp penne pasta & meatballs.",
    how: "Combined expressive rounded display type, warm flame highlights, Limited Time Offer subtitle, and high-contrast Order Now button.",
    result: "Clean web & social promo banner with clear left-to-right visual flow straight to the CTA."
  },
  matchaMilk: {
    t: "Matcha Over Milk",
    tag: "Beverage Typography Post",
    imgs: ["img/projects/Social Media Matcha Over Milk.jpg"],
    accent: "#2d5a27",
    problem: "Minimalist cafe drink posts feel empty if beverage photos sit in isolation without bold graphic presence.",
    idea: "Stack textured forest-green condensed type wall-to-wall behind an iced whipped matcha swirl on soft lavender.",
    how: "Matched fibrous matte green texture across display lettering while overlapping the whipped peak for physical depth.",
    result: "High-impact visual contrast built specifically for fast thumb-stopping feed recognition."
  },

  /* ---- 02. Posters & Print (4 Curated Real Posts) ---- */
  gamepadPoster: {
    t: "Wireless Premium Gamepad",
    tag: "Product Statement Poster",
    imgs: ["img/projects/Poster Wireless Premium Gamepad.jpg"],
    accent: "#b5e61d",
    problem: "Gaming accessory specs read dry and forgettable when treated like an e-commerce spec table.",
    idea: "Float a vibrant volt-lime wireless controller over deep matte charcoal anchored by oversized stacked footer type.",
    how: "Arranged technical specs (40H battery, tactile feedback) into crisp corner HUD rails finished with a barcode stamp.",
    result: "Sharp editorial product poster balancing industrial hardware specs with bold color contrast."
  },
  adidas: {
    t: "Adidas Samba — You Got This",
    tag: "Footwear Statement Poster",
    imgs: ["img/projects/Poster Samba Adidas shoe post.jpg"],
    accent: "#161615",
    problem: "Standard sneaker listings look like static retail catalogues without streetwear energy.",
    idea: "Interlock oversized tilted lowercase adidas lettering behind the floating white/black Samba silhouette.",
    how: "Balanced stark monochrome lighting, top-edge motivational framing, crossed white stripe bar, and crisp barcode footer.",
    result: "Bold print-ready sneaker poster mixing clean negative space with retail barcode realism."
  },
  matchaDivide: {
    t: "The Perfect Divide",
    tag: "Minimal Drink Poster",
    imgs: ["img/projects/Social Media The Perfect Divide Matcha.jpg"],
    accent: "#1b3d17",
    problem: "Promotional drink posters lose impact when backgrounds clash with creamy toppings and syrup drips.",
    idea: "Pair electric lime display typography against deep pine green so the white whipped dome pops immediately.",
    how: "Threaded upper headline layers seamlessly behind the drink crest for crisp typographic interlocking.",
    result: "Ultra-clean beverage poster focusing 100% of viewer attention on flavor texture and contrast."
  },
  weddingCard: {
    t: "Traditional Indian Wedding Invite",
    tag: "Editorial Print Invitation",
    imgs: ["img/projects/wedding card Post.jpg"],
    accent: "#9e2424",
    problem: "Cultural print invitations easily crowd sacred symbols, mandalas, illustrations, and event timing together.",
    idea: "Isolate clean ceremony text inside a central ivory arch panel bordered softly by lotus art and trumpeters.",
    how: "Balanced symmetrical dulha/dholi artwork, gold divider filigrees, auspicious symbol header, and Mumbai venue typography.",
    result: "Print-ready ceremonial card keeping generous parchment margins around essential date, time, and address details."
  },

  /* ---- 03. Carousels (8) ---- */
  gridCarousel: {
    t: "5 Rules of Feed Hierarchy",
    tag: "Educational Carousel",
    imgs: ["carousel-grid"],
    accent: "#d6202b",
    problem: "Design theory carousels lose readers after Slide 2 when slides feel repetitive and textbook-heavy.",
    idea: "Thread one continuous horizontal red hairline across all 6 slides so swiping reveals an unfolding layout.",
    how: "Designed a seamless 6480×1350px artboard split in Photoshop/Illustrator for zero-seam transitions.",
    result: "Generated strong swipe-through completion and frequent designer bookmarks."
  },
  skincareSteps: {
    t: "AM vs PM Routine Guide",
    tag: "Brand Carousel",
    imgs: ["carousel-skin"],
    accent: "#2e7fb8",
    problem: "Multi-step skincare routines confuse beginners who abandon products due to unclear layering order.",
    idea: "Convert step order into numbered side-by-side cards with minimal flat droplet & sun icons.",
    how: "Paired clean serif headings with soft blue gradients and subtle arrows guiding left-to-right swipes.",
    result: "Elevated comment engagement from customers asking for kit bundles."
  },
  ecomMistakes: {
    t: "Why Product Banners Fail",
    tag: "Audit Carousel",
    imgs: ["carousel-audit"],
    accent: "#c46b24",
    problem: "E-commerce founders struggle to see why paid creatives fail to convert before redesigning.",
    idea: "Contrast Before vs After banner crops slide by slide using bold red callout annotations.",
    how: "Built annotated critique frames highlighting CTA contrast, whitespace margins, and focal hierarchy.",
    result: "Brought three direct brand audit inquiries from founder readers."
  },
  colorContrast: {
    t: "Accessible Contrast Cheat Sheet",
    tag: "Design Tips",
    imgs: ["carousel-contrast"],
    accent: "#1f6f54",
    problem: "Trainee designers pick trendy low-contrast palettes that become illegible on budget mobile screens.",
    idea: "Showside-by-side WCAG pass/fail chips with real button mockups instead of abstract color swatches.",
    how: "Illustrated crisp vector toggle matrices and large scannable hex comparisons.",
    result: "Saved heavily by junior designers and social media teams."
  },
  fontPairing: {
    t: "4 Classic Font Pairings",
    tag: "Typography Deck",
    imgs: ["carousel-type"],
    accent: "#292927",
    problem: "Choosing display + body typefaces feels overwhelming without concrete context like pricing or editorial headlines.",
    idea: "Demonstrate each pairing inside an actual mini-poster card per slide.",
    how: "Styled authentic sample headlines, weights, and tracking offsets with zero filler text.",
    result: "Consistent top performer among educational design saves."
  },
  packagingChecklist: {
    t: "Pre-Print Flight Checklist",
    tag: "Production Carousel",
    imgs: ["carousel-print"],
    accent: "#8f3237",
    problem: "First-time print clients submit RGB, 72 DPI screenshots that stall printing schedules.",
    idea: "Turn complex prepress specs into a clean 6-point checklist clients can verify before file export.",
    how: "Illustrated vector crop marks, bleed zones, and CMYK separation visual diagrams.",
    result: "Cut pre-print revision emails noticeably across client projects."
  },
  brandVoiceCards: {
    t: "Visual Tone Breakdown",
    tag: "Identity Carousel",
    imgs: ["carousel-tone"],
    accent: "#3d5a80",
    problem: "Clients ask for 'premium look' without understanding how radius, tracking, and shadows communicate personality.",
    idea: "Compare Soft Organic vs Sharp Brutalist cues across identical wireframe cards.",
    how: "Aligned clean grid callouts on warm paper tones for quick client education during onboarding.",
    result: "Accelerated stakeholder alignment during project kickoffs."
  },
  launchRecap: {
    t: "Drop Metrics & BTS",
    tag: "Storytelling Carousel",
    imgs: ["carousel-bts"],
    accent: "#5e4b8b",
    problem: "Portfolio case posts feel dry when only final polish is shown without messy sketch context.",
    idea: "Sequence pencil thumbnails -> grid wireframe -> final print inside a punchy 5-slide recap.",
    how: "Blended textured sketch scans with sharp cropped screenshots and minimal captions.",
    result: "Demonstrated end-to-end visual thinking rather than surface decoration."
  },

  /* ---- 04. Photo Manipulation (4 Real Composite & Retouch Pieces) ---- */
  doubleExposure: {
    t: "Alpine Lake Double Exposure",
    tag: "Double Exposure Composite",
    imgs: ["img/projects/Image Manipulation double exposure.jpg"],
    accent: "#2b6b78",
    problem: "Editorial portrait concepts needed atmospheric depth blending human contemplation with untouched wilderness.",
    idea: "Align the tranquil waterline cleanly across the cheek profile while dissolving rocky peaks into the hair silhouette.",
    how: "Masked clean profile edges over isolated white ground, screen-blended emerald alpine water & pines, and graded warm-cool tone balance.",
    result: "Seamless editorial key visual demonstrating precision masking and multi-layer exposure control."
  },
  carRetouch: {
    t: "Supercar Paint & Look Grade",
    tag: "Before / After Retouch",
    imgs: ["img/projects/Image Manipulation yash before and after ( 1).jpg"],
    accent: "#6e29c7",
    problem: "Commercial automotive shoots frequently require dramatic paint recolors without losing factory specular gloss on reflections.",
    idea: "Transform a bright red Ferrari F8 cleanly into deep metallic violet with matching rim tint accents beside the raw original.",
    how: "Pen-tooled crisp body & caliper masks in Photoshop, preserved sky/clouds hood reflections via blend-if luminance curves, and graded cool garage tones.",
    result: "Clean client-ready side-by-side retouch proving non-destructive automotive color fidelity."
  },
  glassPoster: {
    t: "Eyes On You",
    tag: "Glass Refraction Manipulation",
    imgs: ["img/projects/Poster Glass manipulation.jpeg"],
    accent: "#1e7a8c",
    problem: "Psychological thriller & editorial portraits need visual tension without relying on generic dark splatters.",
    idea: "Slice clear sharp eye contact horizontally across textured frosted-glass refraction and diagonal cyan-magenta light.",
    how: "Layered vertical/horizontal glass displacement filters in Photoshop with crisp geometric serif type and frame hairlines.",
    result: "Tactile, atmospheric portrait manipulation contrasting frosted obscurity with razor-sharp gaze."
  },
  turmericCream: {
    t: "Goodness of Turmeric — Pack Ad",
    tag: "Product Manipulation & Ad",
    imgs: ["img/projects/Prmotional tumeric cream.jpg"],
    accent: "#d97b24",
    problem: "Skincare product tubes lose key benefit recall when ingredient cues and benefits sit in uniform bullet lists.",
    idea: "Orbit three minimalist benefit icons around a tilted center pack framed by directional turmeric arrows.",
    how: "Composited organic turmeric roots, powder spoon, leaves, and realistic drop shadows on warm cream.",
    result: "Clean D2C visual manipulation linking natural ingredient provenance directly to visible skin outcomes."
  },

  /* ---- 05. AI-Assisted (4 Real Campaign & Character Creatives) ---- */
  aiNewYearTear: {
    t: "Tear Into 2027 — Mindset & Focus",
    tag: "AI + Editorial Typography",
    imgs: ["img/projects/AI-Assisted New year post.png"],
    accent: "#a81f24",
    problem: "New Year motivation posts drown in cliché fireworks while failing to hold viewer saves.",
    idea: "Peel back '2026' like torn crimson paper to reveal '2027' with a classic red coupe racing along the paper tear.",
    how: "Art-directed paper curl texture & scale car shadows alongside structured manifesto copy and highlighted red keywords.",
    result: "High-share editorial post (@growwithashu05) pairing tactile print illusion with disciplined storytelling."
  },
  aiMcdChristmas: {
    t: "McDonald's Festive Fries Tree",
    tag: "AI Surreal Holiday Ad",
    imgs: ["img/projects/AI-Assisted Christmas Mcdonald Ad creative .jpg"],
    accent: "#c41e24",
    problem: "Seasonal fast-food holiday ads often repeat stock red-hat burgers without stopping social feeds.",
    idea: "Turn iconic golden French fries into a sculpted reindeer Christmas tree built by miniature scaffold workers.",
    how: "Generated surreal miniature diorama lighting over crimson velvet bokeh, crowned with glowing 'Merry Christmas' calligraphy.",
    result: "Charming holiday campaign concept turning everyday product geometry into festive miniature theater."
  },
  aiHeinz2027: {
    t: "Heinz 57 — Happy New Year 2027",
    tag: "AI Product Concept Ad",
    imgs: ["img/projects/AI-Assisted Heinz 2027 ad.jpg"],
    accent: "#d60000",
    problem: "Iconic condiment brands need holiday seasonal posts that celebrate exclusively through their product ritual.",
    idea: "Pour glossy ketchup directly from the glass Heinz 57 neck to hand-draw '2027' onto a stark white dinner plate.",
    how: "Art-directed glossy liquid viscosity and overhead rim shadows paired with clean condensed headline alignment.",
    result: "Instant brand recognition inside a clean minimalist overhead composition."
  },
  aiDunkCraving: {
    t: "Dunk The Craving — Cookie Promo",
    tag: "Character Illustration Ad",
    imgs: ["img/projects/AI-Assisted Dunk the Craving cookie.jpg"],
    accent: "#5e3219",
    problem: "Bakery & cookie feed promos look interchangeable when showing static overhead cookie stacks.",
    idea: "Bring a chunky chocolate-chip cookie mascot to life wearing retro sneakers and slam-dunking a choc chunk.",
    how: "Set playful striped caramel backdrop, bold chunky slab-serif copy, and kinetic motion arcs toward the rim.",
    result: "Memorable character-driven sweet treat post built to spark immediate engagement."
  },

  /* ---- 06. Story-Based Design (4 Narrative & Visual Story Pieces) ---- */
  bookCover: {
    t: "The Desire of The Dead Man",
    tag: "Visual Story Cover",
    imgs: ["img/projects/Poster book cover.jpg.jpeg"],
    accent: "#c94324",
    problem: "Symbolic fiction covers quickly turn muddy when too many literal plot details crowd a single cover.",
    idea: "Tell the lone traveler's journey through pure minimalist silhouettes against burnt rust, ochre, and deep wine hills.",
    how: "Constructed clean vector curves leading from the solitary walking shadow up to the solitary mountain tree under a gold sun.",
    result: "Evocative narrative silhouette that tells a complete journey in one silent frame."
  },
  christmasCafe: {
    t: "Joyful Season — Lucific Cafe",
    tag: "Festive Story Campaign",
    imgs: ["img/projects/Social Media cafe christmas post.jpg"],
    accent: "#9e1c24",
    problem: "Holiday cafe specials often squeeze too many drink names across busy tree ornaments and red backgrounds.",
    idea: "Stage a clean diagonal pine-green & deep-crimson split spotlighting Santa's Macha and Pumpkin Latte.",
    how: "Positioned both hero mugs along the color seam with subtle snowflakes, script headline flourishes, and warm gift vignettes.",
    result: "Story-led seasonal mood connecting cafe warmth directly to holiday celebration rituals."
  },
  spf: {
    t: "Why Your Skin Needs SPF",
    tag: "Educational Story Post",
    imgs: ["img/projects/Social Media Sunscreen Post.jpg"],
    accent: "#0e74bc",
    problem: "Skincare benefit explanations read like text walls on social feeds and fail to earn user saves.",
    idea: "Break broad-spectrum UV protection into three quick daily protection moments beside natural skin application.",
    how: "Set luminous sky-blue negative space, three rounded gold-bordered benefit cards, and a direct Save prompt at the bottom.",
    result: "Clear viewer story explaining why daily SPF matters in one saveable glance."
  },
  taco: {
    t: "Bursting With Bold Flavour",
    tag: "Taco's · Flavour Story",
    imgs: ["img/projects/Prmotional Taco Post.jpeg"],
    accent: "#4f7719",
    problem: "Local food promotions need vibrant freshness story plus location details cleanly inside one square.",
    idea: "Use a sharp olive-green diagonal split with suspended tomato & herb toppings around a hero crispy taco.",
    how: "Combined stacked bold headlines, subtle drawn arrows, Order Now typography, and clean contact/location icons on cream.",
    result: "Energy-packed flavour story paired cleanly with store address details."
  },

  /* ---- 07. Brand Identity (MAX 4 — clicking redirects directly to matching Story!) ---- */
  /* ---- 07. Brand Identity (4 Cards Using Real E:\Projects\Brand Assets -> Stories) ---- */
  grizzly: {
    t: "Grizzly Cafe — Identity & Signage",
    tag: "Brand Identity",
    imgs: ["img/brand/Grizzly cafe 3rd Outside of cafe mockup.png"],
    accent: "#3a1f14",
    storyId: "grizzly",
    problem: "A specialty cafe needed a memorable mascot emblem strong enough for circular street blades and cozy takeaway stationery.",
    idea: "Combine a warm bear cradling an espresso cup with a coffee bean mark inside Deep Brown (#3A1F14) and Cream Beige.",
    how: "Designed icon-only, vertical, horizontal, and monochrome marks paired with ESTD. 2026 exterior hanging blade signage.",
    result: "Instant street-level recall backed by cohesive typography across illuminated storefronts."
  },
  arco: {
    t: "Arco Interior Studio — Foil Identity",
    tag: "Identity & Print",
    imgs: ["img/brand/Arco 1st  Mockup.jpg"],
    accent: "#1a1a1a",
    storyId: "arco",
    problem: "An interior architecture studio wanted a minimal geometric emblem reflecting spatial arches without ornamental clutter.",
    idea: "Distill a clean gable roof housing an architectural arch into a crisp monoline symbol — Spaces with character.",
    how: "Constructed custom geometric sans wordmarks (stylized lambda A), olive/charcoal/sand palette specs, and metallic foil print tests.",
    result: "Elevated architectural authority tested seamlessly on textured burgundy paper stationery."
  },
  grizzlyPack: {
    t: "Grizzly Cafe — Cups & Wall Mural",
    tag: "Packaging & Interior",
    imgs: ["img/brand/Grizzly cafe 1st Cup Mockup.png"],
    accent: "#5b6b4a",
    storyId: "grizzlyPack",
    problem: "Brand marks often hold up digitally on screens yet fail across tactile ceramic mugs, paper lids, and ribbed timber walls.",
    idea: "Maintain generous stroke weights inside the bear & bean silhouette so prints stay sharp on stoneware, napkins, and fluted walls.",
    how: "Tested primary brown lockups across takeaway sleeves, ceramic espresso cups, kraft napkins, and acoustic interior paneling.",
    result: "Delivered a unified hospitality touchpoint experience from counter pickup to dine-in seating."
  },
  arcoSignage: {
    t: "Arco — Wayfinding & Billboard",
    tag: "Environmental System",
    imgs: ["img/brand/Arco 3rd Mockup.jpg"],
    accent: "#6b6f5b",
    storyId: "arcoSignage",
    problem: "Architectural practices require logo geometry that scales from subtle brass gallery plaques up to high-visibility outdoor billboards.",
    idea: "Lock consistent icon-to-wordmark spacing grids validated on brushed brass facade plates, backlit cubes, and skyline boards.",
    how: "Created inverted dark, olive-rounded app icons, landscape banner kits, and high-contrast outdoor signage proofs.",
    result: "Complete multi-scale brand system ready for both boutique gallery rooms and large city signage."
  }
};

/* ================================================================
   CATEGORIES (7 Ordered Disciplines — Strictly 4 Posts Per Section)
   Brand Identity Sequential: Grizzly 1–2 -> Arco 3–4
   ================================================================ */
const CATS = [
  {
    id: "social",
    title: "Social & Promotional",
    line: "Four high-impact social creatives from my portfolio campaigns",
    items: ["hazelnut", "biryani", "mogumePasta", "matchaMilk"]
  },
  {
    id: "posters",
    title: "Posters & Print",
    line: "Product statement posters, beverage typography & editorial print work",
    items: ["gamepadPoster", "adidas", "matchaDivide", "weddingCard"]
  },
  {
    id: "carousels",
    title: "Carousels",
    line: "Seamless multi-slide swipeable stories designed for saves and completion",
    items: ["gridCarousel", "skincareSteps", "ecomMistakes", "colorContrast"]
  },
  {
    id: "manipulation",
    title: "Photo Manipulation",
    line: "Double exposure composites, glass refraction & automotive retouching",
    items: ["doubleExposure", "carRetouch", "glassPoster", "turmericCream"]
  },
  {
    id: "ai",
    title: "AI-Assisted",
    line: "Surreal product campaigns, character concepts & editorial typography fusion",
    items: ["aiNewYearTear", "aiMcdChristmas", "aiHeinz2027", "aiDunkCraving"]
  },
  {
    id: "story",
    title: "Story-Based Design",
    line: "Narrative book covers, seasonal warmth & emotion-first visual framing",
    items: ["bookCover", "christmasCafe", "spf", "taco"]
  },
  {
    id: "logo",
    title: "Brand Identity",
    line: "Sequential systems: Grizzly Cafe (1–2) & Arco Interior Studio (3–4) — tap to jump to Stories",
    redirectToStories: true,
    items: ["grizzly", "grizzlyPack", "arco", "arcoSignage"]
  }
];

/* 4 Sequential Stories (1–2 Grizzly Cafe, 3–4 Arco Interior Studio) */
const STORIES = [
  {
    id: "grizzly",
    kicker: "Story 01 · Grizzly Cafe (Identity & Street Signage)",
    img: "img/brand/Grizzly cafe 3rd Outside of cafe mockup.png",
    gallery: [
      { src: "img/brand/Grizzly cafe 3rd Outside of cafe mockup.png", label: "Exterior Sign" },
      { src: "img/brand/Grizzly cafe Variations and logo Details.png", label: "Logo Sheet" },
      { src: "img/brand/Grizzly Cafe logo with name.jpg", label: "Primary Lockup" },
      { src: "img/brand/Grizzly Cafe Only Icon Logo.png", label: "Bear Icon Mark" }
    ],
    title: "Grizzly Cafe — Mark & Street Sign",
    accent: "#3a1f14",
    problem: "An independent cafe needed a memorable symbol feeling warm outdoors on street blades yet clean on tiny app tiles.",
    idea: "Craft a friendly bear cradling an espresso cup with coffee bean detail paired in Deep Brown (#3A1F14), Beige (#F6E6C8), Latte, and Olive Green.",
    how: "Constructed primary, secondary, icon-only, wordmark, and inverse variations — then anchored them onto ESTD. 2026 cafe blade signage.",
    result: "Cohesive hospitality identity built on Great Coffee, Good Vibes, Quality & Togetherness."
  },
  {
    id: "grizzlyPack",
    kicker: "Story 02 · Grizzly Cafe (Packaging & Spatial Mural)",
    img: "img/brand/Grizzly cafe 1st Cup Mockup.png",
    gallery: [
      { src: "img/brand/Grizzly cafe 1st Cup Mockup.png", label: "Cup & Takeaway" },
      { src: "img/brand/Grizzly cafe 2nd cafe wall Mockup.jpg", label: "Acoustic Wall Mural" },
      { src: "img/brand/Grizzly cafe Variations and logo Details.png", label: "Brand Guide" }
    ],
    title: "Grizzly Cafe — Packaging & Interior Space",
    accent: "#5b6b4a",
    problem: "Logos that shine on flat presentation decks can warp or lose contrast across curved ceramic cups and fluted wood cafe walls.",
    idea: "Scale balanced negative-space curves inside the bear silhouette for clean single-color screenprinting across materials.",
    how: "Tested full lockups on matte stoneware espresso mugs, kraft sleeves, napkins, and oversized lounge wall branding.",
    result: "Consistent guest experience connecting every sip and seating wall back to the flagship mark."
  },
  {
    id: "arco",
    kicker: "Story 03 · Arco Interior Studio (Identity & Foil Print)",
    img: "img/brand/Arco 1st  Mockup.jpg",
    gallery: [
      { src: "img/brand/Arco 1st  Mockup.jpg", label: "Silver Foil Print" },
      { src: "img/brand/Arco logo variation.png", label: "Logo System" },
      { src: "img/brand/Arco logo with name.jpg", label: "Wordmark" },
      { src: "img/brand/arco only icon.png", label: "Arch Monogram" }
    ],
    title: "Arco Interior Studio — Identity System",
    accent: "#1a1a1a",
    problem: "An interior design practice needed a refined geometric emblem communicating architectural form without decorative clutter.",
    idea: "Unite a clean pitched roof silhouette enclosing a sculptural curve under the tagline 'Spaces with character.'",
    how: "Custom-kerned Montserrat wordmark with an apex lambda 'A', locked palette (#1A1A1A, #6B6F5B, #D8D3C7, #F5F3EF), and silver-stamped paper stationery.",
    result: "Timeless studio mark ready for architectural pitches, tactile client folders, and digital portfolios."
  },
  {
    id: "arcoSignage",
    kicker: "Story 04 · Arco Interior Studio (Wayfinding & Billboard)",
    img: "img/brand/Arco 3rd Mockup.jpg",
    gallery: [
      { src: "img/brand/Arco 3rd Mockup.jpg", label: "Brass Facade Sign" },
      { src: "img/brand/Arco 2nd Mockup.jpg", label: "Illuminated Cube" },
      { src: "img/brand/Arco 4th Mockup.jpg", label: "Skyline Billboard" },
      { src: "img/brand/Arco banner img.jpg", label: "Hero Banner" }
    ],
    title: "Arco — Environmental & Architectural Signage",
    accent: "#6b6f5b",
    problem: "Real-world studio visibility demands crisp optical hierarchy across brass architectural blades, backlit boxes, and urban billboards.",
    idea: "Preserve clean monoline stroke weight so the roof-and-arch symbol reads effortlessly from pedestrian eye level to skyline scale.",
    how: "Validated icon-wordmark clearance across brushed brass exterior brackets, neon-accented concrete cubes, rooftop billboards, and studio banners.",
    result: "Complete spatial rollout translating Arco's minimalist geometry across physical architecture."
  }
];

/* Videos for Hover Preview + Full Theater Modal (using real artwork posters!) */
const VIDEOS = [
  {
    id: "reel-hazelnut",
    title: "Grizzly Hazelnut Launch Motion",
    duration: "0:18",
    poster: "img/projects/Social Media Hazelnut coffee post.jpg",
    accent: "#8c5332",
    src: "videos/hazelnut-reel.mp4",
    desc: "Animated social teaser revealing condensed display type behind chilled espresso photography."
  },
  {
    id: "reel-samba",
    title: "Adidas Samba Kinetic Reveal",
    duration: "0:24",
    poster: "img/projects/Poster Samba Adidas shoe post.jpg",
    accent: "#161615",
    src: "videos/poster-reel.mp4",
    desc: "Frame-by-frame typographic rhythm breakdown from grid sketch to final sneaker print."
  },
  {
    id: "reel-arco",
    title: "Arco Identity System Showcase",
    duration: "0:20",
    poster: "img/brand/Arco 1st  Mockup.jpg",
    accent: "#1a1a1a",
    src: "videos/arco-reel.mp4",
    desc: "Motion lockup demonstrating architectural arch geometry scaling from app icon to facade signage."
  }
];

/* Realistic Researched 6-Stage Graphic Design Workflow */
const WORKFLOW_STEPS = [
  {
    n: "01",
    title: "Brief & Discovery",
    desc: "Audit business goals, audience psyche, core offer, deliverables, and print vs. digital sizing constraints before touching any tool.",
    out: "Output · Locked Creative Brief & Spec Sheet"
  },
  {
    n: "02",
    title: "Research & Audit",
    desc: "Benchmark category competitors, analyze visual fatigue in the feed, and assemble a disciplined moodboard + palette reference.",
    out: "Output · Competitor Notes & Moodboard"
  },
  {
    n: "03",
    title: "Thumbnails & Layout",
    desc: "Sketch rapid paper compositions to solve focal path, typographic hierarchy, and intentional negative space early.",
    out: "Output · Structural Layout Options"
  },
  {
    n: "04",
    title: "Visual Production",
    desc: "Build scalable vectors, photo composites, and balanced type scales in Illustrator, Photoshop, or InDesign around strict alignment.",
    out: "Output · High-Fidelity Staging Concepts"
  },
  {
    n: "05",
    title: "Critique & Device Check",
    desc: "Tie every choice back to the brief, proof legibility at real 375px phone widths and thumbnail scales, and refine spacing.",
    out: "Output · Approved Master Design"
  },
  {
    n: "06",
    title: "Pre-Flight & Handoff",
    desc: "Verify bleeds, CMYK/RGB color profiles, 300 DPI imagery, and outlined fonts — delivering cleanly organized source & web exports.",
    out: "Output · Ready-to-Publish Asset Package"
  }
];

/* ================================================================
   PROCEDURAL ARTWORK GENERATOR (Clean Fallback Until Local /img Added)
   ================================================================ */
function makeArtworkDataUri(title, tag, accent = "#d6202b", seedKey = "work") {
  let hash = 0;
  for (let i = 0; i < seedKey.length; i++) hash = (hash * 31 + seedKey.charCodeAt(i)) | 0;
  const variant = Math.abs(hash) % 4;
  const safeTitle = String(title || "Graphic Design").replace(/[&<>"]/g, "");
  const safeTag = String(tag || "Studio Work").replace(/[&<>"]/g, "").toUpperCase();

  let motif = "";
  if (variant === 0) {
    motif = `
      <circle cx="480" cy="240" r="145" fill="${accent}" opacity="0.16"/>
      <circle cx="515" cy="225" r="88" fill="${accent}" opacity="0.92"/>
      <rect x="115" y="135" width="235" height="290" rx="12" fill="none" stroke="#181816" stroke-width="2.5" opacity="0.24"/>
    `;
  } else if (variant === 1) {
    motif = `
      <rect x="420" y="95" width="215" height="310" rx="14" fill="${accent}" opacity="0.88" transform="rotate(-7 520 250)"/>
      <circle cx="210" cy="180" r="64" fill="none" stroke="#181816" stroke-width="3" opacity="0.22"/>
      <line x1="85" y1="360" x2="640" y2="360" stroke="${accent}" stroke-width="2" opacity="0.35"/>
    `;
  } else if (variant === 2) {
    motif = `
      <path d="M90 380 L360 110 L620 380 Z" fill="${accent}" opacity="0.15"/>
      <rect x="430" y="120" width="180" height="180" fill="${accent}" opacity="0.9"/>
      <circle cx="470" cy="260" r="46" fill="#f2f0ea"/>
    `;
  } else {
    motif = `
      <rect x="100" y="105" width="520" height="305" rx="16" fill="none" stroke="#181816" stroke-width="1.5" opacity="0.18"/>
      <circle cx="520" cy="215" r="108" fill="${accent}" opacity="0.88"/>
      <rect x="125" y="295" width="160" height="14" rx="7" fill="${accent}" opacity="0.3"/>
    `;
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 540" width="720" height="540">
      <defs>
        <pattern id="g" width="28" height="28" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#181816" opacity="0.12"/>
        </pattern>
      </defs>
      <rect width="720" height="540" fill="#efece4"/>
      <rect width="720" height="540" fill="url(#g)"/>
      ${motif}
      <text x="64" y="88" font-family="Inter,Arial,sans-serif" font-size="14" font-weight="700" letter-spacing="3" fill="${accent}">${safeTag}</text>
      <text x="64" y="452" font-family="Inter,Arial,sans-serif" font-size="34" font-weight="800" fill="#141413">${safeTitle.slice(0, 26)}</text>
      <text x="64" y="486" font-family="Inter,Arial,sans-serif" font-size="14" font-weight="600" fill="#5b5952">ASHU DESIGN STUDIO · ARTBOARD PREVIEW</text>
    </svg>
  `.trim();
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function resolveImgProps(nameOrPath, title, tag, accent) {
  const raw = String(nameOrPath || "");
  const realSrc =
    raw.includes("/") || /\.(jpe?g|png|webp|gif|svg)$/i.test(raw)
      ? encodeURI(raw)
      : `img/${encodeURIComponent(raw)}.jpg`;
  const fallback = makeArtworkDataUri(title, tag, accent, raw);
  return { realSrc, fallback };
}

/* ================================================================
   THEME ENGINE (Light, Black, Inverse)
   ================================================================ */
const THEME_PALETTES = {
  light: {
    wipe: "#f2f0ea",
    cardBg: 0x2b2b29,      // Dark grey paper in white mode
    cardHex: "#2b2b29",
    cardInk: "#f4f2ec",
    cardStroke: 0x454541,
    pin: 0xd6202b,         // Red pins
    line: 0xd6202b         // Red string
  },
  black: {
    wipe: "#070707",
    cardBg: 0xf4f2ed,      // White paper in black mode
    cardHex: "#f4f2ed",
    cardInk: "#111110",
    cardStroke: 0xd8d3c8,
    pin: 0xe62936,         // Red pins
    line: 0xe62936         // Red string
  },
  inverse: {
    wipe: "#031216",
    cardBg: 0xf4f2ed,      // Crisp white paper in inverse mode ("same in inverse")
    cardHex: "#f4f2ed",
    cardInk: "#031216",
    cardStroke: 0x9cf4ff,
    pin: 0xff2b3a,         // Red pins
    line: 0xff2b3a         // Red string
  }
};

let currentTheme = localStorage.getItem("ashu_theme") || "light";
if (!THEME_PALETTES[currentTheme]) currentTheme = "light";

let heroBoardControl = null;

function applyTheme(mode, animate = false) {
  if (!THEME_PALETTES[mode]) mode = "light";
  currentTheme = mode;
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem("ashu_theme", mode);

  $$(".theme-switch button").forEach((btn) => {
    btn.classList.toggle("is-on", btn.dataset.setTheme === mode);
  });

  if (heroBoardControl) {
    heroBoardControl.setTheme(mode);
  }

  if (animate) {
    runMosaicWipe(THEME_PALETTES[mode].wipe);
  }
}

/* Subtle Mosaic Wipe Transition Between Theme Switches */
function runMosaicWipe(colorHex) {
  const cvs = $("#wipe");
  if (!cvs) return;
  const ctx = cvs.getContext("2d");
  const w = (cvs.width = window.innerWidth);
  const h = (cvs.height = window.innerHeight);
  const cols = 12;
  const rows = 8;
  const cw = Math.ceil(w / cols);
  const ch = Math.ceil(h / rows);
  const start = performance.now();
  const dur = 420;

  function draw(now) {
    const t = Math.min(1, (now - start) / dur);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = colorHex;
    const alpha = Math.sin(t * Math.PI) * 0.45;
    if (alpha <= 0.01) {
      ctx.clearRect(0, 0, w, h);
      return;
    }
    ctx.globalAlpha = alpha;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const delay = (c + r) * 0.025;
        const p = Math.max(0, Math.min(1, (t - delay) * 1.4));
        const size = Math.sin(p * Math.PI);
        if (size > 0) {
          ctx.fillRect(c * cw, r * ch, cw * size, ch * size);
        }
      }
    }
    if (t < 1) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, w, h);
  }
  requestAnimationFrame(draw);
}

/* ================================================================
   INTRO GATE (Never blocks sections or navigation jumps)
   ================================================================ */
function setupIntroGate() {
  const gate = $("#introGate");
  if (!gate) return;
  const btn = $("#enterPortfolio");
  const hint = $("#introScrollBtn");

  const dismiss = () => {
    if (gate.classList.contains("is-hidden")) return;
    gate.classList.add("is-hidden");
    document.body.style.overflow = "";
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("touchmove", onTouch);
    window.removeEventListener("keydown", onKey);
  };

  const onWheel = (e) => {
    if (Math.abs(e.deltaY) > 2) dismiss();
  };
  const onTouch = () => dismiss();
  const onKey = (e) => {
    if (["ArrowDown", "PageDown", "Space", "Enter", "Escape"].includes(e.key)) {
      dismiss();
    }
  };

  btn?.addEventListener("click", dismiss);
  hint?.addEventListener("click", dismiss);
  gate.addEventListener("click", dismiss);
  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("touchmove", onTouch, { passive: true });
  window.addEventListener("keydown", onKey);
  window.addEventListener("hashchange", dismiss);
}

/* ================================================================
   RENDER WORK CATEGORIES (7 ordered · 4+More<=8 · Brand Identity -> Stories)
   ================================================================ */
function renderWork() {
  const list = $("#workList");
  if (!list) return;

  list.innerHTML = CATS.map((cat, cIdx) => {
    const cap = cat.redirectToStories ? MAX_BRAND_IDENTITY : MAX_PER_CAT;
    const items = cat.items.slice(0, cap).filter((id) => WORKS[id]);

    const tilesHtml = items
      .map((id) => {
        const w = WORKS[id];
        const imgName = w.imgs[0] || id;
        const { realSrc, fallback } = resolveImgProps(imgName, w.t, w.tag, w.accent);
        const actionHint = cat.redirectToStories ? `Read Story →` : w.tag;

        return `
          <article
            class="tile"
            data-id="${id}"
            data-cat="${cat.id}"
            ${cat.redirectToStories ? `data-story-target="${w.storyId || id}"` : ""}
            tabindex="0"
            role="button"
            aria-label="${w.t} — ${cat.redirectToStories ? "Jump to story" : "Open project details"}"
          >
            <figure>
              <img
                src="${realSrc}"
                alt="${w.t}"
                loading="lazy"
                onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallback}';}"
              />
            </figure>
            <div class="tile-meta">
              <h4>${w.t}</h4>
              <span class="tile-tag">${actionHint}</span>
            </div>
            <p class="tile-excerpt">${w.problem}</p>
          </article>
        `;
      })
      .join("");

    return `
      <section class="cat" id="cat-${cat.id}">
        <header class="cat-head">
          <span class="cat-count">0${cIdx + 1} · ${items.length} Pieces</span>
          <h3>${cat.title}</h3>
          <p class="cat-desc">${cat.line}</p>
        </header>
        <div class="tiles" id="tiles-${cat.id}">
          ${tilesHtml}
        </div>
      </section>
    `;
  }).join("");

  // Click / Keyboard handler on ALL tiles
  list.addEventListener("click", (e) => {
    const tile = e.target.closest(".tile");
    if (!tile) return;
    handleTileActivate(tile);
  });

  list.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const tile = e.target.closest(".tile");
    if (!tile) return;
    e.preventDefault();
    handleTileActivate(tile);
  });
}

function handleTileActivate(tile) {
  const storyTarget = tile.dataset.storyTarget;
  if (storyTarget) {
    jumpToStory(storyTarget);
    return;
  }
  const id = tile.dataset.id;
  if (id && WORKS[id]) {
    openLightbox(id, tile.dataset.cat);
  }
}

/* Jump cleanly from Brand Identity card to matching Story card in #cases */
function jumpToStory(storyId) {
  const el = $(`#case-${storyId}`);
  const target = el || $("#cases");
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "center" });
  if (el) {
    el.classList.remove("is-target");
    void el.offsetWidth;
    el.classList.add("is-target");
    setTimeout(() => el.classList.remove("is-target"), 1600);
  }
}

/* ================================================================
   RENDER 4 STORIES + WORKFLOW + VIDEO REELS
   ================================================================ */
function renderStories() {
  const list = $("#caseList");
  if (!list) return;

  list.innerHTML = STORIES.slice(0, 4)
    .map((s) => {
      const { realSrc, fallback } = resolveImgProps(s.img, s.title, s.kicker, s.accent);
      const thumbsHtml =
        s.gallery && s.gallery.length > 1
          ? `<div class="case-thumbs" role="group" aria-label="${s.title} mockups and logo variations">
              ${s.gallery
                .map((g, gi) => {
                  const gRes = resolveImgProps(g.src, s.title, g.label, s.accent);
                  return `
                    <button
                      type="button"
                      class="case-thumb-btn${gi === 0 ? " is-active" : ""}"
                      data-story-swap="${s.id}"
                      data-src="${gRes.realSrc}"
                      title="${g.label}"
                      aria-label="Show ${g.label}"
                    >
                      <img src="${gRes.realSrc}" alt="${g.label}" loading="lazy" />
                    </button>
                  `;
                })
                .join("")}
            </div>`
          : "";

      return `
        <article class="case-card" id="case-${s.id}" data-story-id="${s.id}">
          <span class="case-dot" aria-hidden="true"></span>
          <div class="case-media-col">
            <figure class="case-media">
              <img
                id="case-img-${s.id}"
                src="${realSrc}"
                alt="${s.title} story visual"
                loading="lazy"
                onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallback}';}"
              />
            </figure>
            ${thumbsHtml}
          </div>
          <div class="case-story">
            <p class="case-kicker">${s.kicker}</p>
            <h3>${s.title}</h3>
            <ul class="case-points">
              <li><strong>Problem:</strong> ${s.problem}</li>
              <li><strong>Idea:</strong> ${s.idea}</li>
              <li><strong>How:</strong> ${s.how}</li>
              <li><strong>Result:</strong> ${s.result}</li>
            </ul>
          </div>
        </article>
      `;
    })
    .join("");

  // Switcher for Brand Identity story mockups & logo sheets
  $$(".case-thumb-btn", list).forEach((btn) => {
    btn.addEventListener("click", () => {
      const sid = btn.dataset.storySwap;
      const targetImg = $(`#case-img-${sid}`);
      if (!targetImg) return;
      targetImg.dataset.fb = "";
      targetImg.src = btn.dataset.src;
      const group = btn.closest(".case-thumbs");
      if (group) {
        $$(".case-thumb-btn", group).forEach((b) => b.classList.remove("is-active"));
      }
      btn.classList.add("is-active");
    });
  });
}

function renderWorkflow() {
  const grid = $("#workflowGrid");
  if (!grid) return;

  grid.innerHTML = WORKFLOW_STEPS.map((step, idx) => {
    const side = idx % 2 === 0 ? "is-left" : "is-right";
    return `
      <div class="wf-row ${side}" data-wf-step="${step.n}">
        <div class="wf-node-lane">
          <span class="wf-node">${step.n}</span>
        </div>
        <article class="wf-step">
          <span class="wf-num">Phase ${step.n}</span>
          <h3>${step.title}</h3>
          <p>${step.desc}</p>
          <div class="wf-out">${step.out}</div>
        </article>
      </div>
    `;
  }).join("");
}

/* Scroll-Driven Left Story Rail/Dots + Curved Workflow SVG Spline */
function setupScrollTimelines() {
  const caseWrap = $("#caseTimelineWrap");
  const caseFill = $("#caseRailFill");
  const caseCards = $$(".case-card");

  const wfWrap = $("#workflowCurveWrap");
  const wfSvg = $("#workflowCurveSvg");
  const wfBg = $("#workflowPathBg");
  const wfFill = $("#workflowPathFill");
  const wfRows = $$(".wf-row");

  let wfPathTotal = 0;

  function buildWorkflowCurve() {
    if (!wfWrap || !wfSvg || !wfBg || !wfFill || wfRows.length < 2) return;
    const wrapRect = wfWrap.getBoundingClientRect();
    if (!wrapRect.width || !wrapRect.height) return;

    wfSvg.setAttribute("viewBox", `0 0 ${wrapRect.width} ${wrapRect.height}`);

    const pts = wfRows.map((row) => {
      const node = $(".wf-node", row);
      const r = (node || row).getBoundingClientRect();
      return {
        x: r.left - wrapRect.left + r.width / 2,
        y: r.top - wrapRect.top + r.height / 2
      };
    });

    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const midY = (p0.y + p1.y) / 2;
      d += ` C ${p0.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${midY.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }

    wfBg.setAttribute("d", d);
    wfFill.setAttribute("d", d);

    wfPathTotal = wfFill.getTotalLength();
    wfFill.style.strokeDasharray = `${wfPathTotal}`;
    updateScrollProgress();
  }

  function updateScrollProgress() {
    const viewTrigger = window.innerHeight * 0.66;

    // 1. Update Design Stories Left Line + Dots
    if (caseWrap && caseFill) {
      const r = caseWrap.getBoundingClientRect();
      const total = Math.max(1, r.height - 52);
      const raw = (viewTrigger - (r.top + 26)) / total;
      const pct = Math.max(0, Math.min(1, raw));
      caseFill.style.height = `${(pct * 100).toFixed(2)}%`;

      caseCards.forEach((card) => {
        const cr = card.getBoundingClientRect();
        const dotY = cr.top + Math.min(cr.height * 0.5, 90);
        card.classList.toggle("is-reached", dotY <= viewTrigger + 20);
      });
    }

    // 2. Update Workflow Curved SVG Path + Nodes
    if (wfWrap && wfFill && wfPathTotal > 0) {
      const wr = wfWrap.getBoundingClientRect();
      const rawWf = (viewTrigger - wr.top) / Math.max(1, wr.height * 0.92);
      const wfPct = Math.max(0, Math.min(1, rawWf));
      wfFill.style.strokeDashoffset = `${(wfPathTotal * (1 - wfPct)).toFixed(1)}`;

      wfRows.forEach((row) => {
        const node = $(".wf-node", row);
        const nr = (node || row).getBoundingClientRect();
        const ny = nr.top + nr.height / 2;
        row.classList.toggle("is-reached", ny <= viewTrigger + 24);
      });
    }
  }

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateScrollProgress();
      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", buildWorkflowCurve);
  window.addEventListener("load", buildWorkflowCurve);
  requestAnimationFrame(buildWorkflowCurve);
}

function renderVideos() {
  const grid = $("#reelGrid");
  if (!grid) return;

  grid.innerHTML = VIDEOS.map((v, idx) => {
    const { realSrc, fallback } = resolveImgProps(v.poster, v.title, "MOTION REEL", v.accent);
    return `
      <article class="video-card" data-video-idx="${idx}" tabindex="0" role="button" aria-label="Play ${v.title}">
        <div class="video-thumb">
          <img
            src="${realSrc}"
            alt="${v.title} poster"
            loading="lazy"
            onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallback}';}"
          />
          <video muted loop playsinline preload="none" src="${v.src}"></video>
          <span class="video-pill">${v.duration} · Reel</span>
        </div>
        <div class="video-meta">
          <h4>${v.title}</h4>
          <span>Open Theater →</span>
        </div>
      </article>
    `;
  }).join("");

  $$(".video-card", grid).forEach((card) => {
    const vid = $("video", card);
    const playPreview = () => {
      if (vid && vid.getAttribute("src")) {
        vid.play().catch(() => {});
        card.classList.add("is-playing");
      }
    };
    const stopPreview = () => {
      if (vid) {
        vid.pause();
        vid.currentTime = 0;
      }
      card.classList.remove("is-playing");
    };
    card.addEventListener("mouseenter", playPreview);
    card.addEventListener("mouseleave", stopPreview);
    card.addEventListener("focus", playPreview);
    card.addEventListener("blur", stopPreview);
    card.addEventListener("click", () => {
      openVideoModal(Number(card.dataset.videoIdx));
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openVideoModal(Number(card.dataset.videoIdx));
      }
    });
  });
}

/* ================================================================
   PROJECT LIGHTBOX (Problem · Idea · How · Result)
   ================================================================ */
let lbOrder = [];
let lbCurrentIdx = 0;

function openLightbox(id, catId) {
  const dlg = $("#lb");
  if (!dlg || !WORKS[id]) return;

  const cat = CATS.find((c) => c.id === catId && !c.redirectToStories);
  lbOrder = cat
    ? cat.items.slice(0, MAX_PER_CAT).filter((x) => WORKS[x])
    : CATS.filter((c) => !c.redirectToStories).flatMap((c) => c.items.slice(0, MAX_PER_CAT)).filter((x) => WORKS[x]);

  lbCurrentIdx = Math.max(0, lbOrder.indexOf(id));
  updateLightboxContent();

  if (typeof dlg.showModal === "function") {
    dlg.showModal();
  } else {
    dlg.setAttribute("open", "true");
  }
}

function updateLightboxContent() {
  const id = lbOrder[lbCurrentIdx];
  const w = WORKS[id];
  if (!w) return;

  const imgEl = $("#lbImg");
  const { realSrc, fallback } = resolveImgProps(w.imgs[0] || id, w.t, w.tag, w.accent);
  imgEl.dataset.fb = "";
  imgEl.src = realSrc;
  imgEl.alt = w.t;
  imgEl.onerror = () => {
    if (!imgEl.dataset.fb) {
      imgEl.dataset.fb = "1";
      imgEl.src = fallback;
    }
  };

  $("#lbCat").textContent = w.tag;
  $("#lbTitle").textContent = w.t;
  $("#lbCounter").textContent = `${lbCurrentIdx + 1} / ${lbOrder.length}`;

  $("#lbStructured").innerHTML = `
    <div class="lb-block">
      <span class="lb-block-label">Problem</span>
      <p>${w.problem}</p>
    </div>
    <div class="lb-block">
      <span class="lb-block-label">Idea</span>
      <p>${w.idea}</p>
    </div>
    <div class="lb-block">
      <span class="lb-block-label">How</span>
      <p>${w.how}</p>
    </div>
    <div class="lb-block">
      <span class="lb-block-label">Result</span>
      <p>${w.result}</p>
    </div>
  `;
}

function setupLightbox() {
  const dlg = $("#lb");
  if (!dlg) return;

  $("#lbClose")?.addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg) dlg.close();
  });

  $("#lbPrev")?.addEventListener("click", () => {
    if (!lbOrder.length) return;
    lbCurrentIdx = (lbCurrentIdx - 1 + lbOrder.length) % lbOrder.length;
    updateLightboxContent();
  });

  $("#lbNext")?.addEventListener("click", () => {
    if (!lbOrder.length) return;
    lbCurrentIdx = (lbCurrentIdx + 1) % lbOrder.length;
    updateLightboxContent();
  });
}

/* ================================================================
   SEPARATE VIDEO THEATER MODAL
   ================================================================ */
let activeVideoIdx = 0;

function formatTime(sec) {
  if (!Number.isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function openVideoModal(idx = 0) {
  const modal = $("#videoModal");
  if (!modal) return;
  renderVideoPlaylist();
  loadVideoTrack(idx);
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "true");
}

function loadVideoTrack(idx) {
  activeVideoIdx = Math.max(0, Math.min(VIDEOS.length - 1, idx));
  const v = VIDEOS[activeVideoIdx];
  const video = $("#vmVideo");
  const { realSrc, fallback } = resolveImgProps(v.poster, v.title, "MOTION REEL", v.accent);

  $("#vmTitle").textContent = v.title;
  $("#vmDesc").textContent = v.desc;
  video.poster = realSrc;
  video.src = v.src;
  video.loop = $("#vmLoop")?.classList.contains("is-active") ?? true;
  video.load();
  video.play().catch(() => {});

  $$(".vm-item").forEach((el, i) => el.classList.toggle("is-active", i === activeVideoIdx));

  // Fallback poster notice if offline sample video file hasn't been dropped yet
  video.onerror = () => {
    video.poster = fallback;
    $("#vmPlay").textContent = "Preview";
  };
}

function renderVideoPlaylist() {
  const list = $("#vmList");
  if (!list) return;
  list.innerHTML = VIDEOS.map((v, i) => {
    const { realSrc, fallback } = resolveImgProps(v.poster, v.title, "REEL", v.accent);
    return `
      <button type="button" class="vm-item${i === activeVideoIdx ? " is-active" : ""}" data-track="${i}">
        <img src="${realSrc}" alt="" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallback}';}" />
        <div>
          <strong>${v.title}</strong>
          <span>${v.duration} · Video Reel</span>
        </div>
      </button>
    `;
  }).join("");

  $$(".vm-item", list).forEach((item) => {
    item.addEventListener("click", () => loadVideoTrack(Number(item.dataset.track)));
  });
}

function setupVideoModal() {
  const modal = $("#videoModal");
  const video = $("#vmVideo");
  const playBtn = $("#vmPlay");
  const seek = $("#vmSeek");
  const timeEl = $("#vmTime");
  const muteBtn = $("#vmMute");
  const vol = $("#vmVol");
  const speed = $("#vmSpeed");
  const loopBtn = $("#vmLoop");
  const pipBtn = $("#vmPip");
  const fullBtn = $("#vmFull");

  if (!modal || !video) return;

  const closeAndReset = () => {
    video.pause();
    modal.close();
  };

  $("#vmClose")?.addEventListener("click", closeAndReset);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeAndReset();
  });

  playBtn?.addEventListener("click", () => {
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  });

  video.addEventListener("play", () => {
    if (playBtn) playBtn.textContent = "Pause";
  });
  video.addEventListener("pause", () => {
    if (playBtn) playBtn.textContent = "Play";
  });

  video.addEventListener("timeupdate", () => {
    if (!video.duration) return;
    if (seek) seek.value = String((video.currentTime / video.duration) * 100);
    if (timeEl) timeEl.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
  });

  seek?.addEventListener("input", () => {
    if (!video.duration) return;
    video.currentTime = (Number(seek.value) / 100) * video.duration;
  });

  muteBtn?.addEventListener("click", () => {
    video.muted = !video.muted;
    muteBtn.textContent = video.muted ? "Unmute" : "Mute";
  });

  vol?.addEventListener("input", () => {
    video.volume = Number(vol.value);
    if (video.volume > 0 && video.muted) {
      video.muted = false;
      if (muteBtn) muteBtn.textContent = "Mute";
    }
  });

  speed?.addEventListener("change", () => {
    video.playbackRate = Number(speed.value);
  });

  loopBtn?.addEventListener("click", () => {
    video.loop = !video.loop;
    loopBtn.classList.toggle("is-active", video.loop);
  });

  pipBtn?.addEventListener("click", async () => {
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else if (document.pictureInPictureEnabled && video.requestPictureInPicture) await video.requestPictureInPicture();
    } catch (_) {}
  });

  fullBtn?.addEventListener("click", () => {
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
  });
}

/* ================================================================
   FLUID 3D CARD HOVER ROTATION (Delegated to ALL .tile & .video-card)
   ================================================================ */
function setupAllCardTilt() {
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  if (isTouch) return;

  let activeCard = null;

  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".tile, .video-card");
    if (activeCard && activeCard !== card) {
      activeCard.style.transform = "";
      activeCard = null;
    }
    if (!card) return;

    activeCard = card;
    const rect = card.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const rx = (0.5 - py) * 10;
    const ry = (px - 0.5) * 12;

    card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    card.style.transform = `perspective(960px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px) scale3d(1.012, 1.012, 1.012)`;
  });

  document.addEventListener("pointerout", (e) => {
    if (!activeCard) return;
    if (!e.relatedTarget || !activeCard.contains(e.relatedTarget)) {
      activeCard.style.transform = "";
      activeCard = null;
    }
  });
}

/* ================================================================
   NAVIGATION, WORK DROPDOWN & MOBILE BURGER ALIGNMENT
   ================================================================ */
function setupNavigation() {
  const burger = $("#burger");
  const nav = $("#mainNav");
  const drop = $("#workDrop");
  const dropBtn = $("#workDropBtn");
  const dropMenu = $("#workDropMenu");

  const closeAll = () => {
    nav?.classList.remove("is-open");
    burger?.classList.remove("is-open");
    burger?.setAttribute("aria-expanded", "false");
    drop?.classList.remove("is-open");
    dropBtn?.setAttribute("aria-expanded", "false");
  };

  burger?.addEventListener("click", (e) => {
    e.stopPropagation();
    const opening = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", opening);
    burger.classList.toggle("is-open", opening);
    burger.setAttribute("aria-expanded", String(opening));
  });

  dropBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const opening = !drop.classList.contains("is-open");
    drop.classList.toggle("is-open", opening);
    dropBtn.setAttribute("aria-expanded", String(opening));
  });

  // Smooth dropdown hover on wide screens
  drop?.addEventListener("mouseenter", () => {
    if (window.innerWidth > 960) {
      drop.classList.add("is-open");
      dropBtn?.setAttribute("aria-expanded", "true");
    }
  });
  drop?.addEventListener("mouseleave", () => {
    if (window.innerWidth > 960) {
      drop.classList.remove("is-open");
      dropBtn?.setAttribute("aria-expanded", "false");
    }
  });

  $$("a", nav).forEach((link) => {
    link.addEventListener("click", () => closeAll());
  });
  $$("a", dropMenu).forEach((link) => {
    link.addEventListener("click", () => closeAll());
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#topbar")) closeAll();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) {
      nav?.classList.remove("is-open");
      burger?.classList.remove("is-open");
      burger?.setAttribute("aria-expanded", "false");
    }
  });
}

/* ================================================================
   MINIMAL CURSOR LENS + SCROLL REVEAL
   ================================================================ */
function setupCursor() {
  if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
  const ring = $("#cursorRing");
  const lens = $("#cursorLens");
  if (!ring || !lens) return;

  let tx = -120;
  let ty = -120;
  let cx = -120;
  let cy = -120;
  let visible = false;

  document.addEventListener("pointermove", (e) => {
    tx = e.clientX;
    ty = e.clientY;
    if (!visible) {
      visible = true;
      ring.classList.add("is-visible");
    }
    const overCard = e.target.closest(".tile, .video-card");
    const overInteractive = e.target.closest("a, button, select, input");
    lens.classList.toggle("is-active", Boolean(overCard));
    ring.classList.toggle("is-hover", Boolean(overInteractive && !overCard));
  });

  document.addEventListener("pointerleave", () => {
    visible = false;
    ring.classList.remove("is-visible", "is-hover");
    lens.classList.remove("is-active");
  });

  function loop() {
    cx += (tx - cx) * 0.22;
    cy += (ty - cy) * 0.22;
    const tr = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
    ring.style.transform = tr;
    lens.style.transform = tr;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}

function setupScrollReveal() {
  const bands = $$(".band");
  if (!("IntersectionObserver" in window)) return;

  // Keep tall bands like #work always visible; gently reveal compact bands if below fold
  const compact = bands.filter((b) => b.id !== "work" && b.offsetHeight < window.innerHeight * 1.4);
  compact.forEach((b) => {
    const rect = b.getBoundingClientRect();
    if (rect.top > window.innerHeight * 0.92) {
      b.classList.add("reveal-ready");
    }
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          entry.target.classList.remove("reveal-ready");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px -20px 0px" }
  );

  compact.forEach((b) => io.observe(b));

  // Failsafe so no section ever stays hidden
  window.addEventListener(
    "scroll",
    () => {
      $$(".band.reveal-ready").forEach((b) => {
        if (b.getBoundingClientRect().top < window.innerHeight * 1.05) {
          b.classList.add("is-in");
          b.classList.remove("reveal-ready");
        }
      });
    },
    { passive: true }
  );
}

/* ================================================================
   HERO PERIMETER PINBOARD (Real Design Artwork on Every Hover Card
   + Curved Red String Connecting Perimeter Pins Clear of Title)
   ================================================================ */
function setupHeroBoard() {
  const board = $("#heroBoard");
  const pinsLayer = $("#heroPinsLayer");
  const svg = $("#heroStrings");
  if (!board || !pinsLayer || !svg) return null;

  // 6 perimeter slots matching their exact portfolio designs (clear of center Port/folio & character)
  const HERO_CARDS = [
    { workId: "hazelnut", label: "HAZELNUT", xPct: 12, yPct: 24, rot: -7 },
    { workId: "adidas", label: "SAMBA", xPct: 88, yPct: 25, rot: 7 },
    { workId: "glassPoster", label: "EYES ON U", xPct: 10, yPct: 53, rot: 5 },
    { workId: "grizzly", catId: "logo", label: "GRIZZLY", xPct: 90, yPct: 54, rot: -6 },
    { workId: "arco", catId: "logo", label: "ARCO", xPct: 14, yPct: 81, rot: -5 },
    { workId: "doubleExposure", label: "EXPOSURE", xPct: 86, yPct: 81, rot: 6 }
  ];

  // Mobile-friendly horizontal margin tweak so cards hug outer edges without overlapping Port/folio
  function getSlotCoords(card, w) {
    const isNarrow = w < 720;
    const xPct = isNarrow
      ? (card.xPct < 50 ? 13 : 87)
      : card.xPct;
    const yPct = isNarrow
      ? (card.yPct < 35 ? 20 : card.yPct < 65 ? 49 : 79)
      : card.yPct;
    return { xPct, yPct };
  }

  pinsLayer.innerHTML = HERO_CARDS.map((card, i) => {
    const work = WORKS[card.workId];
    if (!work) return "";
    const { realSrc, fallback } = resolveImgProps(work.imgs[0] || card.workId, work.t, work.tag, work.accent);
    return `
      <button
        type="button"
        class="hero-pin-card"
        data-hero-idx="${i}"
        data-id="${card.workId}"
        ${work.storyId ? `data-story-target="${work.storyId}"` : ""}
        style="--rot:${card.rot}deg;"
        aria-label="${work.t} — preview design"
      >
        <span class="pin-bead" aria-hidden="true"></span>
        <div class="hero-pin-thumb">
          <img
            src="${realSrc}"
            alt="${work.t}"
            onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallback}';}"
          />
        </div>
        <span class="hero-pin-label">${card.label}</span>
      </button>
    `;
  }).join("");

  const cardEls = $$(".hero-pin-card", pinsLayer);

  cardEls.forEach((el) => {
    el.addEventListener("click", () => {
      const storyTarget = el.dataset.storyTarget;
      if (storyTarget) {
        jumpToStory(storyTarget);
        return;
      }
      const id = el.dataset.id;
      if (id && WORKS[id]) {
        openLightbox(id, null);
      }
    });
  });

  function drawStrings() {
    const rect = board.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    svg.setAttribute("viewBox", `0 0 ${rect.width} ${rect.height}`);

    const leftPins = [];
    const rightPins = [];

    cardEls.forEach((el, idx) => {
      const card = HERO_CARDS[idx];
      const { xPct, yPct } = getSlotCoords(card, rect.width);
      el.style.left = `${xPct}%`;
      el.style.top = `${yPct}%`;

      const cr = el.getBoundingClientRect();
      const px = cr.left - rect.left + cr.width / 2;
      const py = cr.top - rect.top + 1;
      if (xPct < 50) leftPins.push({ x: px, y: py });
      else rightPins.push({ x: px, y: py });
    });

    leftPins.sort((a, b) => b.y - a.y);
    rightPins.sort((a, b) => a.y - b.y);

    // Smooth curved red perimeter cord rising above the top-center title (never crossing behind Port/folio)
    const topBridge = { x: rect.width * 0.5, y: Math.max(76, rect.height * 0.11) };
    const pts = [...leftPins, topBridge, ...rightPins];

    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = (p0.x + p1.x) / 2;
      const cy = (p0.y + p1.y) / 2 + (i === leftPins.length - 1 || i === leftPins.length ? -18 : 16);
      d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }

    svg.innerHTML = `<path d="${d}" />`;
  }

  // Subtle ambient parallax shift on desktop pointer movement
  if (!window.matchMedia("(hover: none), (pointer: coarse)").matches) {
    let raf = 0;
    window.addEventListener("pointermove", (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const dx = (e.clientX / window.innerWidth - 0.5) * 14;
        const dy = (e.clientY / window.innerHeight - 0.5) * 10;
        svg.style.transform = `translate3d(${(dx * 0.4).toFixed(1)}px, ${(dy * 0.4).toFixed(1)}px, 0)`;
        cardEls.forEach((el, i) => {
          const factor = i % 2 === 0 ? 1 : -0.75;
          el.style.marginLeft = `${(dx * factor).toFixed(1)}px`;
          el.style.marginTop = `${(dy * factor).toFixed(1)}px`;
        });
        raf = 0;
      });
    });
  }

  window.addEventListener("resize", drawStrings);
  window.addEventListener("load", drawStrings);
  requestAnimationFrame(drawStrings);

  return {
    setTheme() {
      drawStrings();
    }
  };
}

/* ================================================================
   BOOTSTRAP
   ================================================================ */
function init() {
  renderWork();
  renderStories();
  renderWorkflow();
  renderVideos();

  setupIntroGate();
  setupNavigation();
  setupLightbox();
  setupVideoModal();
  setupAllCardTilt();
  setupCursor();
  setupScrollReveal();
  setupScrollTimelines();

  heroBoardControl = setupHeroBoard();

  applyTheme(currentTheme, false);

  $$(".theme-switch button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.setTheme;
      if (target && target !== currentTheme) {
        applyTheme(target, true);
      }
    });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
})();
