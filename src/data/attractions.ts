export interface Address {
  streetNumber?: string;
  streetName: string;
  city: string;
  state?: string;
  postalCode?: string;
  country: string;
}

export enum MediaType {
  IMAGE = "image",
  VIDEO = "video",
  AUDIO = "audio",
}

export interface Media {
  url: string;
  width?: number; // Optional
  height?: number; // Optional
  size?: number; // Size in bytes, optional
  duration?: number; // Duration in seconds, optional (for video/audio)
  format?: string;
  type: MediaType;
  altText?: string; // For accessibility
  thumbnailUrl?: string; // For videos or high-res images
}

export interface SocialMedia {
  url: string;
  type: SocialMediaType;
}

export enum SocialMediaType {
  FACEBOOK = "facebook",
  TWITTER = "twitter",
  INSTAGRAM = "instagram",
  YOUTUBE = "youtube",
  TIKTOK = "tiktok",
  LINKEDIN = "linkedin",
}

export interface Contact {
  email?: string; // Optional
  phone?: string; // Optional
  website?: string; // Optional
  socialMedia?: SocialMedia[]; // Optional
}

export enum AttractionType {
  NATURE = "nature",
  CITY = "city",
  BEACH = "beach",
  MOUNTAIN = "mountain",
  LAKE = "lake",
  RIVER = "river",
  SIGHTSEEING = "sightseeing",
  SHOPPING = "shopping",
  DINING = "dining",
  ENTERTAINMENT = "entertainment",
  SPORTS = "sports",
  RECREATION = "recreation",
  MUSEUM = "museum", // Added a common type
  PARK = "park", // Added a common type
  OTHER = "other",
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  type: ActivityType;
  durationMinutes?: number; // Optional
  price?: number; // Optional
  currency?: string; // e.g., "USD", "EUR", optional
  bookingUrl?: string; // Optional
  attractionId?: string; // To link back to its parent attraction
}

export enum ActivityType {
  TOUR = "tour",
  EVENT = "event",
  EXPERIENCE = "experience",
  ADVENTURE = "adventure",
  RELAXATION = "relaxation",
  EDUCATION = "education",
  HEALTH = "health",
  FOOD = "food",
  DRINK = "drink",
  SHOPPING = "shopping",
  GUIDED_TOUR = "guided_tour", // More specific
  SELF_GUIDED = "self_guided", // More specific
  OTHER = "other",
}

export interface Location {
  id?: string; // Optional, if locations can be standalone entities
  name?: string; // Optional, a friendly name for the location
  address?: Address; // Optional, if only lat/lon are needed
  latitude: number;
  longitude: number;
  timezone?: string; // Optional, e.g., "America/New_York"
}

export interface Attraction {
  id: string;
  name: string;
  description: string;
  location: Location;
  type: AttractionType; // Could be AttractionType[] for multiple categories
  media?: Media[]; // Optional
  contact?: Contact; // Optional
  activities?: Activity[]; // Corrected typo, made optional
  tags?: string[]; // For more flexible categorization/keywords
  rating?: number; // Average rating, e.g., 4.5
  reviewCount?: number; // Number of reviews
  priceRange?: string; // e.g., "$", "$$", "$$$" for general cost
  operatingHours?: {
    [day: string]: string;
  }; // Simplified for example, "Monday": "9 AM - 5 PM"
}
