export type Tab = "problem" | "solution" | "impact";

export type ProjectFeature = {
  icon: string;
  title: string;
  description: string;
  tags?: string[];
};

export type ProjectArchitecture = {
  label: string;
  detail: string;
};

export type ShowcaseItem = {
  seed: number;
  title: string;
  body: string;
  device?: "mobile" | "browser";
  chapter?: string;
  animated?: boolean;
  size?: "split" | "wide";
  image?: string;
  video?: string;
};

export type ProjectCover = {
  device: "mobile" | "browser";
  seed: number;
  accent?: string;
};

export type ProjectMeta = {
  role: string;
  year: string;
  client: string;
  platform?: string;
  degree?: string;
  award?: string;
};

export type Project = {
  id: string;
  n: string;
  title: string;
  category: "Web Application" | "Mobile Application" | "SaaS" | "Dashboard" | "UI Experiment";
  problem: string;
  solution: string;
  stack: string[];
  highlights?: string[];
  impact: string;
  live?: string;
  github?: string;
  gradient: string;
  cover: ProjectCover;
  coverImage?: string;
  meta?: ProjectMeta;
  features?: ProjectFeature[];
  architecture?: ProjectArchitecture[];
  showcase?: ShowcaseItem[];
  stats?: { value: string; label: string }[];
  capabilities?: string[];
};

