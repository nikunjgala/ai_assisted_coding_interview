'use client';

import { useState, useEffect, useCallback } from 'react';

interface DeliveryEstimation {
  min: string | null;
  max: string | null;
  providerGivesEstimate: boolean;
}

interface Quote {
  rate: number;
  fee: number;
  receivedAmount: number;
  deliveryEstimation: DeliveryEstimation | null;
  dateCollected: string;
}

interface Logo {
  svgUrl: string | null;
  pngUrl: string | null;
}

interface Logos {
  normal: Logo | null;
  white: Logo | null;
  circle: Logo | null;
}

interface Provider {
  name: string;
  alias: string;
  type: string;
  logos: Logos | null;
  quotes: Quote[];
}

interface RemittanceResponse {
  amount: number;
  sourceCurrency: string;
  targetCurrency: string;
  providers: Provider[];
}

const SUPPORTED_CURRENCIES = [
  { code: 'USD', name: 'US Dollar', symbol: '$' },
  { code: 'EUR', name: 'Euro', symbol: '€' },
  { code: 'GBP', name: 'British Pound', symbol: '£' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥' },
  { code: 'MXN', name: 'Mexican Peso', symbol: 'Mex$' },
];

export default function RemittanceDashboard() {
  const [sourceCurrency, setSourceCurrency] = useState('USD');
  const [targetCurrency, setTargetCurrency] = useState('EUR');
  const [sendAmount, setSendAmount] = useState('1000');
  const [sortBy, setSortBy] = useState<'payout' | 'rate' | 'speed'>('payout');
  const [data, setData] = useState<RemittanceResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchComparison = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `http://localhost:8080/api/remittance/compare?sourceCurrency=${sourceCurrency}&targetCurrency=${targetCurrency}&amount=${sendAmount}`
      );
      if (!response.ok) {
        throw new Error('Failed to fetch data from comparison server');
      }
      const json = (await response.json()) as RemittanceResponse;
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  }, [sourceCurrency, targetCurrency, sendAmount]);

  useEffect(() => {
    void fetchComparison();
  }, [fetchComparison]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    void fetchComparison();
  };

  // Helper to parse ISO 8601 duration string (e.g. PT26M8S, PT24H, PT2D) into human-readable text and minutes value for sorting
  const parseDuration = (durationStr: string | null): { text: string; minutes: number } => {
    if (!durationStr) return { text: 'Unknown', minutes: 999999 };
    try {
      let text = '';
      let minutes = 0;

      // Use regex matching safely
      const daysMatch = /(-?\d+)D/.exec(durationStr);
      const hoursMatch = /(-?\d+)H/.exec(durationStr);
      const minutesMatch = /(-?\d+)M/.exec(durationStr);

      if (daysMatch?.[1]) {
        const d = parseInt(daysMatch[1]);
        text += `${d} day${d > 1 ? 's' : ''} `;
        minutes += d * 24 * 60;
      }
      if (hoursMatch?.[1]) {
        const h = parseInt(hoursMatch[1]);
        text += `${h} hour${h > 1 ? 's' : ''} `;
        minutes += h * 60;
      }
      if (minutesMatch?.[1]) {
        const m = parseInt(minutesMatch[1]);
        text += `${m} minute${m > 1 ? 's' : ''} `;
        minutes += m;
      }

      text = text.trim();
      if (!text) {
        text = 'Instant';
        minutes = 0;
      }

      return { text, minutes };
    } catch {
      return { text: 'Unknown', minutes: 999999 };
    }
  };

  // Process and sort providers
  const processedProviders = (data?.providers ?? [])
    .map((provider) => {
      const firstQuote = provider.quotes?.[0];
      if (!firstQuote) return null;

      const durationInfo = parseDuration(firstQuote.deliveryEstimation?.min ?? null);

      return {
        ...provider,
        quote: firstQuote,
        durationText: durationInfo.text,
        durationMinutes: durationInfo.minutes,
      };
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);

  // Sort logic based on criteria
  const sortedProviders = [...processedProviders].sort((a, b) => {
    if (sortBy === 'payout') {
      return b.quote.receivedAmount - a.quote.receivedAmount; // Descending
    } else if (sortBy === 'rate') {
      return b.quote.rate - a.quote.rate; // Descending
    } else {
      return a.durationMinutes - b.durationMinutes; // Ascending (faster is better)
    }
  });

  // Dynamically determine the best/featured option based on selected criteria
  const featuredAlias = sortedProviders[0]?.alias;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 text-slate-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center md:text-left flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center justify-center md:justify-start gap-2">
              <span className="bg-indigo-600 text-white px-3 py-1 rounded-lg text-2xl font-black">R</span>
              RemitSphere
            </h1>
            <p className="text-slate-500 mt-1">
              Find the best remittance rates &amp; fees globally. Real-time comparison.
            </p>
          </div>
          <div className="bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 text-xs font-semibold text-indigo-700 self-center">
            ⚡ Powered by Live Wise Analytics
          </div>
        </header>

        {/* Input Form & Controls */}
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 mb-8">
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-2">Source Currency</label>
              <select
                value={sourceCurrency}
                onChange={(e) => setSourceCurrency(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-slate-700"
              >
                {SUPPORTED_CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} - {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-center items-center h-12 md:pb-3">
              <button
                type="button"
                onClick={() => {
                  setSourceCurrency(targetCurrency);
                  setTargetCurrency(sourceCurrency);
                }}
                className="bg-slate-100 hover:bg-indigo-50 text-indigo-600 p-3 rounded-full hover:rotate-180 transition-all duration-300"
                title="Swap Currencies"
              >
                ⇅
              </button>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-2">Destination Currency</label>
              <select
                value={targetCurrency}
                onChange={(e) => setTargetCurrency(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-medium text-slate-700"
              >
                {SUPPORTED_CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} - {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-2">Send Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                  {SUPPORTED_CURRENCIES.find((c) => c.code === sourceCurrency)?.symbol ?? '$'}
                </span>
                <input
                  type="number"
                  value={sendAmount}
                  onChange={(e) => setSendAmount(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all font-semibold text-slate-800"
                  placeholder="Enter amount"
                  required
                />
              </div>
            </div>
          </form>

          {/* Sorting and Filtering Segment */}
          <div className="border-t border-slate-100 mt-6 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-500 font-medium">Sort results by:</span>
              <div className="inline-flex rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setSortBy('payout')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
                    sortBy === 'payout'
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  💵 Max Payout
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('rate')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
                    sortBy === 'rate'
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  📈 Best Rate
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('speed')}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${
                    sortBy === 'speed'
                      ? 'bg-white text-indigo-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  ⚡ Delivery Speed
                </button>
              </div>
            </div>

            <div className="text-xs text-slate-400 flex items-center gap-1.5">
              <span className="inline-block w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></span>
              Real-time update available
            </div>
          </div>
        </div>

        {/* Loading and Error States */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-slate-500 mt-4 font-semibold">Comparing rates and fees globally...</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 mb-8 flex items-center gap-3">
            <span className="text-xl">⚠️</span>
            <div>
              <p className="font-bold">Fetch Error</p>
              <p className="text-sm text-red-600">{error}</p>
            </div>
          </div>
        )}

        {/* Results Area (Card Style UI) */}
        {!loading && !error && sortedProviders.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedProviders.map((provider, idx) => {
              const isBest = provider.alias === featuredAlias;
              const targetSymbol =
                SUPPORTED_CURRENCIES.find((c) => c.code === targetCurrency)?.symbol ?? '';
              const sourceSymbol =
                SUPPORTED_CURRENCIES.find((c) => c.code === sourceCurrency)?.symbol ?? '';

              return (
                <div
                  key={provider.alias}
                  className={`relative bg-white rounded-2xl transition-all duration-300 shadow-xs hover:shadow-xl border-2 ${
                    isBest
                      ? 'border-indigo-500 ring-4 ring-indigo-50'
                      : 'border-slate-100 hover:border-slate-300'
                  }`}
                >
                  {/* "Best" Tag */}
                  {isBest && (
                    <span className="absolute -top-3 left-6 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md">
                      {sortBy === 'payout' && '🏆 Best Payout'}
                      {sortBy === 'rate' && '💎 Best Rate'}
                      {sortBy === 'speed' && '🚀 Fastest Delivery'}
                    </span>
                  )}

                  <div className="p-6">
                    {/* Brand / Logo */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        {provider.logos?.normal?.pngUrl ? (
                          <img
                            src={provider.logos.normal.pngUrl}
                            alt={provider.name}
                            className="w-10 h-10 object-contain rounded-full border border-slate-100"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-indigo-600 text-sm">
                            {provider.name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <h3 className="font-bold text-slate-800 text-lg leading-tight">
                            {provider.name}
                          </h3>
                          <span className="text-[10px] font-bold uppercase text-slate-400">
                            {provider.type}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] font-bold text-slate-400 block uppercase">
                          Position
                        </span>
                        <span className="text-sm font-black text-slate-500">#{idx + 1}</span>
                      </div>
                    </div>

                    {/* Rates and Fees Breakdown */}
                    <div className="space-y-3 bg-slate-50 rounded-xl p-4 mb-4 border border-slate-100">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Exchange Rate</span>
                        <span className="font-bold text-slate-800">
                          1 {sourceCurrency} = {provider.quote.rate.toFixed(4)} {targetCurrency}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Upfront Fee</span>
                        <span className="font-bold text-slate-800">
                          {provider.quote.fee > 0
                            ? `${sourceSymbol}${provider.quote.fee.toFixed(2)}`
                            : 'Free'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500 font-medium">Estimated Delivery</span>
                        <span className="font-semibold text-indigo-600 flex items-center gap-1">
                          ⏱️ {provider.durationText}
                        </span>
                      </div>
                    </div>

                    {/* Total Recipient Payout */}
                    <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                      <div>
                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
                          Recipient Gets
                        </span>
                        <span className="text-2xl font-black text-slate-900">
                          {targetSymbol}
                          {provider.quote.receivedAmount.toLocaleString(undefined, {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                      <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-xl text-xs transition-all shadow-xs">
                        Send Now
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && sortedProviders.length === 0 && (
          <div className="bg-white rounded-2xl shadow-xs border border-slate-100 p-12 text-center">
            <span className="text-5xl block mb-4">📭</span>
            <h3 className="text-lg font-bold text-slate-800">No rates available for this corridor</h3>
            <p className="text-slate-500 mt-1 max-w-sm mx-auto text-sm">
              We couldn&apos;t find live quotes for {sourceCurrency} to {targetCurrency} currently. Try
              another country pairing like USD to EUR or USD to INR.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
