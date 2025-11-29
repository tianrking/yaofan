'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';

export default function Header() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold hover:text-pink-200 transition">
            YAOFAN 要飯
          </Link>

          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="hover:text-pink-200 transition font-medium"
            >
              廣場
            </Link>

            {isAuthenticated ? (
              <>
                <Link
                  href="/create"
                  className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-pink-100 transition"
                >
                  發佈要飯
                </Link>
                <Link
                  href="/my-posts"
                  className="hover:text-pink-200 transition font-medium"
                >
                  我的要飯
                </Link>
                <Link
                  href="/profile"
                  className="hover:text-pink-200 transition font-medium"
                >
                  個人資料
                </Link>
                <button
                  onClick={logout}
                  className="bg-pink-500 px-4 py-2 rounded-lg font-medium hover:bg-pink-400 transition"
                >
                  登出
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="bg-white text-purple-600 px-4 py-2 rounded-lg font-medium hover:bg-pink-100 transition"
              >
                登入
              </Link>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
