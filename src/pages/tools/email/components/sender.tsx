import {
  type Dispatch,
  type ReactNode,
  type SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react';
import type { EmailSenderProps } from '../types';
import { useFileUri } from '../hooks';
import { cn } from '@/utils/cn';
import { useLocalStorage } from 'usehooks-ts';
import { TemplatesNames } from '../templates/template';

export const SenderInput = ({
  setTemplate,
  setSender,
  setPreview,
  setTitle,
  setPreTitle,
  button,
}: {
  setTemplate: Dispatch<SetStateAction<TemplatesNames>>;
  setSender: Dispatch<SetStateAction<EmailSenderProps | null>>;
  setPreview: Dispatch<SetStateAction<string | null>>;
  setTitle: Dispatch<SetStateAction<string | null>>;
  setPreTitle: Dispatch<SetStateAction<string | null>>;
  button: ReactNode;
}) => {
  const [value, setValue] = useLocalStorage<EmailSenderProps>('sender', {
    fullName: '',
    email: '',
    contactNumber: '',
    position: '',
    img: '',
  });

  const [template, setTemplateHook] = useState<TemplatesNames>(TemplatesNames.insat);
  const [fullName, setFullName] = useState(value.fullName);
  const [email, setEmail] = useState(value.email);
  const [contactNumber, setContactNumber] = useState(value.contactNumber);
  const [preTitle, setPreTitleHook] = useState('');
  const [title, setTitleHook] = useState('');
  const [position, setPosition] = useState(value.position);
  const { image, uploadImage } = useFileUri(value.img);
  const [preview, setPreviewhook] = useState<string | null>(null);

  const apply = useCallback(() => {
    const sender = {
      fullName,
      email,
      contactNumber,
      position,
      img: image,
    };
    setSender(sender);
    setValue(sender);
    setPreview(preview);
    setTitle(title);
    setPreTitle(preTitle);
    setTemplate(template);
  }, [
    fullName,
    email,
    contactNumber,
    position,
    image,
    preview,
    title,
    preTitle,
    setSender,
    setValue,
    setPreview,
    setTitle,
    setPreTitle,
    setTemplate,
    template,
  ]);

  useEffect(() => {
    apply();
  }, [apply, template]);

  return (
    <div className="flex flex-col gap-4 max-w-xl">
      <div className="dark:text-slate-100 text-4xl font-semibold text-center">
        Email Information
      </div>

      <form className="bg-white dark:bg-slate-900 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        {/* Grid */}
        <div className="grid sm:grid-cols-12 gap-2 sm:gap-6">
          <div className="sm:col-span-3">
            <label
              htmlFor="template"
              className="inline-block text-sm text-gray-800 mt-2.5 dark:text-gray-200 font-medium"
            >
              Choose Template
            </label>
          </div>
          <div className="sm:col-span-9">
            <div className="relative">
              <select
                name="template"
                id="template"
                className="py-2 px-3 uppercase pe-11 block w-full border-gray-200 shadow-sm -mt-px -ms-px sm:mt-0 sm:first:ms-0 rounded-lg text-sm relative focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600"
                onChange={e => {
                  setTemplateHook(e.target.value as TemplatesNames);
                }}
                value={template}
              >
                {Object.keys(TemplatesNames).map(template => (
                  <option key={template} value={template} className="capitalize">
                    {template}
                  </option>
                ))}
              </select>
              <div className="absolute top-1/2 end-2.5 -translate-y-1/2">
                <svg
                  className="flex-shrink-0 size-4 text-gray-500"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m7 15 5 5 5-5"></path>
                  <path d="m7 9 5-5 5 5"></path>
                </svg>
              </div>
            </div>
          </div>

          <div className="sm:col-span-3">
            <label className="inline-block text-sm text-gray-800 mt-2.5 dark:text-gray-200 font-medium">
              Sender photo
            </label>
          </div>
          {/* End Col */}
          <div className="sm:col-span-9">
            <div className="flex items-center gap-5">
              <img
                className="inline-block object-cover size-16 rounded-full ring-2 ring-white dark:ring-gray-800"
                src={image || 'https://avatar.iran.liara.run/public/boy'}
                alt="Sender profile"
              />
              <div className="flex gap-x-2">
                <div>
                  <input
                    className={cn(
                      'block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400',
                      'py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm -mt-px -ms-px sm:mt-0 sm:first:ms-0 rounded-lg text-sm relative focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600',
                    )}
                    id="file_input"
                    type="file"
                    onChange={uploadImage}
                    accept="image/*"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* End Col */}

          <div className="sm:col-span-3">
            <label
              htmlFor="af-account-full-name"
              className="inline-block text-sm text-gray-800 mt-2.5 dark:text-gray-200 font-medium"
            >
              Full name
            </label>
          </div>
          {/* End Col */}
          <div className="sm:col-span-9">
            <div className="sm:flex">
              <input
                id="af-account-full-name"
                type="text"
                onChange={e => setFullName(e.target.value)}
                className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm -mt-px -ms-px sm:mt-0 sm:first:ms-0 rounded-lg text-sm relative focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600"
                placeholder="Your Full Name"
                value={fullName}
              />
            </div>
          </div>

          {/* End Col */}

          <div className="sm:col-span-3">
            <label
              htmlFor="af-account-position"
              className="inline-block text-sm text-gray-800 mt-2.5 dark:text-gray-200 font-medium"
            >
              Position
            </label>
          </div>
          {/* End Col */}
          <div className="sm:col-span-9">
            <div className="sm:flex">
              <input
                id="af-account-position"
                type="text"
                value={position}
                onChange={e => setPosition(e.target.value)}
                className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm -mt-px -ms-px sm:mt-0 sm:first:ms-0 rounded-lg text-sm relative focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600"
                placeholder="Event or Unit Position: Eg. Chairperson, Secretary,..."
              />
            </div>
          </div>
          {/* End Col */}

          <div className="sm:col-span-3">
            <label
              htmlFor="af-account-email"
              className="inline-block text-sm text-gray-800 mt-2.5 dark:text-gray-200 font-medium"
            >
              Email
            </label>
          </div>
          {/* End Col */}
          <div className="sm:col-span-9">
            <input
              id="af-account-email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm text-sm rounded-lg focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600"
              placeholder="your.email@example.com"
            />
          </div>

          <div className="sm:col-span-3">
            <div className="inline-block">
              <label
                htmlFor="af-account-phone"
                className="inline-block text-sm text-gray-800 mt-2.5 dark:text-gray-200 font-medium"
              >
                Phone
              </label>
            </div>
          </div>
          {/* End Col */}
          <div className="sm:col-span-9">
            <div className="sm:flex">
              <input
                onChange={e => setContactNumber(e.target.value)}
                id="af-account-phone"
                type="text"
                className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm -mt-px -ms-px sm:mt-0 sm:first:ms-0 rounded-lg text-sm relative focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600"
                placeholder="+1 (555) 000-0000"
                value={contactNumber}
              />
            </div>
          </div>

          <div className="sm:col-span-3">
            <div className="inline-block">
              <label
                htmlFor="PreTitle"
                className="inline-block text-sm text-gray-800 mt-2.5 dark:text-gray-200 font-medium"
              >
                Pre-Title
              </label>
            </div>
          </div>
          {/* End Col */}
          <div className="sm:col-span-9">
            <div className="sm:flex">
              <input
                onChange={e => setPreTitleHook(e.target.value)}
                id="PreTitle"
                type="text"
                className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm -mt-px -ms-px sm:mt-0 sm:first:ms-0 rounded-lg text-sm relative focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600"
                placeholder="The tagline before the title"
                value={preTitle}
              />
            </div>
          </div>

          <div className="sm:col-span-3">
            <div className="inline-block">
              <label
                htmlFor="Title"
                className="inline-block text-sm text-gray-800 mt-2.5 dark:text-gray-200 font-medium"
              >
                Title
              </label>
            </div>
          </div>
          {/* End Col */}
          <div className="sm:col-span-9">
            <div className="sm:flex">
              <input
                onChange={e => setTitleHook(e.target.value)}
                id="Title"
                type="text"
                className="py-2 px-3 pe-11 block w-full border-gray-200 shadow-sm -mt-px -ms-px sm:mt-0 sm:first:ms-0 rounded-lg text-sm relative focus:z-10 focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600"
                placeholder="Main email title"
                value={title}
              />
            </div>
          </div>

          <div className="sm:col-span-3">
            <label
              htmlFor="email-preview"
              className="inline-block text-sm text-gray-800 mt-2.5 dark:text-gray-200 font-medium"
            >
              Preview
            </label>
          </div>
          <div className="sm:col-span-9">
            <textarea
              id="email-preview"
              onChange={e => setPreviewhook(e.target.value)}
              className="py-2 px-3 block w-full border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-slate-900 dark:border-gray-700 dark:text-gray-400 dark:focus:ring-gray-600"
              rows={4}
              placeholder="Type your message preview here..."
              value={preview || ''}
            ></textarea>
          </div>
        </div>
        {/* End Grid */}
        <div className="mt-5 flex justify-center gap-4 gap-x-2">
          <button
            type="button"
            onClick={apply}
            className="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
          >
            Apply to Template
          </button>
          {button}
        </div>
      </form>
    </div>
  );
};
