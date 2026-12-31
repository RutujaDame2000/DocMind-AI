import { RouterProvider } from "react-router-dom";

import { router } from "./routes/AppRouter";
import QueryProvider from "./providers/query-provider";
import { Toaster } from "sonner";

export default function App() {
    return (
        <QueryProvider>
             <RouterProvider router={router} />

    <Toaster
        richColors
        position="top-right"
    />
        </QueryProvider>
    );
    
}