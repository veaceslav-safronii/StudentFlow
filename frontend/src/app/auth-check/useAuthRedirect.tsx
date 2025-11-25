'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export const useAuthRedirect = () => {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // ensure it's client-side
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const checkAuth = async () => {
      try {
        const res = await fetch('http://localhost:8080/api/check-auth', {
          method: 'GET',
          credentials: 'include',
        });

        if (!res.ok) {
          router.push('/login');
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        router.push('/login');
      }
    };

    checkAuth();
  }, [isClient, router]);
};
