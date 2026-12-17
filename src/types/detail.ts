export interface DetailSection {
  heading: string;
  body: string | string[];
}

export interface DetailLink {
  label: string;
  href: string;
}

export interface DetailView {
  title: string;
  summary: string;
  sections: DetailSection[];
  tags: string[];
  links: DetailLink[];
}