export const PROJECTS: Project[] = [
{
    id: "elquran",
    n: "01",
    title: "ElQuran: Quran Reading Platform",
    category: "Web Application",
    problem:
      "Users needed a modern, complete Quran reading experience with multiple recitations, translations, and a clean interface.",
    solution:
      "Built a full React web app with all 114 Surahs, elegant Arabic typography, multiple audio recitations, verse-by-verse translations in multiple languages, advanced search, and a responsive emerald-themed design.",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    impact:
      "A complete Quran reading platform with real-time content synchronization serving users worldwide.",
    live: "https://el-quran.vercel.app/",
    github: "https://github.com/saidseghirakram/elQuran",
    gradient: "linear-gradient(135deg,#059669 0%,#10b981 50%,#d1fae5 100%)",
    cover: { device: "browser", seed: 11 },
    coverImage: "/projectsPhoto/quran/home-desktop.png",
    meta: {
      role: "Frontend Developer",
      year: "2023",
      client: "Personal / Community",
      platform: "Web",
    },
    showcase: [
      {
        seed: 201,
        device: "browser",
        title: "The home, wide open",
        body: "Bismillah opens every session in flowing Arabic typography. The reader and the rest of the platform sit behind a clean, searchable home. The interface steps out of the way of the text.",
        image: "/projectsPhoto/quran/home-desktop.png",
      },
      {
        seed: 202,
        device: "browser",
        title: "114 surahs, one list",
        body: "A fast, searchable grid of every surah with revelation type, ayah count and a one-line summary. Jumping between chapters takes a single click.",
        image: "/projectsPhoto/quran/surah-select.png",
      },
      {
        seed: 203,
        device: "browser",
        title: "The reader",
        body: "Verses are numbered, clickable and spaced for comfortable reading. Each surah flows in crisp Arabic typography, with the toolbar and controls tucked quietly around the text.",
        image: "/projectsPhoto/quran/surah-ayat.png",
      },
      {
        seed: 204,
        device: "browser",
        title: "Translations beside the text",
        body: "Verse-by-verse translations sit beside the Arabic in a layout you can toggle in a tap. Multiple languages, no page reload, and the verse stays perfectly aligned.",
        image: "/projectsPhoto/quran/translate-ayat.png",
      },
      {
        seed: 205,
        device: "mobile",
        title: "Beautiful on the road",
        body: "The responsive layout keeps the whole experience intact on a phone. Same surahs, same clean reading, re-flowed for any screen.",
        image: "/projectsPhoto/quran/home-mobile.png",
      },
    ],
  },
{
    id: "fennec",
    n: "02",
    title: "Fennec Booking: Travel Marketplace",
    category: "Mobile Application",
    problem:
      "The Algerian travel market lacked a unified mobile platform where users could search, book, pay, and manage their entire journey: flights, hotels, transfers, visas, and mobile recharge. All from one phone.",
    solution:
      "Architected and built the entire frontend platform from scratch as Lead Frontend Developer. A cross-platform mobile app (Android & iOS) with feature-based architecture spanning 8+ product lines, real-time support, a digital wallet, and multilingual support with RTL. Shipped to the App Store and Google Play.",
    stack: [],
    highlights: ["Frontend Lead · 13 months", "15K+ downloads", "Built end-to-end from scratch"],
    impact:
      "15K+ downloads across iOS and Android. Led the frontend for 13 months: a complete travel ecosystem in users' pockets, one codebase and one app for every travel need, live on the App Store and Google Play.",
    gradient: "linear-gradient(135deg,#5b21b6 0%,#a855f7 35%,#f6f1e9 100%)",
    cover: { device: "mobile", seed: 16, accent: "#7c3aed" },
    coverImage: "/projectsPhoto/fennecbooking/homepage.png",
    meta: {
      role: "Frontend Lead",
      year: "Oct 2025 · Nov 2026",
      client: "Travel Fintech Startup",
      platform: "iOS & Android",
    },
    features: [
      {
        icon: "plane",
        title: "Flights",
        description:
          "Search, compare, customize baggage and seats, book, pay, and download digital tickets. All in one flow.",
        tags: ["Search", "Compare", "Seats & Baggage", "E-ticket"],
      },
      {
        icon: "building",
        title: "Hotels",
        description:
          "Search by destination, room selection, interactive map view, booking and payment integration.",
        tags: ["Search", "Room selection", "Map view", "Booking"],
      },
      {
        icon: "package",
        title: "Travel Packages",
        description: "Flight and hotel bundles in a single unified booking flow with smart pricing.",
        tags: ["Flight + hotel", "One flow", "Smart pricing"],
      },
      {
        icon: "car",
        title: "Airport Transfers",
        description: "Search, book, and pay for ground transport to and from airports seamlessly.",
        tags: ["Search", "Book", "Pay"],
      },
      {
        icon: "stamp",
        title: "E-Visa",
        description:
          "Browse visa requirements by country and apply online with guided document submission.",
        tags: ["Requirements", "Apply online", "Documents"],
      },
      {
        icon: "smartphone",
        title: "Mobile Recharge",
        description:
          "Instant mobile recharge for Djezzy, Mobilis and Ooredoo. Top up anywhere, anytime.",
        tags: ["Djezzy", "Mobilis", "Ooredoo"],
      },
      {
        icon: "wallet",
        title: "Fennec Pay",
        description:
          "Digital wallet with PIN security, top-up, transfers and fast payments across the platform.",
        tags: ["PIN security", "Top-up", "Transfers"],
      },
      {
        icon: "bot",
        title: "Fenno AI",
        description:
          "Intelligent travel assistant powered by AI for search, support, and guided recommendations.",
        tags: ["Search help", "Support", "Recommendations"],
      },
      {
        icon: "film",
        title: "Travel Reels",
        description: "Destination inspiration and discovery through short-form video content.",
        tags: ["Destinations", "Short film", "Save"],
      },
    ],
    architecture: [
      {
        label: "Robust API Layer",
        detail:
          "Comprehensive API layer handling search, booking, payments, user management, push notifications, and real-time events.",
      },
      {
        label: "Cross-platform Mobile-first UX",
        detail:
          "Single codebase for Android and iOS with touch-optimized interactions, onboarding, biometric auth flows, and adaptive layouts.",
      },
      {
        label: "Real-time Live Support",
        detail:
          "In-app chat with AI support, click-to-call, push notifications, and instant agent connection.",
      },
      {
        label: "Multilingual + RTL",
        detail:
          "Full English, French and Arabic with complete RTL layout support for Algeria and beyond.",
      },
    ],
    showcase: [
      {
        seed: 101,
        device: "mobile",
        chapter: "Home & Discovery",
        title: "The search surface",
        body: "The home screen opens with a trip-type switcher: Round trip, One-way, Multi-City. A city picker set to Oran (ORN), a date, two Adults, Economy, Refundable, and a Search button. Everything the traveler needs to start is right here.",
        image: "/projectsPhoto/fennecbooking/homepage.png",
      },
      {
        seed: 102,
        device: "mobile",
        title: "The platform at a glance",
        video: "/projectsPhoto/fennecbooking/globale-screens.mp4",
        body: "A single sweep across the app: home, flights, hotels, wallet and profile. The entire ecosystem in one scrolling overview.",
      },
      {
        seed: 103,
        device: "mobile",
        chapter: "Flights",
        title: "Results by price and time",
        body: "Flight results list prices alongside duration and stops. Each result shows the carrier, departure time, and total fare — sortable and filterable by price and timing.",
        image: "/projectsPhoto/fennecbooking/flightsearch.png",
      },
      {
        seed: 104,
        device: "mobile",
        title: "Price across the week",
        body: "A horizontal calendar shows fares for each day: 7 sept, 8 sept, 12 sept, with the carrier name pinned below each date so the cheapest day is obvious at a glance.",
        image: "/projectsPhoto/fennecbooking/flightWeekCalender.png",
      },
      {
        seed: 105,
        device: "mobile",
        title: "The full flight flow",
        video: "/projectsPhoto/fennecbooking/flight.mp4",
        body: "From the search screen through results, fare comparison, seat selection and boarding pass. The entire flight booking flow recorded in real use.",
      },
      {
        seed: 106,
        device: "mobile",
        chapter: "Hotels",
        title: "Search by city",
        body: "Hotel results for a destination list properties with star ratings, nightly rates, refundability status and a photo — everything needed to compare and choose in one glance.",
        image: "/projectsPhoto/fennecbooking/hotelSearch.png",
      },
      {
        seed: 107,
        device: "mobile",
        title: "The Sheraton detail",
        body: "Clicking a property opens its full detail view: location, photo gallery, amenities, available room types, check-in and check-out dates, and the total price for the stay.",
        image: "/projectsPhoto/fennecbooking/hotelDetails.png",
      },
      {
        seed: 108,
        device: "mobile",
        title: "Choose your room",
        body: "Room selection presents all available options side by side — room-only, bed and breakfast, and full-amenity rates, each showing capacity, included perks, and a clear per-night price so the choice is easy.",
        image: "/projectsPhoto/fennecbooking/selectRooms.png",
      },
      {
        seed: 109,
        device: "mobile",
        title: "The complete hotel flow",
        video: "/projectsPhoto/fennecbooking/hotel.mp4",
        body: "From the Sheraton search, through room comparison, date selection and final booking. The real hotel booking flow captured in motion.",
      },
      {
        seed: 110,
        device: "mobile",
        chapter: "E-Visa",
        title: "Applicant information",
        body: "A step-by-step form (step 3 of 7) with fields for First Name, Last Name, Date of Birth, Nationality, Country of Resident, gender, and a Scan your passport option. Saved traveller details are already populated.",
        image: "/projectsPhoto/fennecbooking/evisaPage.png",
      },
      {
        seed: 111,
        device: "mobile",
        title: "The e-visa flow in motion",
        video: "/projectsPhoto/fennecbooking/evisa.mp4",
        body: "Selecting a country, filling the applicant form, uploading documents and submitting. The guided e-visa application captured step by step.",
      },
      {
        seed: 112,
        device: "mobile",
        chapter: "Fenno AI & Support",
        title: "Fenno says hello",
        body: "Fenno greets the user and awaits a travel question. The AI assistant is ready to help with bookings, destinations and anything else the traveler needs.",
        image: "/projectsPhoto/fennecbooking/fennoAiChatbot.png",
      },
      {
        seed: 113,
        device: "mobile",
        title: "Support, two ways",
        body: "How can we help you today? Choose how to get support: chat with Fenno or reach the Support Team directly. Both paths are ready for any question.",
        image: "/projectsPhoto/fennecbooking/supportPage.png",
      },
      {
        seed: 114,
        device: "mobile",
        chapter: "Wallet",
        title: "Fennec Pay in action",
        video: "/projectsPhoto/fennecbooking/wallet.mp4",
        body: "The digital wallet: balance, top-up, send and transaction history. All captured in a real use recording.",
      },
      {
        seed: 115,
        device: "mobile",
        chapter: "E-SIM & Insurance",
        title: "Get an e-SIM",
        video: "/projectsPhoto/fennecbooking/esim.mp4",
        body: "Browsing destination e-SIMs, choosing a plan, activating it. The full e-SIM purchase flow recorded on device.",
      },
      {
        seed: 116,
        device: "mobile",
        title: "Travel insurance",
        video: "/projectsPhoto/fennecbooking/inssurance.mp4",
        body: "Comparing coverage, selecting a policy and confirming purchase. The insurance flow captured from search to confirmation.",
      },
      {
        seed: 117,
        device: "mobile",
        chapter: "Flixy Travel Reels",
        title: "Discover by swiping",
        video: "/projectsPhoto/fennecbooking/flixy.mp4",
        body: "Short vertical destination reels. Swipe up for the next place, tap to save. The Flixy feed brings travel inspiration to life.",
      },
      {
        seed: 118,
        device: "mobile",
        chapter: "Account & Profile",
        title: "Your profile",
        body: "Your profile page: manage account, favorites, language, currency, voucher settings and more. One surface, every setting.",
        image: "/projectsPhoto/fennecbooking/profilePage.png",
      },
      {
        seed: 119,
        device: "mobile",
        title: "My Bookings",
        body: "My Bookings groups all reservations into Pending, Confirmed and Cancelled tabs. Each booking shows the route, hotel or service, dates and reference number — searchable and manageable from one screen.",
        image: "/projectsPhoto/fennecbooking/myBookingPage.png",
      },
      {
        seed: 120,
        device: "mobile",
        title: "Notifications",
        body: "A running feed of booking updates — new trips added, hotels linked, itinerary changes and status updates all pushed in real time so the traveler is always in the loop.",
        image: "/projectsPhoto/fennecbooking/notificationPage.png",
      },
    ],
    stats: [
      { value: "8+", label: "Product Lines" },
      { value: "3", label: "Languages" },
    ],
    live: "https://play.google.com/store/search?q=fennec+booking&c=apps",
    capabilities: [
      "Unified booking hub with tickets, vouchers and sharing",
      "Digital ticket generation and download",
      "Interactive map views for hotels and transfers",
      "Smart search across all product lines",
      "Push notifications and booking status updates",
      "Secure payment processing and wallet top-up",
      "Profile management and booking history",
      "Onboarding flows and biometric authentication",
    ],
  },
{
    id: "bouraq",
    n: "03",
    title: "Bouraq: Every Travel Offer, One App",
    category: "Mobile Application",
    problem:
      "Algerian travel agencies publish their trips across scattered Facebook pages and phone calls. Travellers can't compare offers, don't know if a seat is really held, and lose track of their booking between the deposit and departure day.",
    solution:
      "A cross-platform client app built with React Native and Expo that gathers offers from many agencies in one place. Travellers browse, filter, and hold seats with a 1,000 DA deposit per traveller, upload the payment receipt, and follow each booking through a six-step timeline until the agency contact unlocks. They can also request a custom trip and let agencies come to them. 41 screens across 7 flows, in French, Arabic (full RTL) and English.",
    stack: ["React Native", "Expo", "REST API", "Push Notifications (FCM)", "i18n · RTL"],
    highlights: ["41 screens", "React Native · Expo", "FR · AR · EN with RTL"],
    impact:
      "One app replacing a dozen agency pages: compare trips from Timimoun to Istanbul, hold a seat for a small deposit, and see exactly where every booking stands, from request to departure.",
    gradient: "linear-gradient(135deg,#3B2283 0%,#5A3FB8 45%,#ECE7FB 100%)",
    cover: { device: "mobile", seed: 17, accent: "#3B2283" },
    coverImage: "/projectsPhoto/bouraq/10-home.jpg",
    meta: {
      role: "Mobile Developer",
      year: "2026",
      client: "Travel Marketplace · Algeria",
      platform: "iOS & Android",
    },
    features: [
      {
        icon: "compass",
        title: "Discover",
        description:
          "Home with destination stories and a swipeable deck of weekly picks, Explore in list or grid, and full-screen filters that count results live.",
        tags: ["Stories", "Card deck", "Live filters"],
      },
      {
        icon: "ticket",
        title: "Book with a deposit",
        description:
          "Three-step checkout: travellers prefilled from the profile, a payment method with a copyable account number, and slide-to-confirm so nobody books by accident.",
        tags: ["Travellers", "CIB / transfer", "Slide to confirm"],
      },
      {
        icon: "receipt",
        title: "Receipt upload",
        description:
          "Photograph the deposit receipt; type and size are validated before upload, and the agency contact unlocks once it's approved.",
        tags: ["Camera", "Validation", "Agency unlock"],
      },
      {
        icon: "route",
        title: "Trip tracking",
        description:
          "Every booking is a boarding-pass ticket with a six-step timeline from requested to completed, with a status told apart by fill, not colour.",
        tags: ["6-step timeline", "Status pills", "Tickets"],
      },
      {
        icon: "plane",
        title: "Plan your own trip",
        description:
          "Request a custom trip with destination, dates, travellers, a budget slider and notes. Agencies answer, and team notes show on each request.",
        tags: ["Custom requests", "Budget slider", "Team notes"],
      },
      {
        icon: "bell",
        title: "Notifications",
        description:
          "Push notifications grouped by day. A deposit that is due is outlined and opens the receipt screen directly.",
        tags: ["FCM push", "Grouped by day", "Deep links"],
      },
      {
        icon: "languages",
        title: "Three languages",
        description:
          "French, Arabic and English chosen on first launch. The whole layout mirrors in RTL, while prices and booking codes keep Western digits.",
        tags: ["FR", "AR · RTL", "EN"],
      },
    ],
    architecture: [
      {
        label: "React Native + Expo",
        detail:
          "One codebase for iOS and Android, with camera and image picking for receipts, secure token storage and push notifications through Expo.",
      },
      {
        label: "Full REST API coverage",
        detail:
          "Every client endpoint has a screen: auth, profile, offers, tags, reviews, bookings, deposit receipts, custom trips and notifications.",
      },
      {
        label: "Guest-first navigation",
        detail:
          "Anyone can browse without an account. Protected actions show a sign-in sheet or wall instead of a dead end.",
      },
      {
        label: "A two-colour design system",
        detail:
          "Purple and white only, taken from the logo. Booking states use fill and outline instead of extra colours, and one flight-path motif ties the screens together.",
      },
    ],
    showcase: [
      { seed: 1001, device: "mobile", chapter: "First Launch", title: "Splash", body: "The white Bouraq logo centred on the brand purple. If the server is asleep, an offline state appears here.", image: "/projectsPhoto/bouraq/01-splash.jpg" },
      { seed: 1002, device: "mobile", title: "Every agency's offers, in one app", body: "First onboarding page: compare trips across Algeria and abroad, from Timimoun to Istanbul.", image: "/projectsPhoto/bouraq/02-onboarding-1.jpg" },
      { seed: 1003, device: "mobile", title: "Hold your seat for 1,000 DA", body: "The deposit model explained before checkout: pay a small amount per traveller, upload the receipt, settle the rest with the agency.", image: "/projectsPhoto/bouraq/03-onboarding-2.jpg" },
      { seed: 1004, device: "mobile", title: "Language first", body: "Pick Français, العربية or English, then create an account, sign in, or browse as a guest.", image: "/projectsPhoto/bouraq/04-onboarding-start.jpg" },
      { seed: 1005, device: "mobile", chapter: "Account", title: "Sign in", body: "Email or phone sign-in. Guests can skip straight to browsing.", image: "/projectsPhoto/bouraq/05-sign-in.jpg" },
      { seed: 1006, device: "mobile", title: "Sign up · who you are", body: "Step one of two: name, an Algerian phone number with the +213 prefix, and an optional gender.", image: "/projectsPhoto/bouraq/06-sign-up-you.jpg" },
      { seed: 1007, device: "mobile", title: "Sign up · secure your account", body: "An email that's already registered is explained inline with a link to sign in, and a strength meter sits under the password.", image: "/projectsPhoto/bouraq/07-sign-up-security.jpg" },
      { seed: 1008, device: "mobile", title: "Forgot password", body: "Field errors show a dashed red border and one short line of help.", image: "/projectsPhoto/bouraq/08-forgot-password.jpg" },
      { seed: 1009, device: "mobile", title: "Reset password", body: "Six code boxes, a resend countdown, a new password, then straight back into the app.", image: "/projectsPhoto/bouraq/09-reset-password.jpg" },
      { seed: 1010, device: "mobile", chapter: "Discover", title: "Home", body: "A purple header with the flight-path motif, a search bar overlapping it, destination story rings (the first one starts a custom trip) and this week's picks as a swipeable card deck.", image: "/projectsPhoto/bouraq/10-home.jpg" },
      { seed: 1011, device: "mobile", title: "Home · browse by kind", body: "A bento grid of trips, special offers and activities with live counts, then the entry to plan your own trip.", image: "/projectsPhoto/bouraq/11-home-scrolled.jpg" },
      { seed: 1012, device: "mobile", title: "Explore", body: "Type tabs with counts and large postcards showing a price sticker, duration and remaining seats.", image: "/projectsPhoto/bouraq/12-explore.jpg" },
      { seed: 1013, device: "mobile", title: "Explore · grid", body: "The toggle at the top right switches to a two-column grid for faster scanning.", image: "/projectsPhoto/bouraq/13-explore-grid.jpg" },
      { seed: 1014, device: "mobile", title: "Filters", body: "Full screen: type tiles, location suggestions, mood tags and a seats-available toggle. The button counts results live.", image: "/projectsPhoto/bouraq/14-filters.jpg" },
      { seed: 1015, device: "mobile", title: "Offer details", body: "Photo, type and rating, three key facts and the agency, then About, Itinerary and Reviews tabs above a floating book bar.", image: "/projectsPhoto/bouraq/15-offer-details.jpg" },
      { seed: 1016, device: "mobile", title: "Offer · about", body: "What's included and the offer's tags. Tapping a tag opens Explore filtered by it.", image: "/projectsPhoto/bouraq/16-offer-about.jpg" },
      { seed: 1017, device: "mobile", title: "Offer · itinerary", body: "The day-by-day plan laid out as a timeline.", image: "/projectsPhoto/bouraq/17-offer-itinerary.jpg" },
      { seed: 1018, device: "mobile", title: "Offer · reviews", body: "Average score, rating spread, your own rating card and other travellers' reviews. The comment box appears once you pick stars.", image: "/projectsPhoto/bouraq/18-offer-reviews.jpg" },
      { seed: 1019, device: "mobile", title: "Guest sheet", body: "A guest who taps Book now gets a sign-in sheet instead of a dead end.", image: "/projectsPhoto/bouraq/19-guest-sheet.jpg" },
      { seed: 1020, device: "mobile", chapter: "Booking", title: "1 · Travellers", body: "The progress bar follows the flight path. One traveller card is open at a time, and the first is filled from your profile.", image: "/projectsPhoto/bouraq/20-book-travellers.jpg" },
      { seed: 1021, device: "mobile", title: "2 · Payment", body: "Three payment methods. The chosen one opens into a purple card with the account number ready to copy.", image: "/projectsPhoto/bouraq/21-book-payment.jpg" },
      { seed: 1022, device: "mobile", title: "3 · Confirm", body: "Price breakdown, what's paid later at the agency, and the deposit. Accept the terms, then slide to confirm.", image: "/projectsPhoto/bouraq/22-book-confirm.jpg" },
      { seed: 1023, device: "mobile", title: "Seats requested", body: "A boarding-pass ticket with the booking code and one clear next step.", image: "/projectsPhoto/bouraq/23-booked.jpg" },
      { seed: 1024, device: "mobile", title: "Deposit receipt", body: "Amount and account first, then the photo. File type and size are checked before upload.", image: "/projectsPhoto/bouraq/24-deposit-receipt.jpg" },
      { seed: 1025, device: "mobile", chapter: "My Trips", title: "My trips", body: "Each ticket shows its status, the price and the one next step.", image: "/projectsPhoto/bouraq/25-my-trips.jpg" },
      { seed: 1026, device: "mobile", title: "No trips yet", body: "An empty state with an icon and a single action.", image: "/projectsPhoto/bouraq/26-no-trips.jpg" },
      { seed: 1027, device: "mobile", title: "Booking · deposit due", body: "The upload card sits above the progress timeline so the next action is obvious.", image: "/projectsPhoto/bouraq/27-booking-deposit-due.jpg" },
      { seed: 1028, device: "mobile", title: "Booking · progress", body: "Six steps from requested to completed, the travellers, then buttons for the receipt and the offer.", image: "/projectsPhoto/bouraq/28-booking-progress.jpg" },
      { seed: 1029, device: "mobile", title: "Agency unlocked", body: "Once the deposit is approved, the agency's contact details appear.", image: "/projectsPhoto/bouraq/29-agency-unlocked.jpg" },
      { seed: 1030, device: "mobile", chapter: "Plan Your Own Trip", title: "Request form", body: "Destination, a date range and the number of travellers.", image: "/projectsPhoto/bouraq/30-request-form.jpg" },
      { seed: 1031, device: "mobile", title: "Budget and notes", body: "A budget slider with quick amounts and a notes field of up to 3,000 characters.", image: "/projectsPhoto/bouraq/31-budget-notes.jpg" },
      { seed: 1032, device: "mobile", title: "My requests", body: "Each request shows its state, plus notes from the team when there are any.", image: "/projectsPhoto/bouraq/32-my-requests.jpg" },
      { seed: 1033, device: "mobile", chapter: "Account & Profile", title: "Saved", body: "A two-column photo mosaic with alternating heights, kept on the device.", image: "/projectsPhoto/bouraq/33-saved.jpg" },
      { seed: 1034, device: "mobile", title: "Notifications", body: "Grouped by day. A deposit that's due is outlined and opens the receipt screen.", image: "/projectsPhoto/bouraq/34-notifications.jpg" },
      { seed: 1035, device: "mobile", title: "No notifications", body: "A calm empty state.", image: "/projectsPhoto/bouraq/35-no-notifications.jpg" },
      { seed: 1036, device: "mobile", title: "Profile", body: "Counts for trips, saved offers and requests, then the account links.", image: "/projectsPhoto/bouraq/36-profile.jpg" },
      { seed: 1037, device: "mobile", title: "Guest profile", body: "Guests can sign in, create an account or change the language.", image: "/projectsPhoto/bouraq/37-guest-profile.jpg" },
      { seed: 1038, device: "mobile", title: "Sign-in wall", body: "My trips, custom trips and notifications show this to guests.", image: "/projectsPhoto/bouraq/38-sign-in-wall.jpg" },
      { seed: 1039, device: "mobile", title: "Personal details", body: "Email is locked. Save stays disabled until something actually changes.", image: "/projectsPhoto/bouraq/39-personal-details.jpg" },
      { seed: 1040, device: "mobile", title: "Password & security", body: "Change your password, sign out, or deactivate the account.", image: "/projectsPhoto/bouraq/40-password-security.jpg" },
      { seed: 1041, device: "mobile", title: "Deactivate", body: "To confirm, you type your email, so it never happens by accident.", image: "/projectsPhoto/bouraq/41-deactivate.jpg" },
    ],
    stats: [
      { value: "41", label: "Screens" },
      { value: "7", label: "Flows" },
      { value: "3", label: "Languages" },
    ],
    capabilities: [
      "Guest browsing with sign-in sheets instead of dead ends",
      "Offer search, type tabs and live-count filters",
      "Reviews with rating spread and inline comments",
      "Three-step booking with slide-to-confirm",
      "Deposit receipt upload with file validation",
      "Six-step booking timeline and agency unlock",
      "Custom trip requests with budget and notes",
      "Push notifications, FR · AR · EN with full RTL",
    ],
  },
{
    id: "psych-ai",
    n: "04",
    title: "Psychology AI Platform",
    category: "SaaS",
    problem:
      "Mental health professionals needed a unified dashboard combining patient diagnostics, AI-powered analysis, and appointment management.",
    solution:
      "Designed and built a modern web platform with integrated LLMs for an AI chat assistant, real-time appointment tracking, pathology search, gender distributions, regional statistics, and visual insights.",
    stack: ["Next.js", "TypeScript", "LLMs", "MongoDB", "Node.js"],
    impact:
      "Empowers doctors to make data-driven decisions through smart analytics and AI integration.",
    github: "https://github.com/",
    gradient: "linear-gradient(135deg,#7c3aed 0%,#a855f7 50%,#e9d8fd 100%)",
    cover: { device: "browser", seed: 13 },
    coverImage: "/projectsPhoto/psychology/1.png",
    meta: {
      role: "Product Engineer",
      year: "2025",
      client: "Yahia Fares University, Médéa",
      platform: "Web",
      degree: "Final Year Project, Master in Software Engineering (ranked 1st)",
    },
    showcase: [
      {
        seed: 401,
        device: "browser",
        title: "One dashboard for clinicians",
        body: "At a glance: today's appointments, pending diagnostics and flagged cases, arranged so the entire day reads left to right without scrolling for answers.",
        image: "/projectsPhoto/psychology/1.png",
      },
      {
        seed: 402,
        device: "browser",
        title: "Ask the AI assistant",
        body: "A clinical copilot that answers natural-language questions about patients, diagnostics and literature, grounded in the data the platform already holds.",
        image: "/projectsPhoto/psychology/2.png",
      },
      {
        seed: 403,
        device: "browser",
        title: "Search the pathology library",
        body: "A searchable repository of pathologies with prevalence, symptoms and linked cases, built for fast retrieval rather than archive dust.",
        image: "/projectsPhoto/psychology/3.png",
      },
      {
        seed: 404,
        device: "browser",
        title: "Appointments & regions",
        body: "Appointment pressure and regional distribution render as live charts, so capacity problems surface before the waiting room does.",
        image: "/projectsPhoto/psychology/4.png",
      },
      {
        seed: 405,
        device: "browser",
        title: "Gender & outcome analytics",
        body: "Gender distributions and treatment outcomes are sliced visually. Trends that took hours of spreadsheets become a single glance.",
        image: "/projectsPhoto/psychology/5.png",
      },
      {
        seed: 406,
        device: "browser",
        title: "Visual insights",
        body: "Every dataset becomes a chart a clinician trusts: incidence, progression and comparisons in consistent, readable tokens.",
        image: "/projectsPhoto/psychology/6.png",
      },
      {
        seed: 407,
        device: "browser",
        title: "Patient-level detail",
        body: "Drilling into a single case keeps the context tight. History, status and actions on one focused surface.",
        image: "/projectsPhoto/psychology/7.png",
      },
      {
        seed: 408,
        device: "browser",
        title: "Reports at a glance",
        body: "Clear summaries rendered for review. The same data a poll of doctors would ask for, already shaped into a decision.",
        image: "/projectsPhoto/psychology/8.png",
      },
    ],
  },
{
    id: "dashboard-management",
    n: "05",
    title: "AdminX: E-commerce Admin Dashboard",
    category: "Dashboard",
    problem:
      "Running an online store means jumping between tools: one for sales, one for customers, one for support tickets, another for logs. Teams need one place to see what's selling, who's buying and what needs attention.",
    solution:
      "Designed and built AdminX, a complete back-office frontend: a KPI overview, analytics with three views, orders, products, users, reports, activity logs, support tickets, third-party integrations and a four-tab settings panel. Every list has search, filters and pagination, and every page opens on its own KPI row, all in one dark, neon-accented design system.",
    stack: ["Vite", "TypeScript", "React", "shadcn-ui", "Tailwind CSS"],
    highlights: ["10 modules", "20+ charts & tables", "Dark design system"],
    impact:
      "A production-shaped admin UI over sample data that shows the information architecture, data visualisation and reusable component patterns a real SaaS back-office needs.",
    live: "https://synth-admin-ui.vercel.app/",
    gradient: "linear-gradient(135deg,#0b0b0b 0%,#14532d 55%,#22ff88 100%)",
    cover: { device: "browser", seed: 16 },
    coverImage: "/projectsPhoto/admin-dashboard/01-home.jpg",
    meta: {
      role: "Frontend Developer",
      year: "2025",
      client: "Personal Project",
      platform: "Web",
    },
    stats: [
      { value: "10", label: "Modules" },
      { value: "4", label: "Settings tabs" },
      { value: "8", label: "Integration categories" },
    ],
    features: [
      {
        icon: "package",
        title: "KPI overview",
        description:
          "Users, revenue, visitors and sessions with period-over-period change, visitor analytics by week, month or year, revenue by category, and recent orders, users and notifications.",
        tags: ["KPI cards", "Week / Month / Year", "Live feed"],
      },
      {
        icon: "film",
        title: "Analytics",
        description:
          "Three views: Overview (visitor trend, devices, conversion), Audience (traffic sources) and Behavior (engagement by page, views vs clicks).",
        tags: ["Area · bar · donut", "3 tabs", "Export"],
      },
      {
        icon: "car",
        title: "Orders, products, users",
        description:
          "Data tables with search, status and category filters, coloured status badges, row actions and pagination.",
        tags: ["Search", "Filters", "Pagination"],
      },
      {
        icon: "stamp",
        title: "Reports",
        description:
          "Monthly sales, sales trends and revenue breakdown by category, with a list of generated reports to view or download.",
        tags: ["Sales overview", "Revenue breakdown", "Download"],
      },
      {
        icon: "bot",
        title: "Support & activity logs",
        description:
          "Support tickets with priority and status, plus an audit trail of every action by user, resource, IP and time.",
        tags: ["Tickets", "Priorities", "Audit trail"],
      },
      {
        icon: "plane",
        title: "Integrations",
        description:
          "Stripe, Google Analytics, Mailchimp, Slack, Zendesk, HubSpot, AWS and Shopify as cards with status, sync toggles and category filters.",
        tags: ["8 categories", "Toggles", "Featured"],
      },
    ],
    architecture: [
      {
        label: "Component system",
        detail:
          "Built on shadcn/ui and Tailwind: one set of cards, tables, badges, tabs and filters reused across all ten modules, so every page reads the same way.",
      },
      {
        label: "Consistent page anatomy",
        detail:
          "Every module follows the same structure: a title, a row of four KPI cards, then the main table or chart with its own search and filters.",
      },
      {
        label: "Data visualisation",
        detail:
          "Line, area, bar, horizontal bar, pie and donut charts with legends and tooltips, all themed to the dark palette and neon accent.",
      },
      {
        label: "Typed client-side app",
        detail:
          "A React + TypeScript single-page app on Vite with client-side routing and typed sample data, ready to plug into a real API.",
      },
    ],
    capabilities: [
      "KPI cards with period-over-period trends on every page",
      "Visitor analytics switchable by week, month and year",
      "Searchable, filterable and paginated data tables",
      "Status filters and coloured status badges",
      "Notifications dropdown from the header",
      "Reports with revenue breakdown and downloads",
      "Audit log of user actions with IP and timestamps",
      "Integrations hub with category filters and sync toggles",
    ],
    showcase: [
      { seed: 701, device: "browser", chapter: "Overview & Analytics", title: "Dashboard", body: "Four KPI cards (users, revenue, monthly visitors, active sessions), visitor analytics switchable by week, month or year, revenue by category, monthly sales, recent orders, latest users and notifications, all on one screen.", image: "/projectsPhoto/admin-dashboard/01-home.jpg" },
      { seed: 702, device: "browser", title: "Analytics · overview", body: "Total visitors, conversion rate, average session and bounce rate, then a visitor-trend area chart, device usage as a donut and conversion rate by month.", image: "/projectsPhoto/admin-dashboard/02-analytics.jpg" },
      { seed: 703, device: "browser", title: "Analytics · audience", body: "Where visitors come from: traffic sources ranked as horizontal bars.", image: "/projectsPhoto/admin-dashboard/03-analytics-audience.jpg" },
      { seed: 704, device: "browser", title: "Analytics · behavior", body: "User engagement per page, with views and clicks plotted together to show where attention drops off.", image: "/projectsPhoto/admin-dashboard/04-analytics-behavior.jpg" },
      { seed: 705, device: "browser", chapter: "Commerce", title: "Orders", body: "Total, processing, delivered and cancelled orders up top, then a searchable orders table with customer, date, items, amount and a coloured status badge.", image: "/projectsPhoto/admin-dashboard/05-orders.jpg" },
      { seed: 706, device: "browser", title: "Filter by status", body: "A status dropdown narrows the table to delivered, processing, pending or cancelled orders, next to a date range and export.", image: "/projectsPhoto/admin-dashboard/06-orders-status-filter.jpg" },
      { seed: 707, device: "browser", title: "Notifications", body: "The bell in the header opens the latest events (new orders waiting to be processed), with a link to the full list.", image: "/projectsPhoto/admin-dashboard/07-notifications.jpg" },
      { seed: 708, device: "browser", title: "Products", body: "The product inventory with category, price, stock and status (in stock, low stock, out of stock), filters by category and status, and an Add Product action.", image: "/projectsPhoto/admin-dashboard/08-products.jpg" },
      { seed: 709, device: "browser", title: "Users", body: "User management with avatars, status, role (admin, editor, customer, support), last login and signup date, filters by role and status.", image: "/projectsPhoto/admin-dashboard/09-users.jpg" },
      { seed: 710, device: "browser", chapter: "Reporting & Operations", title: "Reports · sales overview", body: "Report counts and revenue growth, a monthly sales chart, sales trends, and a table of available reports to view or download.", image: "/projectsPhoto/admin-dashboard/10-reports.jpg" },
      { seed: 711, device: "browser", title: "Reports · revenue breakdown", body: "Revenue by product category (electronics, clothing, footwear, accessories) as a ranked bar chart.", image: "/projectsPhoto/admin-dashboard/11-reports-revenue-breakdown.jpg" },
      { seed: 712, device: "browser", title: "Activity logs", body: "Every action in the system (logins, product updates, order status changes, deleted tickets) with the user, a colour-coded action type, the resource, the timestamp and the IP address.", image: "/projectsPhoto/admin-dashboard/12-activity.jpg" },
      { seed: 713, device: "browser", title: "Support tickets", body: "Open, in-progress and resolved tickets with subject, requester, priority and status, filterable by status and priority.", image: "/projectsPhoto/admin-dashboard/14-support.jpg" },
      { seed: 714, device: "browser", title: "Integrations", body: "Connected services (Stripe, Google Analytics, Mailchimp, Slack, Zendesk, HubSpot, AWS, Shopify) as cards with status, last sync and an on/off toggle, filtered by payment, analytics, marketing, communication, support, cloud or e-commerce.", image: "/projectsPhoto/admin-dashboard/13-integrations.jpg" },
      { seed: 715, device: "browser", chapter: "Settings", title: "Profile", body: "Avatar, name, email, role and timezone in a single profile card.", image: "/projectsPhoto/admin-dashboard/15-settings.jpg" },
      { seed: 716, device: "browser", title: "Notification preferences", body: "Toggles for security alerts, new orders, monthly reports and marketing emails.", image: "/projectsPhoto/admin-dashboard/16-settings-notifications.jpg" },
      { seed: 717, device: "browser", title: "Security", body: "Two-factor authentication, session timeout, password change and recent login activity by device.", image: "/projectsPhoto/admin-dashboard/17-settings-security.jpg" },
      { seed: 718, device: "browser", title: "Appearance", body: "Theme options (dark, darker or system) and six accent colours to choose from.", image: "/projectsPhoto/admin-dashboard/18-settings-appearance.jpg" },
    ],
  },
{
    id: "ig-automation",
    n: "06",
    title: "IG Automation: Instagram Growth Platform",
    category: "SaaS",
    problem:
      "Growing an Instagram account as a solo creator means answering every comment by hand, paying for tools like ManyChat to send DMs, and spending hours editing each reel. Inconsistency kills reach.",
    solution:
      "Built my own Instagram automation platform on the official Meta Graph API: comment-to-DM flows with a follow gate, keyword rules, a conversations inbox and live analytics. A Video Editor queue sends raw footage and a Darija script to a local runner that drives a Claude Code editing pipeline, then brings the finished reel back for review and approval.",
    stack: ["Next.js", "TypeScript", "Meta Graph API", "Drizzle ORM", "Neon Postgres", "Upstash Redis & QStash", "Claude Code", "Remotion"],
    highlights: ["Replaces ManyChat", "Webhook-driven", "AI video pipeline"],
    impact:
      "Runs @akram4dev in production: new reels launch with an Auto DM rule, about 45% of commenters who are asked to follow do so, and the editing pipeline has produced 30+ motion-graphics reels.",
    gradient: "linear-gradient(135deg,#000000 0%,#1a2e05 55%,#D6F439 100%)",
    cover: { device: "browser", seed: 18 },
    coverImage: "/projectsPhoto/ig-automation/01-overview.webp",
    meta: {
      role: "Product · Full-stack Development · Automation",
      year: "2026",
      client: "Personal Product (@akram4dev)",
      platform: "Web + local runner",
    },
    stats: [
      { value: "45%", label: "Follow-confirm rate" },
      { value: "25", label: "Posts & reels synced" },
      { value: "30+", label: "Reels edited by the pipeline" },
    ],
    features: [
      {
        icon: "bot",
        title: "Auto DM on comment",
        description:
          "Pick any post or reel, set a keyword, and everyone who comments it gets a public reply and a private DM with the promised resource.",
        tags: ["Keyword trigger", "Public reply", "DM payload"],
      },
      {
        icon: "bell",
        title: "Follow gate",
        description:
          "Before sending the payload the bot asks the commenter to follow and reply DONE, turning every giveaway into new followers.",
        tags: ["Follow check", "Two-step DM"],
      },
      {
        icon: "route",
        title: "Rules engine",
        description:
          "Comment triggers and their DM responses in one table, with on/off toggles, per-post scope and 7-day match and payload counts.",
        tags: ["Any comment / keyword", "Per post", "7d stats"],
      },
      {
        icon: "package",
        title: "Analytics overview",
        description:
          "Comments matched, DMs sent, payloads delivered and follow-confirm rate with trends against the previous 7 days, a 24-hour activity chart and a live event log.",
        tags: ["KPIs", "Activity chart", "Event log"],
      },
      {
        icon: "film",
        title: "AI Video Editor",
        description:
          "Paste a raw video link and a Darija script. A runner on my PC claims the job, runs a Claude Code session with my editing rules, streams every log line back, and submits the reel for review.",
        tags: ["Job queue", "Claude Code", "Review & approve"],
      },
      {
        icon: "languages",
        title: "Style Skill",
        description:
          "The brand, motion and typography rules the editor reads before every run, versioned in the platform so every reel keeps the same look.",
        tags: ["Versioned", "CLAUDE.md"],
      },
    ],
    architecture: [
      {
        label: "Official Meta Graph API",
        detail:
          "Instagram OAuth login, long-lived tokens refreshed by a daily cron, and signed webhooks for comments and messages. No scraping and no unofficial APIs.",
      },
      {
        label: "Queue-backed webhooks",
        detail:
          "Webhook events are verified, de-duplicated with Redis idempotency keys and processed through QStash, so a burst of comments never drops a DM.",
      },
      {
        label: "Typed data layer",
        detail:
          "Postgres on Neon with Drizzle ORM for posts, rules, conversations, events, daily stat rollups and editor jobs.",
      },
      {
        label: "Local runner bridge",
        detail:
          "A Node runner polls the platform with a token, claims edit jobs and runs the Remotion and Python video pipeline locally, then uploads the result. Heavy rendering stays on my machine while the dashboard stays on Vercel.",
      },
    ],
    capabilities: [
      "Comment-to-DM automation on any post or reel",
      "Follow gate before sending a payload",
      "Keyword and any-comment triggers",
      "Live preview of what the commenter sees",
      "Conversations inbox",
      "Daily stats rollup and token refresh crons",
      "Remote video-editing job queue with review",
      "Versioned editing style rules",
    ],
    showcase: [
      { seed: 1101, device: "browser", chapter: "Analytics", title: "Overview", body: "Comments matched, DMs sent, payloads delivered and follow-confirm rate, each with a sparkline and change against the previous week, plus a 24-hour activity chart, the top rules and a live log of every event. Follower handles are blurred.", image: "/projectsPhoto/ig-automation/01-overview.webp" },
      { seed: 1102, device: "browser", chapter: "Automation", title: "Auto DM: pick a post", body: "The account reels and posts pulled from the Graph API with likes and comments. Hover any of them to set up an Auto DM flow.", image: "/projectsPhoto/ig-automation/02-auto-dm.webp" },
      { seed: 1103, device: "browser", title: "Posts & Reels", body: "All 25 posts and reels synced from Instagram. A lime badge marks the ones that already have an automation attached, with a separate tab for trial reels.", image: "/projectsPhoto/ig-automation/03-posts.webp" },
      { seed: 1104, device: "browser", title: "Post detail & comments", body: "The reel with its caption next to its live comment thread. Reply, hide or delete any comment, or post a new one as the owner, without opening Instagram. Commenter handles are blurred.", image: "/projectsPhoto/ig-automation/04-post-comments.webp" },
      { seed: 1105, device: "browser", title: "Rules", body: "All comment triggers in one table: an on/off toggle, the trigger type (any comment or a keyword), the post it applies to, the follow gate, and 7-day matches and payloads.", image: "/projectsPhoto/ig-automation/05-rules.webp" },
      { seed: 1106, device: "browser", title: "Conversations", body: "Every follow-gate thread grouped by state. Here, 130 people are waiting to confirm the follow before they receive their resource. Handles are blurred.", image: "/projectsPhoto/ig-automation/06-conversations.webp" },
      { seed: 1107, device: "browser", chapter: "AI Video Editor", title: "Edit jobs", body: "Paste a video and a script, then review and publish. Every edit job sent to the runner on my PC is listed with its status.", image: "/projectsPhoto/ig-automation/07-video-editor.webp" },
      { seed: 1108, device: "browser", title: "Style Skill", body: "The CLAUDE.md brand and motion rules plus style memory the editor reads before every job. Saving creates a new version and never overwrites history.", image: "/projectsPhoto/ig-automation/08-style-skill.webp" },
      { seed: 1109, device: "browser", chapter: "Settings", title: "Settings", body: "The connected Instagram account, the Gemini model config (the key lives in an environment variable and is never stored in the database), and the default follow-gate message and confirm keywords.", image: "/projectsPhoto/ig-automation/09-settings.webp" },
    ],
  },
{
    id: "paintiro",
    n: "07",
    title: "PAINTIRO: Paint Brand Website",
    category: "Web Application",
    problem:
      "An Algerian paint manufacturer with 25 years of experience needed a digital presence that matched the quality of their product: editorial, immersive, and distinctly local.",
    solution:
      "Designed and built a scroll-driven brand experience: real-time 3D paint buckets that turn as you scroll, a paint-the-wall reveal, an animated factory with a live liter counter, a colour fan deck, a room visualizer, a ten-year weather test, a distributor map of Algeria, and six dedicated solution pages. Fully bilingual EN/FR and responsive down to mobile.",
    stack: ["Next.js", "TypeScript", "Framer Motion", "Three.js", "GSAP", "Tailwind CSS"],
    highlights: ["In development", "Real-time 3D", "Scroll storytelling", "EN · FR"],
    impact:
      "A flagship digital storefront for PAINTIRO, serving painters and distributors across Algeria with product discovery, color palettes and a direct order flow.",
    live: "https://paintiro-xi.vercel.app/en",
    gradient: "linear-gradient(135deg,#c0392b 0%,#e74c3c 40%,#f5f0eb 100%)",
    cover: { device: "browser", seed: 17 },
    coverImage: "/projectsPhoto/paintiro/Screenshot 2026-10-31 201703.webp",
    meta: {
      role: "Frontend Developer & Designer",
      year: "2025",
      client: "Paint Manufacturer",
      platform: "Web",
    },
    stats: [
      { value: "25+", label: "Years of experience" },
      { value: "500+", label: "Quality products" },
      { value: "1 000+", label: "Trusted distributors" },
      { value: "15", label: "Wilayas covered" },
    ],
    features: [
      {
        icon: "package",
        title: "3D product showcase",
        description:
          "Six GLB paint-bucket models rendered live with Three.js. They tilt, turn and swap as the visitor scrolls through IROVELLA, PLAFONYA, FIX-ONE, IROCRYL and IROFAÇADE.",
        tags: ["Three.js", "GLB models", "Scroll-scrubbed"],
      },
      {
        icon: "building",
        title: "Animated factory",
        description:
          "Raw minerals flow through silos, mixing, tinting and the quality lab while a liter counter climbs with the scroll.",
        tags: ["GSAP", "SVG pipeline", "Live counter"],
      },
      {
        icon: "stamp",
        title: "Colour fan deck",
        description:
          "1,000+ shades grouped by family, each with its code, hex value and a copy button, fanned out like a real swatch deck.",
        tags: ["1,000+ shades", "Copy code", "Families"],
      },
      {
        icon: "smartphone",
        title: "Room visualizer",
        description:
          "Choose a shade and a finish (matte, satin or gloss), then drag a before/after slider across a living room, dining room or bedroom.",
        tags: ["Before / after", "3 finishes", "3 rooms"],
      },
      {
        icon: "film",
        title: "Ten-year weather test",
        description:
          "Scroll a façade through a decade of sun, rain, sand and heat. Ordinary paint cracks while IROFAÇADE stays new.",
        tags: ["Scroll timeline", "Year counter", "Comparison"],
      },
      {
        icon: "car",
        title: "Distributor map",
        description:
          "An interactive map of Algeria with 19 points of sale across 15 wilayas, plus search by wilaya or city.",
        tags: ["Map", "19 stores", "Search"],
      },
    ],
    architecture: [
      {
        label: "Next.js + Three.js",
        detail:
          "Next.js pages with live Three.js scenes. The 3D models preload behind a branded \"Color is loading\" screen so the scroll story never stutters.",
      },
      {
        label: "Scroll choreography",
        detail:
          "GSAP ScrollTrigger and Lenis smooth scrolling drive pinned sections, horizontal tracks and scrubbed animations across a 50,000px homepage.",
      },
      {
        label: "Bilingual routing",
        detail:
          "Localised /en and /fr routes with translated content, product names and solution pages.",
      },
      {
        label: "Responsive by design",
        detail:
          "Every section is recomposed for phones rather than shrunk: stacked layouts, touch-friendly visualizer controls and a mobile menu.",
      },
    ],
    capabilities: [
      "Real-time 3D product renders with scroll-driven motion",
      "Paint-the-wall reveal and animated production line",
      "Colour fan deck with 1,000+ copyable shade codes",
      "Room visualizer with finishes and a before/after slider",
      "Ten-year durability test on a scroll timeline",
      "Distributor map with search across 15 wilayas",
      "Six solution pages with product filters by finish",
      "English and French, fully responsive",
    ],
    showcase: [
      {
        seed: 901,
        device: "browser",
        chapter: "The Homepage",
        title: "Color, crafted to last",
        body: "The hero opens with a floating 3D paint bucket and a single promise: professional paints, primers and fixers made for walls that matter. A loading screen counts in with \"Color is loading...\" before the canvas appears.",
        image: "/projectsPhoto/paintiro/Screenshot 2026-10-31 201703.webp",
      },
      {
        seed: 902,
        device: "browser",
        title: "The product line",
        body: "Five products scroll one by one in a sticky viewport: IROVELLA (satin acrylic, 18 kg), PLAFONYA (ceiling paint, seamless film), FIX-ONE (extreme coverage fixer), IROCRYL (acrylic interior), IROFAÇADE (exterior facade, 20 kg). Each bucket is a 3D render that rotates as the user switches variant from a dropdown.",
        image: "/projectsPhoto/paintiro/Screenshot 2026-10-31 202838.webp",
      },
      {
        seed: 903,
        device: "browser",
        title: "Give your walls back their life",
        body: "A bold red section with paint dripping down into the dark transitions the page from product to story. Subtext: \"Cracks, stains, tired plaster: one PAINTIRO system and the wall is new again.\"",
        image: "/projectsPhoto/paintiro/Screenshot 2026-10-31 202916.webp",
      },
      {
        seed: 904,
        device: "browser",
        title: "From raw mineral to your wall",
        body: "A dark factory section animates five production steps live: raw materials (TiO2, CaCO3, resin) mix, tint, pass quality lab and fill. A real-time liter counter climbs as the user scrolls. \"1 000+ SHADES ON DEMAND.\"",
        image: "/projectsPhoto/paintiro/Screenshot 2026-10-31 201742.png",
      },
      {
        seed: 905,
        device: "browser",
        title: "Solutions for every project",
        body: "Six use-case cards scroll horizontally: Interior (smooth washable finishes), Exterior (façade durability), Ceilings (no-drip application), Preparation (fixers and primers), Professional and more. Each card pairs a room photo with a recommended product.",
        image: "/projectsPhoto/paintiro/Screenshot 2026-10-31 201833.webp",
      },
      {
        seed: 906,
        device: "browser",
        title: "Colors that inspire",
        body: "An interactive fan deck with 1 000+ shades organized by family: Whites, Beiges, Greys, Blues, Greens, Reds. Each swatch shows its code (PT-304 Pebble, #D6D5D1) and a \"Copy Code\" button. Open the fan, pick a shade, the whole room takes its color.",
        image: "/projectsPhoto/paintiro/Screenshot 2026-10-31 201846.webp",
      },
      {
        seed: 907,
        device: "browser",
        title: "See the color in your room",
        body: "A live room visualizer: pick a shade (Harbor PT-404), choose a finish (Matte, Satin, Gloss), drag the before/after slider and see the Living Room, Dining Room or Bedroom transform in real time. Then hit \"Find this color\" to locate it in a store.",
        image: "/projectsPhoto/paintiro/Screenshot 2026-10-31 201927.webp",
      },
      {
        seed: 908,
        device: "browser",
        title: "Scroll ten years of sun, rain and sand",
        body: "An interactive comparison scrolls a house façade through a decade of weather: UV SUN, RAIN, SAND WIND, HEAT. A year counter climbs to 2035. The left side shows cracked ordinary paint; the right shows PAINTIRO IROFAÇADE still pristine.",
        image: "/projectsPhoto/paintiro/Screenshot 2026-10-31 202950.webp",
      },
      {
        seed: 910,
        device: "browser",
        title: "The journal",
        body: "A horizontal rail of articles (tips and guides, inspiration, projects, products), each fronted by a product shot, to keep painters coming back after their first visit.",
        image: "/projectsPhoto/paintiro/home-articles.jpg",
      },
      {
        seed: 911,
        device: "browser",
        title: "Passion. Quality. Trust.",
        body: "The brand story told in three words. Each word takes the whole screen, with oversized outlined type in the background and a product photo that changes with every chapter.",
        image: "/projectsPhoto/paintiro/home-brand.jpg",
      },
      {
        seed: 909,
        device: "browser",
        title: "Find PAINTIRO near you",
        body: "An interactive SVG map of Algeria lets users tap any wilaya to reveal local distributors, stores and showrooms. 19 points of sale across 15 wilayas: Chlef, Batna, Béjaïa, Biskra, Blida, Tlemcen, Tizi Ouzou, Alger and more.",
        image: "/projectsPhoto/paintiro/Screenshot 2026-10-31 202006.png",
      },
      {
        seed: 920,
        device: "browser",
        chapter: "Solution Pages",
        title: "Interior",
        body: "Each solution gets its own page. It opens on a full-bleed photo washed in PAINTIRO red, a giant serif title and the number of matching products, with tabs to jump between all six solutions.",
        image: "/projectsPhoto/paintiro/solution-interior.jpg",
      },
      {
        seed: 921,
        device: "browser",
        title: "Products, filtered by finish",
        body: "Below the hero, products scroll one at a time in front of their name set in huge outlined type. Finish filters (satin, matt, velvet) and a list or grid toggle narrow the range.",
        image: "/projectsPhoto/paintiro/solution-interior-products.jpg",
      },
      {
        seed: 922,
        device: "browser",
        title: "Exterior",
        body: "Façade protection against sun, rain and wind, with three products built for Algerian weather.",
        image: "/projectsPhoto/paintiro/solution-exterior.jpg",
      },
      {
        seed: 923,
        device: "browser",
        title: "IROFAÇADE up close",
        body: "The exterior range in the same product stage: weather-resistant, long-lasting colour, quick drying.",
        image: "/projectsPhoto/paintiro/solution-exterior-products.jpg",
      },
      {
        seed: 924,
        device: "browser",
        title: "Ceilings",
        body: "A deep matt white that goes on easily, never drips and dries into one seamless film.",
        image: "/projectsPhoto/paintiro/solution-ceilings.jpg",
      },
      {
        seed: 925,
        device: "browser",
        title: "Renovation",
        body: "Bare brick and tired plaster: the system that gives old walls a second life.",
        image: "/projectsPhoto/paintiro/solution-renovation.jpg",
      },
      {
        seed: 926,
        device: "browser",
        title: "Preparation",
        body: "Fixers and primers, the step most people skip, presented with the same care as the finishes.",
        image: "/projectsPhoto/paintiro/solution-preparation.jpg",
      },
      {
        seed: 927,
        device: "browser",
        title: "FIX-ONE",
        body: "The water-based fixer gets the full stage too, with a pink-tinted background and filters for matt and transparent finishes.",
        image: "/projectsPhoto/paintiro/solution-preparation-products.jpg",
      },
      {
        seed: 928,
        device: "browser",
        title: "Professionals",
        body: "Six products for painters and contractors working at scale, with a direct route to a distributor.",
        image: "/projectsPhoto/paintiro/solution-professionals.jpg",
      },
      {
        seed: 930,
        device: "mobile",
        chapter: "On Mobile",
        title: "The hero, recomposed",
        body: "On a phone, the 3D bucket moves under the headline and keeps turning as you scroll.",
        image: "/projectsPhoto/paintiro/mobile-hero.jpg",
      },
      {
        seed: 931,
        device: "mobile",
        title: "One product per screen",
        body: "The product sequence becomes a full-screen stage: name, type, a short pitch and a variant picker within thumb reach.",
        image: "/projectsPhoto/paintiro/mobile-product.jpg",
      },
      {
        seed: 932,
        device: "mobile",
        title: "The factory, vertical",
        body: "Silos, pipes and the liter counter are redrawn for a narrow screen, with each production step as its own card.",
        image: "/projectsPhoto/paintiro/mobile-factory.jpg",
      },
      {
        seed: 933,
        device: "mobile",
        title: "Solutions as cards",
        body: "The horizontal solutions track becomes swipeable cards, each with its recommended product and a clear call to action.",
        image: "/projectsPhoto/paintiro/mobile-solutions.jpg",
      },
      {
        seed: 934,
        device: "mobile",
        title: "The fan deck in your hand",
        body: "Shade families scroll as chips, and the swatch fan opens right under your thumb.",
        image: "/projectsPhoto/paintiro/mobile-colors.jpg",
      },
      {
        seed: 935,
        device: "mobile",
        title: "Visualizer, touch-first",
        body: "Drag the before/after slider with a finger, then pick a colour and finish from a compact dark panel.",
        image: "/projectsPhoto/paintiro/mobile-visualizer.jpg",
      },
      {
        seed: 936,
        device: "mobile",
        title: "Ten years on a phone",
        body: "The weather test stacks the controls above the façade, so the year counter and the comparison fit on one screen.",
        image: "/projectsPhoto/paintiro/mobile-ten-year-test.jpg",
      },
      {
        seed: 937,
        device: "mobile",
        title: "Find a store",
        body: "On mobile the map becomes a searchable list of wilayas with a store count for each.",
        image: "/projectsPhoto/paintiro/mobile-contact.jpg",
      },
      {
        seed: 938,
        device: "mobile",
        title: "Solution pages on mobile",
        body: "The red hero, the giant title and the product count all survive the move to a phone screen.",
        image: "/projectsPhoto/paintiro/mobile-solution-interior.jpg",
      },
    ],
  },
{
    id: "driver-app",
    n: "08",
    title: "Driver App: Road Companion",
    category: "Mobile Application",
    problem:
      "Drivers lacked a single platform to access essential roadside services like parking, repairs, hotels, and mechanical assistance.",
    solution:
      "Developed a cross-platform React Native app with Expo, featuring service categories, a built-in navigation map, real-time listings, and user authentication via Node.js and MongoDB backend.",
    stack: ["React Native", "Expo", "Node.js", "MongoDB", "Google Maps API"],
    impact: "A comprehensive mobile solution simplifying daily challenges for drivers on the road.",
    github: "https://github.com/saidseghirakram/DRIVER-apk",
    gradient: "linear-gradient(135deg,#5b21b6 0%,#a855f7 50%,#f6f1e9 100%)",
    cover: { device: "mobile", seed: 12 },
    coverImage: "/projectsPhoto/driver/SCREENSHOT/Main%20Screen/Home.png",
    meta: {
      role: "Full-Stack Developer",
      year: "2023",
      client: "Startup MVP",
      platform: "iOS & Android",
      degree: "Final Year Project, Licence (Information Systems)",
    },
    showcase: [
      {
        seed: 301,
        device: "mobile",
        chapter: "Onboarding",
        title: "The welcome screen",
        body: "A short sign-in keeps friction low: phone, verification code, done. The welcome screen promises essentials, not a marketing essay.",
        image: "/projectsPhoto/driver/SCREENSHOT/Oboarding%20Screens/Start.png",
      },
      {
        seed: 302,
        device: "mobile",
        title: "Parking, first pick",
        body: "Finding a safe spot on the road is the first need the onboarding sells. One idea, one action, one big visual.",
        image: "/projectsPhoto/driver/SCREENSHOT/Oboarding%20Screens/Parking.png",
      },
      {
        seed: 303,
        device: "mobile",
        title: "Hotels on the road",
        body: "Long-haul drivers rest deliberately. The hotel frame sets the promise: a clean room, one tap away from the highway.",
        image: "/projectsPhoto/driver/SCREENSHOT/Oboarding%20Screens/Hotel.png",
      },
      {
        seed: 304,
        device: "mobile",
        title: "Restaurants nearby",
        body: "Meal breaks matter. The restaurant frame introduces hungry-driver convenience before the engine even warms up.",
        image: "/projectsPhoto/driver/SCREENSHOT/Oboarding%20Screens/Restaurant.png",
      },
      {
        seed: 305,
        device: "mobile",
        title: "Mechanical assistance",
        body: "Breakdowns are the worst part of the job. This frame promises help on the hardest days: a mechanic, dispatched in seconds.",
        image: "/projectsPhoto/driver/SCREENSHOT/Oboarding%20Screens/Mechanical.png",
      },
      {
        seed: 306,
        device: "mobile",
        title: "Truck recovery",
        body: "The heaviest problems deserve a dedicated answer. Truck recovery closes the onboarding loop so every driver feels covered.",
        image: "/projectsPhoto/driver/SCREENSHOT/Oboarding%20Screens/Truck%20Recovery.png",
      },
      {
        seed: 307,
        device: "mobile",
        chapter: "Main App",
        title: "The driver's home",
        body: "Home groups every service into one glanceable dashboard: parking, fuel, repair, hotels and breakdown assistance. Each need is one tap away.",
        image: "/projectsPhoto/driver/SCREENSHOT/Main%20Screen/Home.png",
      },
      {
        seed: 308,
        device: "mobile",
        title: "Find help on the map",
        body: "The built-in map shows nearby listings as the road moves. Pinch, tap, and the nearest mechanic or hotel answers back instantly.",
        image: "/projectsPhoto/driver/SCREENSHOT/Main%20Screen/Map.jpeg",
      },
      {
        seed: 309,
        device: "mobile",
        title: "The account tab",
        body: "A clean profile surface with your trips, saved places and preferences, always a thumb away from the driving screen.",
        image: "/projectsPhoto/driver/SCREENSHOT/Main%20Screen/Account.png",
      },
      {
        seed: 310,
        device: "mobile",
        chapter: "Admin Space",
        title: "The admin overview",
        body: "Operators land on a single control room: active users, service health and the day's stats read left to right in one glance.",
        image: "/projectsPhoto/driver/SCREENSHOT/Admin%20Space/ALL.png",
      },
      {
        seed: 311,
        device: "mobile",
        title: "Map with styled layers",
        body: "The admin map is fully stylable with custom layers, pins and zones to keep listings accurate as the city changes.",
        image: "/projectsPhoto/driver/SCREENSHOT/Admin%20Space/Map/Add_Style_Map.png",
      },
      {
        seed: 312,
        device: "mobile",
        title: "Service manager I",
        body: "Parking lots, hotels and mechanical workshops are approved and edited from one management screen. New listings go live immediately.",
        image:
          "/projectsPhoto/driver/SCREENSHOT/Admin%20Space/Services/Parking_Hotel_Mechanical.png",
      },
      {
        seed: 313,
        device: "mobile",
        title: "Service manager II",
        body: "Spare-parts shops, restaurants and truck-recovery providers get the same treatment. Every category supervised in the same flow.",
        image:
          "/projectsPhoto/driver/SCREENSHOT/Admin%20Space/Services/Pieces_Restaurant_Recovery-turck.png",
      },
      {
        seed: 314,
        device: "mobile",
        chapter: "Account & Settings",
        title: "Admin settings",
        body: "The admin role unlocks moderation controls: approvals, permissions and the tools the crew needs to keep the platform accurate.",
        image: "/projectsPhoto/driver/SCREENSHOT/Account%20and%20setting/Admin.png",
      },
      {
        seed: 315,
        device: "mobile",
        title: "User settings",
        body: "Driver preferences live here: language, vehicle profile and saved searches, tuned once and applied everywhere.",
        image: "/projectsPhoto/driver/SCREENSHOT/Account%20and%20setting/User.png",
      },
      {
        seed: 316,
        device: "mobile",
        title: "Guest settings",
        body: "Guests still get a useful experience. Browse listings and get help without an account, with a gentle nudge to sign in.",
        image: "/projectsPhoto/driver/SCREENSHOT/Account%20and%20setting/Guest.png",
      },
    ],
  },
{
    id: "devfest",
    n: "09",
    title: "DevFest Medea 23: Event Website",
    category: "Web Application",
    problem:
      "GDG Medea needed a modern, engaging website for their largest annual tech event with countdown, speakers, and schedule.",
    solution:
      "Built a sleek, dynamic website with a countdown, highlights from past events, speaker profiles, a clear time map of all sessions, and strong visual storytelling for the three-day festival.",
    stack: ["React", "Tailwind CSS", "Framer Motion"],
    impact:
      "Served as the ultimate hub for developers, students, and professionals excited about technology and community growth.",
    live: "https://devfest23medea.vercel.app/",
    github: "https://github.com/saidseghirakram/finale_devfest_website",
    gradient: "linear-gradient(135deg,#2563eb 0%,#7c3aed 50%,#e9d8fd 100%)",
    cover: { device: "browser", seed: 15 },
    coverImage: "/projectsPhoto/devfest/1.webp",
    meta: {
      role: "Lead Web Developer",
      year: "2023",
      client: "GDG Medea",
      platform: "Web",
    },
    showcase: [
      {
        seed: 601,
        device: "browser",
        title: "Countdown to kickoff",
        body: "A festival-scale hero tracks the days, hours and minutes until the event, building energy before the doors even open.",
        image: "/projectsPhoto/devfest/1.webp",
      },
      {
        seed: 602,
        device: "browser",
        title: "Sessions that map the day",
        body: "The full schedule is a clear time-map: stage, speaker, topic and track are all legible at a single glance.",
        image: "/projectsPhoto/devfest/2.webp",
      },
      {
        seed: 603,
        device: "browser",
        title: "Meet the speakers",
        body: "Speaker cards bring the community forward. Photo, session and socials in a card that begs for a tap.",
        image: "/projectsPhoto/devfest/3.png",
      },
      {
        seed: 604,
        device: "browser",
        title: "Highlights & the hub",
        body: "Past editions, clear CTAs and a sponsor rail close the loop. Register, follow, share. The festival keeps moving.",
        image: "/projectsPhoto/devfest/4.webp",
      },
    ],
  },
{
    id: "trips",
    n: "10",
    title: "TRIPS FI BLADI: Travel Platform",
    category: "Web Application",
    problem:
      "Algeria lacked a dedicated platform promoting sustainable, responsible, and immersive tourism experiences across the country.",
    solution:
      "Created a full-featured travel agency platform with custom-made trips emphasizing eco-responsibility, cultural preservation, community support, a marketplace, library, and user-friendly contact system.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Figma"],
    impact:
      "Connects travelers with authentic local experiences while supporting artisans and preserving Algerian heritage.",
    live: "https://trips-fi-bladi.vercel.app/",
    gradient: "linear-gradient(135deg,#059669 0%,#7c3aed 100%)",
    cover: { device: "browser", seed: 14 },
    coverImage: "/projectsPhoto/tripsFiBladi/home%20page1.webp",
    meta: {
      role: "Frontend Developer & Designer",
      year: "2024",
      client: "Tourism Agency",
      platform: "Web",
    },
    showcase: [
      {
        seed: 501,
        device: "browser",
        title: "The journey begins",
        body: "A full-bleed hero pairs bold Algerian landscape imagery with a trip search that feels more like an invitation than a form.",
        image: "/projectsPhoto/tripsFiBladi/Landing%20page.webp",
      },
      {
        seed: 502,
        device: "browser",
        title: "Trips, built by hand",
        body: "Each custom trip is a story: itinerary, pace, host and impact are visible before you commit. Transparency is the design principle.",
        image: "/projectsPhoto/tripsFiBladi/sur%20mesure%20(1).webp",
      },
      {
        seed: 503,
        device: "browser",
        title: "A marketplace for artisans",
        body: "Local makers sell directly on the platform with verified origins and the story behind every piece. Tourism income that stays in the community.",
        image: "/projectsPhoto/tripsFiBladi/home%20page2.webp",
      },
      {
        seed: 504,
        device: "browser",
        title: "A library of the country",
        animated: true,
        body: "Guides, essays and maps about Algeria's regions live in a library that both informs and quietly sells the next trip.",
        image: "/projectsPhoto/tripsFiBladi/Historique%20&%20Culturel.webp",
      },
      {
        seed: 505,
        device: "browser",
        title: "Book with a human touch",
        body: "A contact-first booking system keeps the agency close: ask a question, receive a real answer, then confirm with confidence.",
        image: "/projectsPhoto/tripsFiBladi/Desktop%20(Who%20are%20we).webp",
      },
      {
        seed: 506,
        device: "browser",
        title: "Beautiful on the road",
        body: "The responsive layout keeps the storytelling intact from desktop to phone. Same trips, re-flowed for any screen.",
        image: "/projectsPhoto/tripsFiBladi/sur%20mesure.png",
      },
    ],
  },
{
    id: "athar",
    n: "11",
    title: "ATHAR: Tourism & Volunteering Platform",
    category: "Web Application",
    problem:
      "Traveling through Algeria is often reduced to sightseeing alone, missing the chance to connect with local communities and give something back while discovering the country.",
    solution:
      "Built a tourism and volunteering platform that pairs discovery of Algeria with meaningful volunteer opportunities: environmental initiatives, community projects, and cultural experiences, plus a touristic assistant and a full booking journey.",
    stack: ["React", "TypeScript", "Tailwind CSS", "Figma"],
    impact:
      "2nd place at the OXYjeunes National Hackathon 2025 (SafarTech track). Makes travel in Algeria more accessible, social, affordable, and impactful, one volunteering experience at a time.",
    live: "https://athar-jade.vercel.app/",
    github: "https://github.com/saidseghirakram/athar",
    gradient: "linear-gradient(135deg,#0f766e 0%,#7c3aed 100%)",
    cover: { device: "mobile", seed: 15 },
    coverImage: "/projectsPhoto/athar/home-page.webp",
    meta: {
      role: "Product · UX & UI · Frontend Development",
      year: "2025",
      client: "OXYjeunes National Hackathon 2025",
      platform: "Web",
      award: "2nd Place, OXYjeunes National Hackathon 2025",
    },
    capabilities: [
      "Discover volunteer opportunities",
      "Environmental initiatives",
      "Community engagement",
      "Explore Algerian destinations",
      "Touristic assistance",
      "Location-based experiences",
    ],
    showcase: [
      {
        seed: 601,
        device: "mobile",
        title: "Make a Difference While Exploring Algeria",
        body: "The landing page opens with a bold invitation: join meaningful volunteer programs in Algeria, help communities, protect nature, and discover a country full of beauty and heritage.",
        image: "/projectsPhoto/athar/home-page.webp",
      },
      {
        seed: 603,
        device: "browser",
        title: "Impactful Plans: Volunteer Opportunities",
        body: "Each program is presented with its activity, location, dates, volunteer count, capacity, objective, and rating. From planting trees in the Aurès Mountains (4.8 stars, 14 of 20 volunteers) to coastal cleanups in Bejaïa and teaching English in the Sahara.",
        image: "/projectsPhoto/athar/plans&voulenterring.webp",
      },
      {
        seed: 604,
        device: "browser",
        title: "Opportunity Details",
        body: "Diving into a single plan lays out everything a traveler needs to commit with confidence. The schedule, the team they'll work with, and the impact left behind.",
        image: "/projectsPhoto/athar/planDetails.webp",
      },
      {
        seed: 605,
        device: "browser",
        title: "Volunteer Memories: Discover Algeria",
        body: "A map-led gallery of destinations from past experiences. Yemma Gouraya, Plage Aftis, Skikda, Médéa, Taghit, connecting the volunteering work with real places worth discovering.",
        image: "/projectsPhoto/athar/Map-page.webp",
      },
      {
        seed: 606,
        device: "browser",
        title: "Get Your Touristic Assistant",
        body: "An AI-powered travel companion that guides users through their journey. Destinations, logistics, and local tips, ready whenever a volunteer or traveler needs help in real time.",
        image: "/projectsPhoto/athar/ai-services.webp",
      },
    ],
  }

];

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((p) => p.id === id);
}
