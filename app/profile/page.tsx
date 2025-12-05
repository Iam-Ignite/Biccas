"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { fetchUserProfile, getUserProfile, UserProfile, clearTokens } from '@/utils/auth';
import Link from 'next/link';
import Image from 'next/image'; // Import Image component

const ProfilePage = () => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    const loadProfile = async () => {
      try {
        let profile = getUserProfile();
        if (!profile) {
          // If not in localStorage, try to fetch it
          profile = await fetchUserProfile();
        }
        setUser(profile);
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message || 'Failed to load profile.');
        } else {
          setError('An unknown error occurred during profile loading.');
        }
        clearTokens(); // Clear tokens if profile fetch fails (e.g., token expired)
        router.push('/login'); // Redirect to login
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [router]);

  const handleLogout = () => {
    clearTokens();
    router.push('/login');
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-xl text-gray-700">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-xl text-red-500">{error}</p>
        <Link href="/login" className="ml-4 font-medium text-teal-600 hover:text-teal-500">
          Go to Login
        </Link>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-100">
        <p className="text-xl text-gray-700">No user profile found. Please{' '}
        <Link href="/login" className="font-medium text-teal-600 hover:text-teal-500">
          Login
        </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-3xl font-bold text-center text-gray-800">User Profile</h2>
        <div className="flex flex-col items-center space-y-4">
          <Image // Use Image component
            src={user.avatar}
            alt="User Avatar"
            width={96} // Equivalent to w-24 (96px)
            height={96} // Equivalent to h-24 (96px)
            className="rounded-full object-cover"
          />
          <p className="text-lg font-semibold text-gray-800">{user.name}</p>
          <p className="text-gray-600">{user.email}</p>
          {/* Add more user data as needed */}
        </div>
        <button
          onClick={handleLogout}
          className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;