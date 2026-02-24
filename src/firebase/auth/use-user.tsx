
'use client';

import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';

/**
 * Mock user hook to bypass authentication requirements.
 * Always returns a persistent mock user object.
 */
export function useUser() {
  const mockUser = {
    uid: "mock-agent-123",
    displayName: "Mock Agent",
    email: "agent@dealflow.com",
    photoURL: null,
  } as any;

  return { user: mockUser as User, loading: false };
}
