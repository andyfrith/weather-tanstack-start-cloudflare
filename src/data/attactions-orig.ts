export interface Address {
  streetNumber: string;
  streetName: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export enum MediaType {
  IMAGE = "image",
  VIDEO = "video",
  AUDIO = "audio",
}

export interface Media {
  url: string;
  width: number;
  height: number;
  size: number;
  duration: number;
  format: string;
  type: MediaType;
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
  email: string;
  phone: string;
  website: string;
  socialMedia: SocialMedia[];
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
  OTHER = "other",
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  type: ActivityType;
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
  OTHER = "other",
  ALL = "all",
}

export interface Location {
  address: Address;
  latitude: number;
  longitude: number;
}

export interface Attraction {
  media: Media[];
  id: string;
  contact: Contact;
  name: string;
  description: string;
  location: Location;
  type: AttractionType;
  activites: Activity[];
}
