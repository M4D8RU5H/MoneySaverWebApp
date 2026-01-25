import { useEffect, useState } from 'react';
// Zwróć uwagę na 'type' przy imporcie modelu
import { CurrenciesService, type CurrencyListItemResponse } from '../api';

export const CurrencyList = () => {
    const [currencies, setCurrencies] = useState<CurrencyListItemResponse[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCurrencies = async () => {
            try {
                // Zmieniono nazwę na wygenerowaną: getApiCurrencies()
                const response = await CurrenciesService.getApiCurrencies();
                setCurrencies(response.currencies || []);
            } catch (error) {
                console.error("Błąd pobierania walut:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCurrencies();
    }, []);

    if (loading) return <p className="p-4 text-blue-500 text-center animate-pulse">Ładowanie walut...</p>;

    return (
        <div className="p-6 bg-white rounded-xl shadow-lg max-w-4xl mx-auto mt-10">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b-2 border-blue-500 pb-3">
                Dostępne Waluty
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {currencies.map((currency) => (
                    <div 
                        key={currency.code} 
                        className="p-4 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all group"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-xl font-mono font-black text-blue-600 group-hover:scale-110 transition-transform">
                                {currency.code}
                            </span>
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">ISO</span>
                        </div>
                        <p className="text-gray-700 font-medium leading-tight">{currency.description}</p>
                        <p className="text-gray-400 text-xs mt-2 italic">{currency.symbol}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};