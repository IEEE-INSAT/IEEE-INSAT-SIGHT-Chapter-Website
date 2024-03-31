import { RouterProvider, createHashRouter } from "react-router-dom";
import { routes } from "./routes";

const router = createHashRouter([routes]);

export const Router = () => <RouterProvider router={router} />;
