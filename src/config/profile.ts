export const SITE_URL = 'https://sabiralidev.com';

export const PROFILE = {
  name: 'Sabir Ali',
  alternateName: 'SabirAliDev',
  jobTitle: 'Full-Stack Engineer',
  location: 'Pakistan',
  website: SITE_URL,
  image: `${SITE_URL}/Sabir.png`,
  github: 'https://github.com/sabiralidev',
  linkedin: 'https://www.linkedin.com/in/sabiralidev/',
  substack: 'https://substack.com/@sabiralidev',
  devto: 'https://dev.to/sabiralidev',
  facebook: 'https://facebook.com/sabiralidev',
  instagram: 'https://www.instagram.com/sabiralidev/',
  upwork: 'https://www.upwork.com/freelancers/~01e51d9f3a8ef5e076',
  pinterest: 'https://www.pinterest.com/sabiralidev/',
  stackoverflow: 'https://stackoverflow.com/users/23653089/sabir-ali',
  email: 'sabirsheik12787@gmail.com',
} as const;

export const VERIFIED_SAME_AS = [
  PROFILE.github,
  PROFILE.linkedin,
  PROFILE.substack,
  PROFILE.devto,
  PROFILE.upwork,
  PROFILE.stackoverflow,
  PROFILE.pinterest,
  PROFILE.instagram,
  PROFILE.facebook,
] as const;
