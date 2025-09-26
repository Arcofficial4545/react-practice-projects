import React from 'react';
import { formatTime, getDomainFromUrl } from '../utils/formaters';

const ArticleCard = ({ article, index }) => {
  return (
    <article className="border border-gray-200 rounded-lg p-5 hover:shadow-md transition-shadow bg-white">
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
            rel=" noreferrer"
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
  );
};

export default ArticleCard;