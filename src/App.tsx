import { AppProviders } from "./routes/app-providers";
import { AppRoutes } from "./routes/app-routes";

function App() {
  return (
    <AppProviders>
      <AppRoutes />
    </AppProviders>
  );
}

export default App;
