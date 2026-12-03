import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import FormInput from "../components/FormInput";

describe("FormInput component", () => {
  it("renders an accessible email field", () => {
    render(
      <FormInput
        label="Email Address"
        id="email"
        type="email"
        required
      />
    );

    expect(
      screen.getByLabelText("Email Address")
    ).toBeInTheDocument();
  });

  it("validates a required field", () => {
    render(
      <FormInput
        label="Email"
        id="email"
        type="email"
        required
      />
    );

    expect(screen.getByLabelText("Email")).toBeRequired();
    expect(screen.getByLabelText("Email")).toBeInvalid();
  });

  it("accepts user input", async () => {
    const user = userEvent.setup();

    render(
      <FormInput label="Email" id="email" type="email" />
    );

    await user.type(
      screen.getByLabelText("Email"),
      "demo@example.com"
    );

    expect(screen.getByLabelText("Email"))
      .toHaveValue("demo@example.com");
  });

  it("renders a password field securely", () => {
    render(
      <FormInput
        label="Password"
        id="password"
        type="password"
      />
    );

    expect(screen.getByLabelText("Password"))
      .toHaveAttribute("type", "password");
  });

  it("supports keyboard navigation", async () => {
    const user = userEvent.setup();

    render(<FormInput label="Email" id="email" />);

    await user.tab();

    expect(screen.getByLabelText("Email")).toHaveFocus();
  });

  it("calls the change handler", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();

    render(
      <FormInput
        label="Email"
        id="email"
        onChange={handleChange}
      />
    );

    await user.type(screen.getByLabelText("Email"), "a");

    expect(handleChange).toHaveBeenCalled();
  });
});
