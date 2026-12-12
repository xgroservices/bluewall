export const services = [
  "Marine & Maritime Solutions",
  "Industrial Solutions & Manufacturing",
  "Engineering Inspection & Quality Control",
  "Marine & Industrial Inspection",
  "Engineering & Technical Services",
  "Global Procurement & Sourcing",
  "Marine Equipment & Ship Supplies",
  "Industrial Materials",
  "Project Management",
  "International Trading & Distribution"
];
export function slug(value: string): string { return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
