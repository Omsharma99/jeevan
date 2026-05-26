import {
  Heart,
  Mail,
  Lock,
  Eye,
  EyeOff,
} from 'lucide-react';

import { useState } from 'react';

interface LoginPageProps {
  onLogin: () => void;
}

export default function LoginPage({
  onLogin,
}: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // LOGIN SUCCESS
    onLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-white flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-10">

          <div className="w-14 h-14 bg-rose-500 rounded-full flex items-center justify-center">
            <Heart className="w-7 h-7 text-white fill-white" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-rose-500">
              Happy Jeevan
            </h1>

            <p className="text-sm text-gray-500">
              Matrimony
            </p>
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">

          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h2>

          <p className="text-gray-600">
            Login to continue your journey
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleLogin}
          className="space-y-6"
        >

          {/* Email */}
          <div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email
            </label>

            <div className="flex items-center border border-gray-300 rounded-2xl overflow-hidden">

              <div className="px-4">
                <Mail className="w-5 h-5 text-gray-400" />
              </div>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full py-4 pr-4 outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="flex items-center border border-gray-300 rounded-2xl overflow-hidden">

              <div className="px-4">
                <Lock className="w-5 h-5 text-gray-400" />
              </div>

              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                className="w-full py-4 outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-4"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5 text-gray-400" />
                ) : (
                  <Eye className="w-5 h-5 text-gray-400" />
                )}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-4 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-2xl font-bold text-lg"
          >
            Login
          </button>

        </form>
      </div>
    </div>
  );
}