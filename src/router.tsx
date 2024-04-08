import {
  RouteObject,
  RouterProvider,
  createHashRouter,
} from "react-router-dom";
import { routes } from "./routes";

const router = createHashRouter(routes as RouteObject[]);

export const Router = () => <RouterProvider router={router} />;
