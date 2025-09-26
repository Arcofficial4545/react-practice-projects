
import React from 'react';

import { useNews } from './hooks/useNews';
import ArticleCard from './components/Artliclecard';

import ErrorDisplay from './components/ErrorDisplay';

const App = () => {
  const { articles, loading, error, refetch } = useNews();


  if (error) {
    return <ErrorDisplay error={error} onRetry={refetch} />;
  }

  return (
    <div className="p-4 max-w-4xl mx-auto bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Hacker News</h1>
            <p className="text-gray-600">Top stories from the tech community</p>
          </div>
          <button
            onClick={refetch}
            disabled={loading}
            className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Refresh'}
          </button>
        </div>

        {articles.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">No stories found. Try refreshing.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {articles.map((article, index) => (
              <ArticleCard 
                key={article.id} 
                article={article} 
                index={index} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;