import { type ChangeEvent, type JSX, useEffect, useState, useRef } from 'react';
import type { EmailSenderProps } from './types';
import { toDataUri } from './utils';
import { TemplatesNames } from './templates/template';
import * as ReactDOMServer from 'react-dom/server';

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
      template,
    },
  };
};

export function useFileUri(initialValue: string) {
  const [image, setImage] = useState<string>(initialValue);
  const [isUploading, setIsUploading] = useState<boolean>(false);

  const uploadImage = async (e: ChangeEvent<HTMLInputElement>) => {
    setIsUploading(true);
    if (e.target.files && e.target.files.length > 0) {
      const uri = URL.createObjectURL(e.target.files[0]);
      const data = await toDataUri(uri);
      setImage(data);
    }
    setIsUploading(false);
  };

  return { image, uploadImage, isUploading };
}

function renderToStaticMarkup(element: JSX.Element): string {
  try {
    return ReactDOMServer.renderToStaticMarkup(element);
  } catch {
    return '<div>Error rendering template</div>';
  }
}

export function useRender(element: JSX.Element) {
  const [rendered, setRendered] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const isMounted = useRef(true);
  const isRendering = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    if (isRendering.current) return;

    const renderEmail = () => {
      try {
        isRendering.current = true;
        setIsLoading(true);
        setError(null);

        const html = renderToStaticMarkup(element);
        const doctype = '<!DOCTYPE html>';

        if (isMounted.current) {
          setRendered(`${doctype}\n${html}`);
          setIsLoading(false);
        }
      } catch (err) {
        if (isMounted.current) {
          setError(
            'Error rendering template: ' + (err instanceof Error ? err.message : String(err)),
          );
          setRendered(
            '<div>Error rendering email template. Please check your inputs and try again.</div>',
          );
          setIsLoading(false);
        }
      } finally {
        isRendering.current = false;
      }
    };

    const timerId = setTimeout(renderEmail, 100);

    return () => {
      clearTimeout(timerId);
      isMounted.current = false;
    };
  }, [element]);

  return { rendered, isLoading, error };
}
