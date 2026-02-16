import { render } from "#cds-ssr";
import cds from "@sap/cds";
export default class Service extends cds.ApplicationService {

    async init() {
        this.on("shell", async (req) => {
            if (req?.http?.req.accepts("html")) {
                return render(req, <body class="bg-slate-50 text-slate-900 min-h-screen">
                    <div class="min-h-screen flex flex-col">
                        <header class="sticky top-0 z-[100] bg-white/85 backdrop-blur-xl border-b border-slate-200">
                            <div class="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
                                <div class="flex items-center gap-2.5 text-lg font-bold text-slate-900">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
                                        stroke-linecap="round" stroke-linejoin="round" class="text-sky-500">
                                        <rect x="3" y="3" width="7" height="7" rx="1" />
                                        <rect x="14" y="3" width="7" height="7" rx="1" />
                                        <rect x="3" y="14" width="7" height="7" rx="1" />
                                        <rect x="14" y="14" width="7" height="7" rx="1" />
                                    </svg>
                                    <span>HTMX Shell w/t SAP Connectivity Services</span>
                                </div>
                                <div class="flex gap-2 max-sm:hidden">
                                    <span
                                        class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500 text-white">HTMX
                                        2.0</span>
                                    <span
                                        class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-transparent text-slate-600 border border-slate-200">POC</span>
                                </div>
                            </div>
                        </header>

                        <main class="flex-1 max-w-[1200px] mx-auto px-6 py-10 w-full max-md:px-4 max-md:py-6">
                            <div class="mb-8">
                                <h1 class="text-[28px] font-bold text-slate-900 mb-2 leading-tight max-md:text-2xl">Tile Dashboard</h1>
                                <p class="text-[15px] text-slate-600 max-w-[640px] leading-relaxed">Each tile below is loaded
                                    independently from a separate edge function source using HTMX. Content is fetched as HTML fragments
                                    and injected directly into the page.</p>
                            </div>

                            <div class="grid grid-cols-3 gap-6 mb-12 max-[900px]:grid-cols-1">
                                <div class="bg-white border border-slate-200 rounded-lg p-6 min-h-[320px] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 animate-tile-in-1 max-sm:p-4 max-sm:min-h-[260px]"
                                    hx-get="/weather/tile" hx-trigger="load" hx-swap="innerHTML">
                                    <div class="flex flex-col items-center justify-center gap-3 h-[200px] text-slate-400 text-[13px]">
                                        <div class="spinner"></div>
                                        <span>Loading weather...</span>
                                    </div>
                                </div>

                                <div class="bg-white border border-slate-200 rounded-lg p-6 min-h-[320px] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 animate-tile-in-2 max-sm:p-4 max-sm:min-h-[260px]"
                                    hx-get="/news/tile" hx-trigger="load" hx-swap="innerHTML">
                                    <div class="flex flex-col items-center justify-center gap-3 h-[200px] text-slate-400 text-[13px]">
                                        <div class="spinner"></div>
                                        <span>Loading news...</span>
                                    </div>
                                </div>

                                <div class="bg-white border border-slate-200 rounded-lg p-6 min-h-[320px] shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 animate-tile-in-3 max-sm:p-4 max-sm:min-h-[260px]"
                                    hx-get="/quotes/tile" hx-trigger="load" hx-swap="innerHTML">
                                    <div class="flex flex-col items-center justify-center gap-3 h-[200px] text-slate-400 text-[13px]">
                                        <div class="spinner"></div>
                                        <span>Loading quotes...</span>
                                    </div>
                                </div>
                            </div>

                            <div class="bg-white border border-slate-200 rounded-lg p-6 shadow-sm">
                                <h3 class="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wide">Data Sources</h3>
                                <div class="flex flex-col gap-3">
                                    <div
                                        class="flex items-center gap-3 px-3.5 py-2.5 bg-slate-50 rounded-md hover:bg-slate-100 transition-colors">
                                        <span class="w-2 h-2 rounded-full flex-shrink-0 bg-[#0ea5e9]"></span>
                                        <span class="text-sm font-semibold text-slate-900">tile-weather</span>
                                        <span
                                            class="text-[13px] text-slate-400 font-mono ml-auto max-[900px]:hidden">/tile-weather</span>
                                    </div>
                                    <div
                                        class="flex items-center gap-3 px-3.5 py-2.5 bg-slate-50 rounded-md hover:bg-slate-100 transition-colors">
                                        <span class="w-2 h-2 rounded-full flex-shrink-0 bg-[#22c55e]"></span>
                                        <span class="text-sm font-semibold text-slate-900">tile-news</span>
                                        <span class="text-[13px] text-slate-400 font-mono ml-auto max-[900px]:hidden">/tile-news</span>
                                    </div>
                                    <div
                                        class="flex items-center gap-3 px-3.5 py-2.5 bg-slate-50 rounded-md hover:bg-slate-100 transition-colors">
                                        <span class="w-2 h-2 rounded-full flex-shrink-0 bg-[#f59e0b]"></span>
                                        <span class="text-sm font-semibold text-slate-900">tile-quotes</span>
                                        <span
                                            class="text-[13px] text-slate-400 font-mono ml-auto max-[900px]:hidden">/tile-quotes</span>
                                    </div>
                                </div>
                            </div>
                        </main>

                        <footer class="border-t border-slate-200 px-6 py-5 text-center text-[13px] text-slate-400">
                            <span>Powered by HTMX + SAP App Router</span>
                        </footer>
                    </div>

                </body>);
            }
        });
        super.init();
    }
}
