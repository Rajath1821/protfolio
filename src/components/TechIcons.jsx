import React from 'react';
import {
  BrainCircuit,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Layers,
  Network,
  ScanSearch,
  Sparkles,
} from 'lucide-react';

/**
 * Clean official-brand SVG icons & technical badges for the skills grid and hero floating icons.
 * Uses inline SVGs so icons render crisply offline and in dark mode without external CDN failures.
 */
export function TechLogo({ id, className = 'w-6 h-6' }) {
  switch (id) {
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M8.5 17.5c-2.2.6 1.3 1.9 4.2 1.7 2.2-.1 3.7-.7 3.7-.7s-.6.4-1.3.7c-2.6.8-7.6.4-6.6-1.7Zm-.6-2.3c-2.5.7 1.5 2.1 5.1 1.7 1.4-.1 2.4-.5 2.4-.5s-.5.3-1.1.5c-2.6.7-7.7.4-6.4-1.7Z"
            fill="#F89820"
          />
          <path
            d="M13.3 11.7c1.4 1.6-.4 3-.4 3s3.6-1.8 1.9-4.1c-1.5-2.1-2.7-3.1 3.6-6.7 0 0-9.9 2.5-5.1 7.8Z"
            fill="#5382A1"
          />
          <path
            d="M17.8 19.7s.8.6-.9 1.1c-3.2 1-13.2 1.3-16 0-1-.4.9-1.1 1.5-1.2.6-.1 1-.1 1-.1-1.2-.8-7.6 1.6-3.3 2.3 11.9 1.9 21.7-.9 17.7-2.1Z"
            fill="#5382A1"
          />
          <path
            d="M9.6 13.1s-4.9 1.2-1.7 1.6c1.3.2 4 .1 6.5-.1 2-.2 4.1-.6 4.1-.6s-.7.3-1.2.7c-4.9 1.3-14.3.7-11.6-.6 2.3-1.1 3.9-1 3.9-1Z"
            fill="#F89820"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H5.9S3 6.2 3 10.6c0 4.4 2.5 4.2 2.5 4.2h1.5v-2s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.3S16.6 2 11.9 2Zm-2.4 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6.1s2.9.3 2.9-4.1c0-4.4-2.5-4.2-2.5-4.2H17v2s.1 2.5-2.5 2.5h-4.3s-2.4 0-2.4 2.3v3.7S7.4 22 12.1 22Zm2.4-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'php':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10.5" ry="6.2" fill="#777BB4" />
          <text
            x="12"
            y="14.2"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.2"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case 'c':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2 3.3 7v10L12 22l8.7-5V7L12 2Z"
            fill="#00599C"
          />
          <path
            d="M15.8 14.3A4.3 4.3 0 1 1 15.8 9.7l-1.9 1.1a2.1 2.1 0 1 0 0 2.4l1.9 1.1Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#E34F26" />
          <path d="M12 4.4v15.2l5.2-1.4L18.4 4.4H12Z" fill="#EF652A" />
          <path
            d="M7.2 7.5h9.6l-.2 2.2H9.6l.2 2.2h6.5l-.6 5.6-3.7 1-3.7-1-.3-2.9h2.2l.1 1.4 1.7.5 1.7-.5.2-2.1H7.8l-.6-6.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3Z" fill="#1572B6" />
          <path d="M12 4.4v15.2l5.2-1.4L18.4 4.4H12Z" fill="#33A9DC" />
          <path
            d="M7.3 7.5h9.4l-.3 2.2h-4.5l4.2 1.8-.5 5.9-3.6 1-3.6-1-.2-2.6h2.2l.1 1.1 1.5.4 1.5-.4.2-2.1H8.1l.2-2h4.4l-5.2-2.1-.2-2.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <text
            x="16.8"
            y="18.6"
            textAnchor="end"
            fill="#111827"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="system-ui, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case 'react':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#61DAFB" strokeWidth="1.3" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            transform="rotate(60 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.3"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            transform="rotate(120 12 12)"
            stroke="#61DAFB"
            strokeWidth="1.3"
          />
        </svg>
      );

    case 'flask':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M9 3h6M10 3v5.2L5.5 17.5A2 2 0 0 0 7.3 20.3h9.4a2 2 0 0 0 1.8-2.8L14 8.2V3"
            stroke="#E2E8F0"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M7.8 14.5h8.4" stroke="#3B82F6" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'sql':
      return <Database className={`${className} text-sky-400`} />;

    case 'mysql':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="#00758F" strokeWidth="1.7" fill="#00758F22" />
          <path d="M4.5 6.5v11c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-11" stroke="#F29111" strokeWidth="1.7" />
          <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" stroke="#00758F" strokeWidth="1.5" />
        </svg>
      );

    case 'ml':
      return <BrainCircuit className={`${className} text-blue-400`} />;

    case 'dl':
      return <Network className={`${className} text-violet-400`} />;

    case 'yolo':
      return <ScanSearch className={`${className} text-emerald-400`} />;

    case 'cnn':
      return <Layers className={`${className} text-cyan-400`} />;

    case 'vgg16':
    case 'resnet10':
      return <Sparkles className={`${className} text-purple-400`} />;

    case 'tensorflow':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="M12 2.5 3.5 7.4v4.1l4.8-2.8v11.6l3.7 2.1V2.5Z" fill="#FF6F00" />
          <path d="m12 2.5 8.5 4.9v4.1l-4.8-2.8v3.1l2.8 1.6v3.4l-2.8-1.6v5.1l-3.7 2.1V2.5Z" fill="#FFA800" />
        </svg>
      );

    case 'keras':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="#D00000" />
          <path d="M8.5 6.8v10.4M15.8 6.8l-5.2 5.1 5.4 5.3" stroke="#FFFFFF" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'opencv':
      return <Eye className={`${className} text-emerald-400`} />;

    case 'git':
      return <GitBranch className={`${className} text-[#F05032]`} />;

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path d="m17.5 2.8-9.2 8.7L4.4 8.4 2.8 9.6l3.9 2.4-3.9 2.4 1.6 1.2 3.9-3.1 9.2 8.7 3.7-1.7V4.5l-3.7-1.7Zm0 4.2v10l-5.8-5 5.8-5Z" fill="#007ACC" />
        </svg>
      );

    case 'jupyter':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <ellipse cx="12" cy="12" rx="8.5" ry="4" transform="rotate(-15 12 12)" stroke="#F37626" strokeWidth="1.8" />
          <circle cx="17.5" cy="5.5" r="1.6" fill="#767677" />
          <circle cx="6.2" cy="17.5" r="1.4" fill="#9E9E9E" />
          <circle cx="17.5" cy="18.2" r="1.2" fill="#F37626" />
        </svg>
      );

    case 'arduino':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M7.5 16.5a4.5 4.5 0 1 1 0-9c2.5 0 3.7 2.2 4.5 4.5.8 2.3 2 4.5 4.5 4.5a4.5 4.5 0 1 0 0-9c-2.5 0-3.7 2.2-4.5 4.5-.8 2.3-2 4.5-4.5 4.5Z"
            stroke="#00979D"
            strokeWidth="2"
          />
          <path d="M6.2 12h2.6M15.2 12h2.6M16.5 10.7v2.6" stroke="#00979D" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    default:
      return <Cpu className={`${className} text-blue-400`} />;
  }
}
