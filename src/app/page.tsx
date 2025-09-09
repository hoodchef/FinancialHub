export default function HomePage() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Finance Hub Dashboard
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Portfolio Value</h2>
          <p className="text-3xl font-bold text-blue-600">$10,000</p>
          <p className="text-sm text-green-600">+5.2% today</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Watchlist</h2>
          <p className="text-gray-600">5 stocks tracked</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Market Status</h2>
          <p className="text-green-600">Markets Open</p>
        </div>
      </div>
      <div className="mt-8 bg-white p-6 rounded-lg shadow">
        <h2 className="text-2xl font-semibold mb-4">Quick Setup</h2>
        <ol className="list-decimal list-inside space-y-2">
          <li>Get your free API key from <a href="https://www.alphavantage.co/support/#api-key" className="text-blue-600 underline" target="_blank">Alpha Vantage</a></li>
          <li>Add it to your .env.local file</li>
          <li>Start building your finance dashboard!</li>
        </ol>
      </div>
    </div>
  );
}
