import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, Redirect } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ConsentProvider, useConsent } from "./contexts/ConsentContext";
import MobileFrame from "./components/MobileFrame";
import BottomNav from "./components/BottomNav";
import Onboarding from "./pages/Onboarding";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import History from "./pages/History";
import SettingsPage from "./pages/Settings";
import ConnectedApps from "./pages/ConnectedApps";

function Router() {
  const { hasCompletedOnboarding } = useConsent();

  if (!hasCompletedOnboarding) {
    return (
      <MobileFrame>
        <Onboarding />
      </MobileFrame>
    );
  }

  return (
    <MobileFrame>
      <div className="h-full flex flex-col">
        <div className="flex-1 overflow-y-auto pb-20">
          <Switch>
            <Route path="/" component={() => <Redirect to="/home" />} />
            <Route path="/home" component={Home} />
            <Route path="/privacy" component={Privacy} />
            <Route path="/history" component={History} />
            <Route path="/settings" component={SettingsPage} />
            <Route path="/apps" component={ConnectedApps} />
            <Route path="/404" component={NotFound} />
            <Route component={NotFound} />
          </Switch>
        </div>
        <BottomNav />
      </div>
    </MobileFrame>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <ConsentProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ConsentProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
