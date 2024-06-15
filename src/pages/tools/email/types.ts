export interface TemplateProps {
  sender: EmailSenderProps | null;
  preview?: string | null;
  title?: string | null;
  preTitle?: string | null;
}

export interface EmailSenderProps {
  fullName: string;
  email: string;
  contactNumber: string;
  position: string;
  img: string;
}




