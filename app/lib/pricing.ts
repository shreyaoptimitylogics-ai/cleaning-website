import { site } from "@/data/site";
import type { Quote } from "./quote-store";

export const money = (n: number) =>
    new Intl.NumberFormat(site.locale, { style: "currency", currency: site.currency, maximumFractionDigits: 0 }).format(n);

export const discounted = (amount: number, off: number) => amount - Math.round((amount * off) / 100);


export const isCovered = (service: number, plan: number, covers?: string) => {
    const svc = site.services[service] ?? site.services[0];
    const pkg = svc.packages[plan] ?? svc.packages[0];
    return !!covers && pkg.includes.includes(covers);
};

export function price(q: Quote) {
    const svc = site.services[q.service] ?? site.services[0];
    const pkg = svc.packages[q.plan] ?? svc.packages[0];
    const freq = svc.frequencies[q.freq] ?? svc.frequencies[0];

    const rooms = Math.min(Math.max(q.rooms, 1), svc.maxRooms);
    const base = pkg.price;
    const roomCost = (rooms - 1) * svc.perRoom;
    const discount = Math.round(((base + roomCost) * freq.off) / 100); // discount sirf cleaning par

    // sirf isi service ke extras, aur jo package mein already included nahi hain
    const extras = svc.extras.filter(
        (e) => q.added.includes(e.name) && !isCovered(q.service, q.plan, e.covers)
    );
    const total = base + roomCost - discount + extras.reduce((s, e) => s + e.price, 0);

    return { pkg, svc, freq, rooms, base, roomCost, discount, extras, total };
}