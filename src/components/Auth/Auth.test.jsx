import { fireEvent, render, screen } from "@testing-library/react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Auth from "./Auth";

jest.mock("firebase/auth", () => ({
  signInWithEmailAndPassword: jest.fn(),
}));

jest.mock("../../firebase/firebase", () => ({
  auth: {},
}));

test("navigates to For You after a successful email login", async () => {
  signInWithEmailAndPassword.mockResolvedValue({});
  const onClose = jest.fn();

  render(
    <MemoryRouter initialEntries={["/settings"]}>
      <Routes>
        <Route
          path="/settings"
          element={<Auth isOpen onClose={onClose} />}
        />
        <Route path="/for-you" element={<div>For You page</div>} />
      </Routes>
    </MemoryRouter>,
  );

  fireEvent.change(screen.getByPlaceholderText("Email Address"), {
    target: { value: "reader@example.com" },
  });
  fireEvent.change(screen.getByPlaceholderText("Password"), {
    target: { value: "password123" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Login" }));

  expect(await screen.findByText("For You page")).toBeInTheDocument();
  expect(onClose).toHaveBeenCalled();
});
