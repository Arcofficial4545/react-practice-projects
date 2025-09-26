import React ,{useEffect,useState}from 'react';

const App = async () => {
const [Articles, setArticles] = useState("");
const [loading, setloading] = useState(false);
const [Error, setError] = useState(false);

useEffect(() => {
  return () => {
    fetchArticles
  };
}, []);

  const fetchArticles = async () => {
 try {
     setloading(true);
     setError(null);
  const FerchArticles = await fetch("ttps://hacker-news.firebaseio.com/v0/topstories.json")
  const fetchid = FerchArticles.json()
 
 
 
 
 
 const fetchstorybyid = fetchid.splice(0,15).map((id) => {
   fetch("ttps://hacker-news.firebaseio.com/v0/item/${id}.json")
   .then((result) => {
   result.json()  
   }).catch((err) => {
     console.log(err.message);
     
   });
 })
 
 
 
 const stories =await Promise.all(fetchstorybyid)
  
       const validStories = stories
         .filter(story => story && story.type === 'story' && story.title)
         .slice(0, 10);
 
 }
  catch (error) {
       console.error('Error fetching articles:', error);
      setError('Failed to load articles. Please try again.');
    } finally {
      setloading(false);
    }
  };

if (loading) {
    return (
      <div className="p-4 max-w-4xl mx-auto">
        <div className="flex items-center justify-center min-h-64">
          <div className="text-gray-600">
            <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <span>Loading top stories...</span>
          </div>
        </div>
      </div>
    );
  }

  if (Error) {
    return (
      <div className="p-4 max-w-4xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
          <p className="text-red-700 mb-3">{Error}</p>
          <button
            onClick={fetchArticles}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
        <div className="p-4 max-w-4xl mx-auto bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Hacker News</h1>
            <p className="text-gray-600">Top stories from the tech community</p>
          </div>
          <button
            onClick={fetchArticles}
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
              <article
                key={article.id}
                className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow bg-white"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="bg-orange-100 text-orange-700 text-sm font-medium px-2 py-1 rounded">
                      #{index + 1}
                    </span>
                    {article.score && (
                      <div className="text-gray-600 text-sm font-medium">
                        ▲ {article.score}
                      </div>
                    )}
                  </div>
                  {article.time && (
                    <div className="text-gray-500 text-sm">
                      {formatTime(article.time)}
                    </div>
                  )}
                </div>

                <h2 className="text-xl font-semibold text-gray-900 mb-3 leading-tight">
                  {article.url ? (
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-orange-600 transition-colors"
                    >
                      {article.title}
                    </a>
                  ) : (
                    article.title
                  )}
                </h2>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    {article.by && (
                      <div className="flex items-center space-x-1">
                        <span>👤</span>
                        <span>{article.by}</span>
                      </div>
                    )}
                    {article.descendants && (
                      <span>💬 {article.descendants} comments</span>
                    )}
                    {getDomainFromUrl(article.url) && (
                      <span className="text-gray-500">
                        ({getDomainFromUrl(article.url)})
                      </span>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    {article.url && (
                      <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm transition-colors"
                      >
                        Read →
                      </a>
                    )}
                    <a
                      href={`https://news.ycombinator.com/item?id=${article.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-orange-100 hover:bg-orange-200 text-orange-700 px-3 py-1 rounded-full text-sm transition-colors"
                    >
                      Discuss
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
    </div>
  );



}


export default App
