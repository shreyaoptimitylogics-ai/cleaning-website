export type Package = { name: string; price: number; note: string; includes: string[] };
export type Extra = { name: string; price: number; covers?: string };
export type Frequency = { label: string; off: number };
export type Service = {
    title: string;
    text: string;
    imageAlt: string;       // service photo ka alt text
    includes: string[];
    roomLabel: string;      // slider label: "Rooms" / "Offices" etc.
    roomUnit: string;       // singular, used in "1 extra room(s)"
    perRoom: number;        // price per extra room/unit (first one included)
    maxRooms: number;
    tasks: string[];
    packages: Package[];
    extras: Extra[];
    frequencies: Frequency[];
    estimateNote: string;
};

const ONE_TIME: Frequency = { label: "One-time", off: 0 };
const MONTHLY: Frequency = { label: "Monthly", off: 10 };
const WEEKLY: Frequency = { label: "Weekly", off: 20 };

export const site = {
    name: "SparkleNest",
    headline: "A cleaner space, without the stress",
    subline: "Home and office cleaning, booked in minutes.",
    phone: "(512) 555-0134",
    email: "hellosparklenest@gmail.com",
    hours: "Mon–Sat, 8am–7pm",
    address: "123 Sample Street, Austin, TX 78701",
    about: "A small local team focused on careful, reliable cleaning.",
    currency: "USD",
    locale: "en-US",
    cancellation: "Free rescheduling or cancellation up to 24 hours before your visit.",

    services: [
        {
            title: "Home Cleaning",
            text: "Kitchen, bathrooms and living areas.",
            imageAlt: "Cleaner in a beige uniform cleaning a home kitchen",
            includes: ["Kitchen and bathrooms", "Living areas and bedrooms", "Floors and surfaces"],
            roomLabel: "Rooms",
            roomUnit: "room",
            perRoom: 10,
            maxRooms: 10,
            tasks: ["Dusting", "Floors", "Kitchen", "Bathroom", "Windows", "Appliances"],
            packages: [
                { name: "Basic", price: 49, note: "For a quick refresh", includes: ["Dusting", "Floors"] },
                { name: "Standard", price: 89, note: "For regular family homes", includes: ["Dusting", "Floors", "Kitchen", "Bathroom"] },
                { name: "Premium", price: 149, note: "For a complete deep shine", includes: ["Dusting", "Floors", "Kitchen", "Bathroom", "Windows", "Appliances"] },
            ],
            extras: [
                { name: "Inside fridge", price: 15, covers: "Appliances" },
                { name: "Inside oven", price: 20, covers: "Appliances" },
                { name: "Windows", price: 25, covers: "Windows" },
                { name: "Carpet", price: 30 },
            ],
            frequencies: [ONE_TIME, MONTHLY, WEEKLY],
            estimateNote: "Prices for Home Cleaning. A real quote depends on size, condition and access.",
        },
        {
            title: "Office Cleaning",
            text: "Desks, floors and shared spaces.",
            imageAlt: "Cleaning team in matching uniforms working in an office",
            includes: ["Desks and workstations", "Floors and entrances", "Kitchenette and restrooms"],
            roomLabel: "Offices / rooms",
            roomUnit: "office",
            perRoom: 15,
            maxRooms: 20,
            tasks: ["Desks", "Floors", "Trash", "Restrooms", "Pantry", "Sanitizing", "Glass"],
            packages: [
                { name: "Essential", price: 79, note: "Daily upkeep for small teams", includes: ["Desks", "Floors", "Trash"] },
                { name: "Professional", price: 129, note: "For busy shared offices", includes: ["Desks", "Floors", "Trash", "Restrooms", "Pantry"] },
                { name: "Complete", price: 199, note: "Hygiene-first full service", includes: ["Desks", "Floors", "Trash", "Restrooms", "Pantry", "Sanitizing", "Glass"] },
            ],
            extras: [
                { name: "High-touch sanitizing", price: 35, covers: "Sanitizing" },
                { name: "Glass partitions", price: 30, covers: "Glass" },
                { name: "Pantry deep clean", price: 25, covers: "Pantry" },
                { name: "Carpet shampoo", price: 40 },
            ],
            frequencies: [ONE_TIME, { label: "Monthly", off: 10 }, { label: "Weekly", off: 20 }, { label: "Daily", off: 25 }],
            estimateNote: "Prices for Office Cleaning. A real quote depends on floor area, number of staff and visit hours.",
        },
        {
            title: "Deep Cleaning",
            text: "Detailed work for hidden dirt.",
            imageAlt: "Cleaner sweeping fallen leaves in a garden next to a trash bin",
            includes: ["Baseboards, vents and corners", "Grout and built-up grime", "Detailed bathroom scrub"],
            roomLabel: "Rooms",
            roomUnit: "room",
            perRoom: 20,
            maxRooms: 10,
            tasks: ["Kitchen scrub", "Bathroom scrub", "Baseboards", "Vents", "Grout", "Cabinets", "Appliances"],
            packages: [
                { name: "Focused", price: 119, note: "Kitchen and bathroom only", includes: ["Kitchen scrub", "Bathroom scrub"] },
                { name: "Full Home", price: 189, note: "Top-to-bottom scrub", includes: ["Kitchen scrub", "Bathroom scrub", "Baseboards", "Vents"] },
                { name: "Intensive", price: 269, note: "For heavy build-up", includes: ["Kitchen scrub", "Bathroom scrub", "Baseboards", "Vents", "Grout", "Cabinets", "Appliances"] },
            ],
            extras: [
                { name: "Grout restoration", price: 35, covers: "Grout" },
                { name: "Inside cabinets", price: 30, covers: "Cabinets" },
                { name: "Appliance detailing", price: 40, covers: "Appliances" },
                { name: "Balcony / patio", price: 25 },
            ],
            // deep cleaning usually one-time or occasional
            frequencies: [ONE_TIME, { label: "Quarterly", off: 10 }],
            estimateNote: "Prices for Deep Cleaning. Heavily soiled spaces may need extra time and are quoted after a quick photo review.",
        },
        {
            title: "Move-out Cleaning",
            text: "Leave the place ready for handover.",
            imageAlt: "Cleaner wearing a mask and yellow gloves wiping a bright window",
            includes: ["Empty rooms, top to bottom", "Inside cabinets and drawers", "Floors, sinks and fixtures"],
            roomLabel: "Rooms",
            roomUnit: "room",
            perRoom: 15,
            maxRooms: 10,
            tasks: ["Floors", "Cabinets", "Bathrooms", "Wall marks", "Fridge and oven", "Windows"],
            packages: [
                { name: "Empty Unit", price: 109, note: "Sweep, wipe and mop", includes: ["Floors", "Bathrooms"] },
                { name: "Handover", price: 169, note: "Standard landlord handover", includes: ["Floors", "Bathrooms", "Cabinets", "Wall marks"] },
                { name: "Deposit-Ready", price: 239, note: "Aim for the full deposit back", includes: ["Floors", "Bathrooms", "Cabinets", "Wall marks", "Fridge and oven", "Windows"] },
            ],
            extras: [
                { name: "Wall washing", price: 40, covers: "Wall marks" },
                { name: "Blinds", price: 20 },
                { name: "Garage / storage", price: 45 },
                { name: "Carpet", price: 30 },
            ],
            // move-out is a one-time job, no recurring discount
            frequencies: [ONE_TIME],
            estimateNote: "Prices for Move-out Cleaning. A real quote depends on unit size and condition.",
        },
    ] as Service[],

    packageNotes: [
        ["Supplies", "We bring basic supplies and equipment."],
        ["Extras", "Priced separately. Anything already in your package is shown as included."],
        ["Recurring discounts", "Discounts apply to the cleaning price, not to extras. Move-out is one-time only."],
        ["Estimates", "Prices are estimates. A real quote depends on size, condition and access."],
    ],
    // image: public/images/ mein photo daalo (4:5 portrait, webp). Photo na ho to initials dikhte hain.
    // alt: photo mein jo dikh raha hai uska short description
    team: [
        { name: "Daniel R.", role: "Operations lead", image: "/images/smiling-young-man-in-uniform.webp", alt: "Daniel R., operations lead, smiling in a beige cleaning uniform", focus: "Takes your booking, plans the visit and is your point of contact." },
        { name: "Maya K.", role: "Home cleaning lead", image: "/images/smiling-professional-in-a-beige-uniform.webp", alt: "Maya K., home cleaning lead, smiling in a beige cleaning uniform", focus: "Leads our home cleaning visits: kitchens, bathrooms, bedrooms and living areas." },
        { name: "Ethan S.", role: "Office cleaning lead", image: "/images/smiling-professional-in-beige-uniform.webp", alt: "Ethan S., office cleaning lead, smiling in a beige cleaning uniform", focus: "Handles office cleaning, including after-hours and recurring schedules." },
        { name: "Sophie M.", role: "Deep and move-out lead", image: "/images/friendly-housekeeping-professional-portrait.webp", alt: "Sophie M., deep and move-out cleaning lead, smiling in a beige cleaning uniform", focus: "Takes on deep cleaning and move-out jobs that need extra time and detail." },
    ],
    // image: public/images/ mein daalo (landscape ya square, webp). Photo na ho to gradient dikhta hai.
    // alt: abhi step ke hisaab se hai. Photo ka content alag ho to usse match karke badlo.
    process: [
        { title: "You send a request", image: "/images/enjoy-the-shine.webp", alt: "Step 1: a customer sends a cleaning request", text: "Build a quote or send us a message with your space, service and preferred date." },
        { title: "We review your needs", image: "/images/pick-a-time.webp", alt: "Step 2: the team reviews the customer's cleaning needs", text: "We check the size, condition and any special requests, and confirm the package that fits." },
        { title: "We prepare supplies", image: "/images/request-a-quote.webp", alt: "Step 3: cleaning supplies and equipment being prepared", text: "The team packs the supplies and equipment for your service before the visit." },
        { title: "We clean", image: "/images/we-clean.webp", alt: "Step 4: the cleaning team at work", text: "Your cleaning lead and team work through the agreed checklist for your package." },
        { title: "Final walkthrough", image: "/images/final-walkthrough.webp", alt: "Step 5: a final walkthrough of the cleaned space", text: "We check the finished work against the checklist and fix anything we missed before leaving." },
    ],
    care: [
        { title: "Questions", text: "We reply by phone or email within one business day." },
        { title: "Complaints", text: "Tell us within 48 hours and we will review it and offer to re-clean the affected area." },
        { title: "Rescheduling", text: "Free rescheduling or cancellation up to 24 hours before your visit." },
        { title: "Feedback", text: "We send a short follow-up after each visit and use your answers to improve." },
    ],
    areas: ["Downtown", "South Congress", "Hyde Park", "Mueller"],
};

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;

// hero/room agar kahin use nahi ho rahe, to ye remote Unsplash links hata do
export const images = {
    hero: img("1581578731548-c64695cc6952"),
    heroAlt: "Cleaner at work in a bright, tidy home",
    room: img("1556911220-bff31c812dba"),
    roomAlt: "Clean, bright living room after a cleaning visit",
    // order: Home, Office, Deep, Move-out (alt text: site.services[i].imageAlt)
    services: [
        "/images/home-cleaning.webp",
        "/images/office-cleaning.webp",
        "/images/deep-cleaning.webp",
        "/images/move-out-cleaning.webp",
    ],
};