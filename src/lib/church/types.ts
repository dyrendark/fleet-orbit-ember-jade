export type Service = {
  id: string;
  date: string;
  time: string;
  title: string;
  saints: string;
  clergy: string;
  notes: string;
  sort: number;
};

export type NewsItem = {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
  cover: string;
};

export type GalleryItem = {
  id: string;
  src: string;
  caption: string;
  credit: string;
  sort: number;
};

export type ClergyPerson = {
  id: string;
  name: string;
  rank: string;
  bio: string;
};

export type Contacts = {
  phone: string;
  email: string;
  address: string;
  hours: string;
  metro: string;
  howTo: string;
  note: string;
};

export type SiteContent = {
  greetingTitle: string;
  greeting: string;
  history: string;
  historyLead: string;
  shrines: string;
  clergy: ClergyPerson[];
  contacts: Contacts;
};

export type DayGroup = {
  date: string;
  saints: string;
  services: Service[];
};

export type ParsedService = Omit<Service, "id" | "sort">;
