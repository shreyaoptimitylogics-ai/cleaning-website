export const site = {
    name: "SparkleNest Cleaning",
    headline: "A cleaner space, without the stress",
    subline: "Home and office cleaning, booked in minutes.",
    phone: "(512) 555-0134",
    email: "hello@example.com",
    hours: "Mon–Sat, 8am–7pm",
    about: "A small local team focused on careful, reliable cleaning.",
    services: [
        { title: "Home Cleaning", text: "Kitchen, bathrooms and living areas." },
        { title: "Office Cleaning", text: "Desks, floors and shared spaces." },
        { title: "Deep Cleaning", text: "Detailed work for hidden dirt." },
        { title: "Move-out Cleaning", text: "Leave the place ready for handover." },
    ],
    packages: [
        { name: "Basic", price: "$49", items: ["Dusting", "Floors"] },
        { name: "Standard", price: "$89", items: ["Basic", "Kitchen", "Bathroom"] },
        { name: "Premium", price: "$149", items: ["Standard", "Windows", "Appliances"] },
    ],
    areas: ["Downtown", "South Congress", "Hyde Park", "Mueller"],
};

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;

export const images = {
    hero: img("1581578731548-c64695cc6952"),
    room: img("1556911220-bff31c812dba"),
    // order: Home, Office, Deep, Move-out
    services: [
        "/images/beige-uniformed-kitchen-cleaning-scene.webp",
        "/images/cleaning-team-matching-uniform.webp",
        "/images/garden-worker-sweeping-fallen-leaves.webp",
        "/images/woman-cleaning-bright-window-interior.webp",
    ],
};