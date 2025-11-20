import { createBrowserRouter } from "react-router-dom";
import Aboutus from "./Aboutus";
import App from "./App";
import Register from "./Register";

const router = createBrowserRouter([
    { path: '', element: <App/> },
    { path: 'aboutus', element: <Aboutus/> },
    { path: 'register',  element: <Register /> }
]);

export default router;