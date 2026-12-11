/// <reference types="@workadventure/iframe-api-typings" />

// Every night at 04:00, in each player's own time zone, reload the office map and put the
// player at the "home" entry of office.tmj (next to the "At Home" sign). People who leave
// their tab open overnight pick up the latest map, and start the day at home.

const REFRESH_HOUR = 4;
// Relative to the current map, so it works from any map of the world, locally and on the SaaS.
const HOME_URL = 'office.tmj#home';
// A timer for several hours is unreliable (sleeping laptops, throttled background tabs),
// so check the clock every minute instead.
const CHECK_EVERY_MS = 60_000;

function nextRefreshTime(from: Date): number {
    const next = new Date(from);
    next.setHours(REFRESH_HOUR, 0, 0, 0);
    if (next.getTime() <= from.getTime()) {
        next.setDate(next.getDate() + 1);
    }
    return next.getTime();
}

export function goHome(): void {
    WA.nav.goToRoom(HOME_URL);
}

export function scheduleNightlyRefresh(): void {
    const due = nextRefreshTime(new Date());
    const timer = setInterval(() => {
        if (Date.now() >= due) {
            clearInterval(timer);
            goHome();
        }
    }, CHECK_EVERY_MS);
}
