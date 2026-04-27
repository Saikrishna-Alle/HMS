/**
 * Site-wide configuration and environment variables.
 * Centralizing these values ensures consistency across the application.
 */

export const SITE_CONFIG = {
  NAME: "Pulse Life Hospital",
  LOCATION: "Tirupati",
  CONSULTATION_FEE: 500,
  CONTACT: {
    PHONE: "+91 98765 43210",
    EMERGENCY: "+91 877 222 3344",
    EMAIL: "care@pulselife.com",
    ADDRESS: "123 Medical Hub, Tirupati, Andhra Pradesh",
  },
  WORKING_HOURS: {
    WEEKDAYS: "Mon – Sat: 9:00 AM – 8:00 PM",
    SUNDAY: "Sunday: Emergency Only",
  },
  SOCIALS: {
    INSTAGRAM: "https://instagram.com/pulselife",
    FACEBOOK: "https://facebook.com/pulselife",
    YOUTUBE: "https://youtube.com/pulselife",
    LINKEDIN: "https://linkedin.com/company/pulselife",
  },
  TIME_SLOTS: [
    { time: "10:00 AM", available: true },
    { time: "11:00 AM", available: true },
    { time: "12:00 PM", available: false },
    { time: "02:00 PM", available: true },
    { time: "03:00 PM", available: true },
    { time: "04:00 PM", available: false },
    { time: "05:00 PM", available: true },
  ]
} as const;
