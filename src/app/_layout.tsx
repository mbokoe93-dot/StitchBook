import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { useColorScheme } from "@/hooks/use-color-scheme.web";
import AppProviders from "@/shared/context/AppProviders";

export default function RootLayout(): React.JSX.Element {
  const colorScheme = useColorScheme();
  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <AppProviders />
    </ThemeProvider>
  );
}