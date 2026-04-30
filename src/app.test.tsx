import { render, screen } from "@testing-library/react";
import App from "./App";
import { ThemeProvider } from "@/components/theme-provider";

describe("App", () => {
  it("renders sidebar title", () => {
    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>
    );

    const sidebarTitle = screen.getByText(/windmill/i);

    expect(sidebarTitle).toBeInTheDocument();
  });

  it("renders the dashboard home page on the root route", () => {
    window.history.pushState({}, "Home", "/");

    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>
    );

    expect(screen.getByRole("heading", { name: /dashboard/i })).toBeInTheDocument();
    expect(screen.getByText(/total clients/i)).toBeInTheDocument();
  });

  it("renders the login page when the route is /login", () => {
    window.history.pushState({}, "Login", "/login");

    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>
    );

    expect(screen.getByRole("heading", { name: /login/i })).toBeInTheDocument();
    expect(screen.getByText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/jane doe/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /log in/i })).toBeInTheDocument();
  });

  it("renders the detail page when the route is /detail", () => {
    window.history.pushState({}, "Detail", "/detail");

    render(
      <ThemeProvider>
        <App />
      </ThemeProvider>
    );

    expect(screen.getByText(/nothing to see/i)).toBeInTheDocument();
  });
});