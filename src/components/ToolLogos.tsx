import type { ToolItem } from '../types/portfolio';

export function ToolLogo({ id }: { id: ToolItem['id'] }) {
  switch (id) {
    case 'ga4':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <rect x="6" y="21" width="6" height="10" rx="3" fill="#F9AB00" />
          <rect x="15" y="13" width="6" height="18" rx="3" fill="#E37400" />
          <rect x="24" y="5" width="6" height="26" rx="3" fill="#F9AB00" />
        </svg>
      );
    case 'google-ads':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <path
            d="M8.5 27.5L17.5 8.5C18.3 6.8 20.3 6.2 21.9 7C23.6 7.8 24.2 9.8 23.4 11.5L14.4 30.5C13.6 32.2 11.6 32.8 10 32C8.3 31.2 7.7 29.2 8.5 27.5Z"
            fill="#FBBC04"
          />
          <path
            d="M27.5 27.5L18.5 8.5C17.7 6.8 15.7 6.2 14.1 7"
            stroke="#4285F4"
            strokeWidth="6.2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="11.5" cy="28.5" r="3.6" fill="#34A853" />
        </svg>
      );
    case 'gsc':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <circle cx="16" cy="16" r="9" stroke="#4285F4" strokeWidth="4" fill="none" />
          <path d="M22.5 22.5L30 30" stroke="#34A853" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M12 18L15 15L18 17L21 12" stroke="#FBBC04" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    case 'meta-ads':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <path
            d="M6.5 22.5C6.5 16.5 9.6 11 13.2 11C16.1 11 17.6 14 18 15.6C18.4 14 19.9 11 22.8 11C26.4 11 29.5 16.5 29.5 22.5C29.5 25.8 27.6 27.8 25.2 27.8C22.4 27.8 20.6 24.5 18 19.2C15.4 24.5 13.6 27.8 10.8 27.8C8.4 27.8 6.5 25.8 6.5 22.5Z"
            stroke="#0081FB"
            strokeWidth="3.2"
            fill="none"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'canva':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <defs>
            <linearGradient id="canvaGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="18" cy="18" r="14" fill="url(#canvaGrad)" />
          <path
            d="M22.5 21.8C21.4 23.2 19.7 24 17.8 24C14.1 24 12 21.4 12 18.1C12 14.3 14.6 11.8 18.1 11.8C20.2 11.8 21.9 12.7 22.6 14.2"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case 'wordpress':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <circle cx="18" cy="18" r="13.5" stroke="#38BDF8" strokeWidth="2.5" fill="none" />
          <path
            d="M9.5 14L13.8 26.2L18 15L22.2 26.2L26.5 14"
            stroke="#F5F5F2"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case 'mailchimp':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <rect x="4" y="8" width="28" height="20" rx="5" fill="#FFE01B" />
          <path
            d="M7 11.5L18 19.5L29 11.5"
            stroke="#101114"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
    case 'gtm':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" aria-hidden="true">
          <path d="M18 5L30 17L18 29L6 17L18 5Z" fill="#4285F4" fillOpacity="0.25" stroke="#4285F4" strokeWidth="2.6" strokeLinejoin="round" />
          <circle cx="18" cy="17" r="4" fill="#8AB4F8" />
        </svg>
      );
  }
}
