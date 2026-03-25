import React from 'react';
import { Link } from 'react-router-dom';

export default function NavBar({ links = [], logo, className = '' }) {
  return (
    <nav className={`flex items-center justify-between w-full ${className}`}>
      {logo && (
        <div className="flex-shrink-0">
          {logo}
        </div>
      )}
      <ul className="flex flex-wrap gap-4 items-center">
        {links.map((link, index) => (
          <li key={index} className="text-base font-medium text-brand-text-main">
            {link.href.startsWith('http') || link.href.startsWith('#') ? (
              <a href={link.href} className="transition-colors duration-300 hover:text-brand-dark-green">
                {link.label}
              </a>
            ) : (
              <Link to={link.href} className="transition-colors duration-300 hover:text-brand-dark-green">
                {link.label}
              </Link>
            )}
            {index < links.length - 1 && <span className="ml-4">/</span>}
          </li>
        ))}
      </ul>
    </nav>
  );
}
