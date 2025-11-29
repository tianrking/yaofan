'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useUsers } from '@/hooks/useUsers';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { addUser, getUserByUsername } = useUsers();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    fullName: '',
    bio: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.username.trim()) {
      setError('請輸入用戶名');
      return;
    }

    if (!formData.password.trim()) {
      setError('請輸入密碼');
      return;
    }

    if (isLogin) {
      const user = getUserByUsername(formData.username);
      if (!user) {
        setError('用戶不存在，請先註冊');
        return;
      }

      if (user.password !== formData.password) {
        setError('密碼錯誤');
        return;
      }

      const { password, ...userWithoutPassword } = user;
      login(userWithoutPassword);
    } else {
      if (!formData.fullName.trim()) {
        setError('請輸入姓名');
        return;
      }

      const existingUser = getUserByUsername(formData.username);
      if (existingUser) {
        setError('用戶名已存在');
        return;
      }

      const newUser = addUser({
        username: formData.username,
        fullName: formData.fullName,
        bio: formData.bio,
        password: formData.password,
        isCreator: false,
        avatarUrl: '',
        website: '',
      });

      const { password, ...userWithoutPassword } = newUser;
      login(userWithoutPassword);
    }

    router.push('/');
  };

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {isLogin ? '歡迎回來' : '加入 YAOFAN'}
          </h1>
          <p className="text-gray-600">
            {isLogin ? '登入您的帳戶' : '創建新帳戶'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              用戶名
            </label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="輸入用戶名"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              密碼
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              placeholder="輸入密碼"
            />
          </div>

          {!isLogin && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  姓名
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="輸入您的姓名"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  個人簡介 (可選)
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  placeholder="簡單介紹自己"
                  rows={3}
                />
              </div>
            </>
          )}

          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg font-medium hover:from-purple-700 hover:to-pink-700 transition"
          >
            {isLogin ? '登入' : '註冊'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
              setFormData({ username: '', password: '', fullName: '', bio: '' });
            }}
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            {isLogin ? '還沒有帳戶？點此註冊' : '已有帳戶？點此登入'}
          </button>
        </div>
      </div>
    </div>
  );
}
