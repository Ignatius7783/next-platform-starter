"use client";

import { useState } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { useSession, signOut } from "next-auth/react";
import netlifyLogo from 'public/netlify-logo.svg';
import githubLogo from 'public/images/github-mark-white.svg';

const navItems = [
  { linkText: 'Home', href: '/' },
  { linkText: 'Revalidation', href: '/revalidation' },
  { linkText: 'Image CDN', href: '/image-cdn' },
  { linkText: 'Edge Function', href: '/edge' },
  { linkText: 'Blobs', href: '/blobs' },
  { linkText: 'Classics', href: '/classics' }
];

function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 rounded-md hover:bg-blue-800"
      >
        <span>{session?.user?.name || session?.user?.email}</span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white text-black rounded-md shadow-lg py-1 z-50">
          <Link
            href="/dashboard"
            className="block px-4 py-2 text-sm hover:bg-gray-100"
            onClick={() => setIsOpen(false)}
          >
            Dashboard
          </Link>
          <button
            onClick={handleSignOut}
            className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const { data: session, status } = useSession();

  return (
    <nav className="flex flex-wrap items-center gap-4 pt-6 pb-12 sm:pt-12 md:pb-24">
      <Link href="/">
        <Image src={netlifyLogo} alt="Netlify logo" />
      </Link>
      {!!navItems?.length && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {navItems.map((item, index) => (
            <li key={index}>
              <Link href={item.href} className="inline-flex px-1.5 py-1 sm:px-3 sm:py-2">
                {item.linkText}
              </Link>
            </li>
          ))}
        </ul>
      )}
      
      <div className="ml-auto flex items-center space-x-4">
        {status === "loading" ? (
          <div className="w-20 h-8 bg-blue-800 rounded animate-pulse"></div>
        ) : session ? (
          <UserMenu />
        ) : (
          <div className="flex space-x-2">
            <Link
              href="/login"
              className="px-3 py-2 text-sm font-medium text-blue-200 hover:text-white"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="px-3 py-2 text-sm font-medium bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Register
            </Link>
          </div>
        )}
        
        <Link
          href="https://github.com/netlify-templates/next-platform-starter"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-flex"
        >
          <Image src={githubLogo} alt="GitHub logo" className="w-7" />
        </Link>
      </div>
    </nav>
  );
}