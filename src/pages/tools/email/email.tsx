import { useState, useEffect } from 'react';
import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { formatAndCopy } from './utils';
import { useRender } from './hooks';
import { PreviewContainer } from './components/PreviewLayout';
import { useEmail } from './hooks';
import { Template } from './templates/template';
import { Check, Copy, Loader2 } from 'lucide-react';
import { SenderInput } from './components/sender';

const EmailTemplate = () => {
  const [copied, setCopied] = useState(false);
  const { sender, preview, preTitle, title, template } = useEmail();
  const [key, setKey] = useState(0);

  const defaultSender = {
    email: '',
    fullName: '',
    img: '',
    position: '',
    contactNumber: '',
  };

  const emailTemplate = (
    <Template
      key={key}
      template={template.template}
      preTitle={preTitle.preTitle}
      title={title.title}
      sender={sender.sender || defaultSender}
      preview={preview.preview}
    />
  );

  const { rendered, isLoading, error } = useRender(emailTemplate);

  useEffect(() => {
    setKey(prevKey => prevKey + 1);
  }, [template.template, sender.sender, preTitle.preTitle, title.title, preview.preview]);

  const handleCopy = async () => {
    if (isLoading || error) return;

    const success = await formatAndCopy(rendered);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row items-start justify-center gap-8 w-full p-4">
      <div className="w-full lg:w-1/2 lg:sticky lg:top-4">
        <SenderInput
          setTemplate={template.setTemplate}
          setPreview={preview.setPreview}
          setSender={sender.setSender}
          setPreTitle={preTitle.setPreTitle}
          setTitle={title.setTitle}
          button={
            <button
              onClick={handleCopy}
              type="button"
              className="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none transition-colors duration-300"
              disabled={isLoading || !!error}
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  Copied!
                </>
              ) : isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Rendering...
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy to clipboard
                </>
              )}
            </button>
          }
        />
      </div>

      <div className="w-full lg:w-1/2 mt-8 lg:mt-0">
        <PreviewContainer data={rendered} isLoading={isLoading} error={error} />
      </div>
    </div>
  );
};

export { EmailTemplate as Component };

export function ErrorBoundary() {
  const error = useRouteError();
  return isRouteErrorResponse(error) ? (
    <h1>
      {error.status} {error.statusText}
    </h1>
  ) : (
    <h1>{JSON.stringify(error)}</h1>
  );
}
