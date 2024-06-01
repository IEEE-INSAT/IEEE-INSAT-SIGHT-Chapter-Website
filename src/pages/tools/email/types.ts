export interface TemplateProps {
  children: React.ReactNode;
  sender: EmailSenderProps | null;
  preview: string;
  title: string;
  preTitle: string;
}

export interface EmailSenderProps {
  fullName: string;
  email: string;
  contactNumber: string;
  position: string;
  img: string;
}
