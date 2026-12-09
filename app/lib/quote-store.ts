import { useSyncExternalStore } from "react";
import { site } from "@/data/site";

export type Quote = { service: number; plan: number; rooms: number; freq: number; added: string[] };

// Packages, Services aur QuoteForm ek hi state share karte hain (provider ki zaroorat nahi)
let state: Quote = { service: 0, plan: 1, rooms: 2, freq: 0, added: [] };
const subs = new Set<() => void>();

const clamp = (n: number, min: number, max: number) => Math.min(Math.max(n, min), max);

export function setQuote(patch: Partial<Quote>) {
    const next: Quote = { ...state, ...patch };

    // service badli to purane extras naye service ke nahi hote, unhe saaf karo
    if (patch.service !== undefined && patch.service !== state.service) {
        next.added = patch.added ?? [];
    }

    // selections ko hamesha naye service ki limits ke andar rakho
    const svc = site.services[next.service] ?? site.services[0];
    next.plan = clamp(next.plan, 0, svc.packages.length - 1);
    next.freq = clamp(next.freq, 0, svc.frequencies.length - 1);
    next.rooms = clamp(next.rooms, 1, svc.maxRooms);

    state = next;
    subs.forEach((f) => f());
}

export function useQuote() {
    return useSyncExternalStore(
        (cb) => { subs.add(cb); return () => { subs.delete(cb); }; },
        () => state,
        () => state,
    );
}