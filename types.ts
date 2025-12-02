export interface SocialLinkProps {
  name: string;
  icon: string;
  url: string;
}

export interface PortfolioItemProps {
  title: string;
  description: string;
  imageUrl: string;
}

export interface ProductItemProps {
  title: string;
  description: string;
  imageUrl: string;
  buttonText: string;
}

export interface AccordionItemProps {
  title: string;
  content: string;
  isOpen: boolean;
  onToggle: () => void;
}
