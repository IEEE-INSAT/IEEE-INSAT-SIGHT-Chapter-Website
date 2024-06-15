import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { formatAndCopy } from "./utils";
import { useRender } from "./hooks";
import { PreviewContainer } from "./components/PreviewLayout";
import { SenderInput } from "./components/sender";
import { useEmail } from "./hooks";
import { Template } from "./templates/template";
const EmailTemplate = () => {
  const { sender, preview, preTitle, title, template } = useEmail();
  console.log(preTitle, title);
  const data = useRender(
    <Template
      template={template.template}
      preTitle={preTitle.preTitle}
      title={title.title}
      sender={
        sender.sender || {
          email: "",
          fullName: "",
          img: "",
          position: "",
          contactNumber: "",
        }
      }
      preview={preview.preview}
      // children={<ReadOnlyRender />}
    />
  );
  return (
    <div className="flex items-center justify-center flex-row gap-14 w-full flex-wrap">
      <SenderInput
        setTemplate={template.setTemplate}
        setPreview={preview.setPreview}
        setSender={sender.setSender}
        setPreTitle={preTitle.setPreTitle}
        setTitle={title.setTitle}
        button={
          <button
            onClick={() => formatAndCopy(data)}
            type="button"
            className="py-3 px-4 inline-flex items-center gap-x-2 text-sm font-semibold rounded-lg border border-transparent bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:pointer-events-none"
          >
            Copy to clipboard
          </button>
        }
      />

      <div className="w-full">
        <PreviewContainer data={data} />
      </div>
    </div>
  );
};

export { EmailTemplate as Component };

export function ErrorBoundary() {
  let error = useRouteError();
  return isRouteErrorResponse(error) ? (
    <h1>
      {error.status} {error.statusText}
    </h1>
  ) : (
    <h1>{JSON.stringify(error)}</h1>
  );
}
