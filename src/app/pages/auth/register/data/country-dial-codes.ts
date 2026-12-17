export interface CountryDialCode {
  name: string;
  iso2: string;
  dialCode: string;
  /** National number length range (digits only, without dial code). */
  minLength: number;
  maxLength: number;
}

/** Common WhatsApp markets first; full searchable list for everyone else. */
export const COUNTRY_DIAL_CODES: CountryDialCode[] = [
  { name: 'United States', iso2: 'us', dialCode: '+1', minLength: 10, maxLength: 10 },
  { name: 'India', iso2: 'in', dialCode: '+91', minLength: 10, maxLength: 10 },
  { name: 'United Arab Emirates', iso2: 'ae', dialCode: '+971', minLength: 9, maxLength: 9 },
  { name: 'United Kingdom', iso2: 'gb', dialCode: '+44', minLength: 10, maxLength: 10 },
  { name: 'Saudi Arabia', iso2: 'sa', dialCode: '+966', minLength: 9, maxLength: 9 },
  { name: 'Singapore', iso2: 'sg', dialCode: '+65', minLength: 8, maxLength: 8 },
  { name: 'Australia', iso2: 'au', dialCode: '+61', minLength: 9, maxLength: 9 },
  { name: 'Canada', iso2: 'ca', dialCode: '+1', minLength: 10, maxLength: 10 },
  { name: 'Germany', iso2: 'de', dialCode: '+49', minLength: 10, maxLength: 11 },
  { name: 'France', iso2: 'fr', dialCode: '+33', minLength: 9, maxLength: 9 },
  { name: 'Italy', iso2: 'it', dialCode: '+39', minLength: 9, maxLength: 10 },
  { name: 'Spain', iso2: 'es', dialCode: '+34', minLength: 9, maxLength: 9 },
  { name: 'Netherlands', iso2: 'nl', dialCode: '+31', minLength: 9, maxLength: 9 },
  { name: 'Belgium', iso2: 'be', dialCode: '+32', minLength: 9, maxLength: 9 },
  { name: 'Switzerland', iso2: 'ch', dialCode: '+41', minLength: 9, maxLength: 9 },
  { name: 'Sweden', iso2: 'se', dialCode: '+46', minLength: 9, maxLength: 9 },
  { name: 'Norway', iso2: 'no', dialCode: '+47', minLength: 8, maxLength: 8 },
  { name: 'Denmark', iso2: 'dk', dialCode: '+45', minLength: 8, maxLength: 8 },
  { name: 'Finland', iso2: 'fi', dialCode: '+358', minLength: 9, maxLength: 10 },
  { name: 'Ireland', iso2: 'ie', dialCode: '+353', minLength: 9, maxLength: 9 },
  { name: 'Portugal', iso2: 'pt', dialCode: '+351', minLength: 9, maxLength: 9 },
  { name: 'Poland', iso2: 'pl', dialCode: '+48', minLength: 9, maxLength: 9 },
  { name: 'Austria', iso2: 'at', dialCode: '+43', minLength: 10, maxLength: 11 },
  { name: 'Russia', iso2: 'ru', dialCode: '+7', minLength: 10, maxLength: 10 },
  { name: 'Turkey', iso2: 'tr', dialCode: '+90', minLength: 10, maxLength: 10 },
  { name: 'Japan', iso2: 'jp', dialCode: '+81', minLength: 10, maxLength: 10 },
  { name: 'South Korea', iso2: 'kr', dialCode: '+82', minLength: 9, maxLength: 10 },
  { name: 'China', iso2: 'cn', dialCode: '+86', minLength: 11, maxLength: 11 },
  { name: 'Hong Kong', iso2: 'hk', dialCode: '+852', minLength: 8, maxLength: 8 },
  { name: 'Taiwan', iso2: 'tw', dialCode: '+886', minLength: 9, maxLength: 9 },
  { name: 'Malaysia', iso2: 'my', dialCode: '+60', minLength: 9, maxLength: 10 },
  { name: 'Indonesia', iso2: 'id', dialCode: '+62', minLength: 9, maxLength: 12 },
  { name: 'Thailand', iso2: 'th', dialCode: '+66', minLength: 9, maxLength: 9 },
  { name: 'Vietnam', iso2: 'vn', dialCode: '+84', minLength: 9, maxLength: 10 },
  { name: 'Philippines', iso2: 'ph', dialCode: '+63', minLength: 10, maxLength: 10 },
  { name: 'Pakistan', iso2: 'pk', dialCode: '+92', minLength: 10, maxLength: 10 },
  { name: 'Bangladesh', iso2: 'bd', dialCode: '+880', minLength: 10, maxLength: 10 },
  { name: 'Sri Lanka', iso2: 'lk', dialCode: '+94', minLength: 9, maxLength: 9 },
  { name: 'Nepal', iso2: 'np', dialCode: '+977', minLength: 10, maxLength: 10 },
  { name: 'Qatar', iso2: 'qa', dialCode: '+974', minLength: 8, maxLength: 8 },
  { name: 'Kuwait', iso2: 'kw', dialCode: '+965', minLength: 8, maxLength: 8 },
  { name: 'Bahrain', iso2: 'bh', dialCode: '+973', minLength: 8, maxLength: 8 },
  { name: 'Oman', iso2: 'om', dialCode: '+968', minLength: 8, maxLength: 8 },
  { name: 'Egypt', iso2: 'eg', dialCode: '+20', minLength: 10, maxLength: 10 },
  { name: 'South Africa', iso2: 'za', dialCode: '+27', minLength: 9, maxLength: 9 },
  { name: 'Nigeria', iso2: 'ng', dialCode: '+234', minLength: 10, maxLength: 10 },
  { name: 'Kenya', iso2: 'ke', dialCode: '+254', minLength: 9, maxLength: 9 },
  { name: 'Ghana', iso2: 'gh', dialCode: '+233', minLength: 9, maxLength: 9 },
  { name: 'Brazil', iso2: 'br', dialCode: '+55', minLength: 10, maxLength: 11 },
  { name: 'Mexico', iso2: 'mx', dialCode: '+52', minLength: 10, maxLength: 10 },
  { name: 'Argentina', iso2: 'ar', dialCode: '+54', minLength: 10, maxLength: 10 },
  { name: 'Chile', iso2: 'cl', dialCode: '+56', minLength: 9, maxLength: 9 },
  { name: 'Colombia', iso2: 'co', dialCode: '+57', minLength: 10, maxLength: 10 },
  { name: 'New Zealand', iso2: 'nz', dialCode: '+64', minLength: 8, maxLength: 10 },
  { name: 'Israel', iso2: 'il', dialCode: '+972', minLength: 9, maxLength: 9 }
];
