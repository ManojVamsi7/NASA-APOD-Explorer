module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/app/api/apod-gallery/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
const galleryCache = {};
const CACHE_TTL = 60 * 60 * 1000 // 1 hour in milliseconds
;
const MAX_CACHE_SIZE = 50 // Maximum cached gallery requests
;
const NASA_API_KEY = process.env.NASA_API_KEY || "DEMO_KEY";
function getCacheKey(days) {
    return `gallery_${days}`;
}
function setCacheValue(key, data) {
    if (Object.keys(galleryCache).length >= MAX_CACHE_SIZE) {
        // Remove oldest cache entry
        const oldestKey = Object.keys(galleryCache).reduce((oldest, current)=>{
            return galleryCache[current].expiry < galleryCache[oldest].expiry ? current : oldest;
        });
        delete galleryCache[oldestKey];
    }
    galleryCache[key] = {
        data,
        expiry: Date.now() + CACHE_TTL
    };
}
function getCacheValue(key) {
    const cached = galleryCache[key];
    if (!cached) return null;
    if (Date.now() > cached.expiry) {
        delete galleryCache[key];
        return null;
    }
    return cached.data;
}
async function GET(request) {
    const { searchParams } = new URL(request.url);
    const days = Math.min(Number.parseInt(searchParams.get("days") || "10"), 30);
    const cacheKey = getCacheKey(days);
    const cachedData = getCacheValue(cacheKey);
    if (cachedData) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(cachedData);
    }
    try {
        const today = new Date();
        const images = [];
        // Fetch multiple days in parallel
        const promises = [];
        for(let i = 0; i < days; i++){
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split("T")[0];
            promises.push(fetch(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&date=${dateStr}`).then((res)=>res.ok ? res.json() : null).catch(()=>null));
        }
        const results = await Promise.all(promises);
        const validResults = results.filter((r)=>r !== null);
        setCacheValue(cacheKey, validResults);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(validResults);
    } catch (error) {
        console.error("Error fetching gallery:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Failed to fetch gallery data"
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__407b8254._.js.map