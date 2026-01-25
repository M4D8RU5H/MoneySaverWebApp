import { useGetCurrencies } from '../api/generated/currencies/currencies';
import type { GetCurrenciesQueryError } from '../api/generated/currencies/currencies';

export const CurrencyList = () => {
    const { data, isLoading, isError, error } = useGetCurrencies();

    const currencies = data?.currencies ?? [];

    if (isLoading) {
        return <p className="p-4 text-blue-500 text-center animate-pulse">Ładowanie walut...</p>;
    }

    if (isError) {
        const errorData = (error as GetCurrenciesQueryError).response?.data;

        // Wyciągamy tytuł i upewniamy się, że jest traktowany jako string lub null
        const errorMessage = errorData && typeof errorData === 'object' && 'title' in errorData
            ? String(errorData.title)
            : 'Wystąpił nieoczekiwany problem';

        return (
            <div className="p-4 text-red-500 text-center bg-red-50 rounded-lg border border-red-200 mx-auto max-w-4xl mt-10">
                <p className="font-bold">Błąd pobierania walut</p>
                <p className="text-sm">
                    {errorMessage}
                </p>
            </div>
        );
    }

    return (
        <div className="p-6 bg-white rounded-xl shadow-lg max-w-4xl mx-auto mt-10">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-6 border-b-2 border-blue-500 pb-3">
                Dostępne Waluty ({currencies.length})
            </h2>

            {currencies.length === 0 ? (
                <p className="text-gray-500 text-center py-10">Brak walut do wyświetlenia.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {currencies.map((currency) => (
                        <div
                            key={currency.code}
                            className="p-4 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md transition-all group"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-xl font-mono font-black text-blue-600 group-hover:scale-110 transition-transform inline-block">
                                    {currency.code}
                                </span>
                                <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-400 uppercase tracking-widest">iso</span>
                            </div>
                            <p className="text-gray-700 font-medium leading-tight">{currency.description}</p>
                            <p className="text-blue-400 font-serif text-lg mt-2">{currency.symbol}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};