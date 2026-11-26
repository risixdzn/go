import { Context } from "hono";

export function getMetadata(c: Context) {
    const ip =
        c.req.header("cf-connecting-ip") ??
        c.req.header("x-forwarded-for")?.split(",")[0].trim() ??
        null;
    const country = c.req.header("x-vercel-ip-country") ?? c.req.header("cf-ipcountry") ?? null;
    const region = c.req.header("x-vercel-ip-country-region") ?? c.req.header("cf-region-code") ?? null;
    const city = c.req.header("x-vercel-ip-city") ?? c.req.header("cf-ipcity");

    return { ip, country, region, city: city ? decodeURIComponent(city) : null };
}
