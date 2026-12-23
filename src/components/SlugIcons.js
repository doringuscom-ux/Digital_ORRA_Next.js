'use client';

// Client boundary for lucide icons used by the src/app/[slug] Server Component.
// Importing the icons directly in a Server Component can pull their React
// context into the server bundle and fail the build ("createContext is not a function").
export { ArrowLeft, Clock, ArrowRight, Home, ChevronRight } from '@/lib/icons';
