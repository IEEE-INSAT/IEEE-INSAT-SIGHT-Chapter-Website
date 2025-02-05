import { ChangeEvent, JSX, useEffect, useState } from "react";
import { EmailSenderProps } from "./types";
import { render } from "@react-email/render";
import { toDataUri } from "./utils";
import { TemplatesNames } from "./templates/template";

export const useEmail = () => {
  const [sender, setSender] = useState<EmailSenderProps | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [title, setTitle] = useState<string | null>(null);
  const [preTitle, setPreTitle] = useState<string | null>(null);
  const [template, setTemplate] = useState<TemplatesNames>(TemplatesNames.insat);
  
  return {
    sender: {
      setSender,
      sender,
    },
    title: {
      setTitle,
      title,
    },
    preTitle: {
      setPreTitle,
      preTitle,
    },
    preview: {
      setPreview,
      preview,
    },
    template: {
      setTemplate,
      template
    }
  };
};

export function useFileUri(initialValue: string) {
  const [image, setImage] = useState<string>(initialValue);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const uploadImage = async (e: ChangeEvent<HTMLInputElement>) => {
    setIsUploading(true);
    const uri = URL.createObjectURL(e.target.files![0]);
    const data = await toDataUri(uri);
    setImage(data);
    setIsUploading(false);
  };

  return { image, uploadImage, isUploading };
}

export function useRender(HTML: JSX.Element) {
  const [rendered, setRendered] = useState<string>("");

  useEffect(() => {
    const renderHTML = async () => {
      try {
        const result = await render(HTML, {});
        setRendered(result);
      } catch (error) {
        setRendered('');
      }
    };

    renderHTML();
  }, [HTML]);

  return rendered;
}