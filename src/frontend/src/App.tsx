import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ProfileSetupModal from "./components/ProfileSetupModal";
import EquipmentPage from "./pages/EquipmentPage";
import HomePage from "./pages/HomePage";
import PlantGuidePage from "./pages/PlantGuidePage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import ProjectsPage from "./pages/ProjectsPage";

const queryClient = new QueryClient();

const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <Toaster richColors position="top-right" />
      <ProfileSetupModal />
    </div>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const guideRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/guia",
  component: PlantGuidePage,
});

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projetos",
  component: ProjectsPage,
});

const projectDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projetos/$id",
  component: ProjectDetailPage,
});

const equipmentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/equipamentos",
  component: EquipmentPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  guideRoute,
  projectsRoute,
  projectDetailRoute,
  equipmentRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
