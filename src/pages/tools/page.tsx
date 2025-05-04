import { isRouteErrorResponse, useRouteError } from 'react-router-dom';
import { Item } from '../landing/components/Masonry';
import { Mail } from 'lucide-react';

const ToolsPage = () => {
  return (
    <div className="flex justify-center items-center mb-14">
      <div className="w-fit max-w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <Item
          title="Email Templates"
          subtitle="Use our official email templates"
          to="email"
          className={({ isActive }) => (isActive ? 'brightness-125' : '')}
          icon={<Mail className="w-5 h-5 text-blue-500" />}
        />
      </div>
    </div>
  );
};

export { ToolsPage };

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
