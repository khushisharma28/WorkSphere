import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import Login from "../app/login/page";

const { push } = vi.hoisted(() => ({
  push: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

beforeEach(() => {
  vi.clearAllMocks();
  sessionStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

async function submitLogin() {
  const user = userEvent.setup();

  await user.type(
    screen.getByLabelText("Email Address"),
    "owner@example.com"
  );

  await user.type(
    screen.getByLabelText("Password"),
    "TestPassword123"
  );

  await user.click(
    screen.getByRole("button", { name: "Sign In" })
  );
}

describe("Login page", () => {
  it("renders login form", () => {
    render(<Login />);

    expect(screen.getByLabelText("Email Address"))
      .toBeInTheDocument();

    expect(screen.getByLabelText("Password"))
      .toBeInTheDocument();
  });

  it("redirects owner after successful login", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        token: "mock-test-token",
        user: {
          id: 1,
          name: "Demo Owner",
          email: "owner@example.com",
          memberships: [{
            organization_id: 1,
            role: "organization_owner",
          }],
        },
      }),
    }));

    render(<Login />);
    await submitLogin();

    expect(push).toHaveBeenCalledWith("/organization-owner");
    expect(sessionStorage.getItem("token"))
      .toBe("mock-test-token");
  });

  it("displays incorrect password error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({
        message: "Invalid credentials",
      }),
    }));

    render(<Login />);
    await submitLogin();

    expect(await screen.findByRole("alert"))
      .toHaveTextContent("Invalid credentials");

    expect(push).not.toHaveBeenCalled();
  });

  it("handles backend connection failure", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(
      new Error("Network error")
    ));

    render(<Login />);
    await submitLogin();

    expect(await screen.findByRole("alert"))
      .toHaveTextContent("Unable to connect to backend server");
  });

  it("prevents empty form submission", async () => {
    const mockFetch = vi.fn();
    vi.stubGlobal("fetch", mockFetch);

    render(<Login />);

    const user = userEvent.setup();

    await user.click(
      screen.getByRole("button", { name: "Sign In" })
    );

    expect(mockFetch).not.toHaveBeenCalled();
  });
});
