import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import {
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import Auth from "./Auth";

jest.mock("firebase/auth", () => ({
  GoogleAuthProvider: jest.fn(() => ({})),
  signInWithEmailAndPassword: jest.fn(),
  signInWithPopup: jest.fn(),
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

test("navigates to For You after a successful Google login", async () => {
  signInWithPopup.mockResolvedValue({});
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

  fireEvent.click(screen.getByRole("button", { name: "Login with Google" }));

  expect(await screen.findByText("For You page")).toBeInTheDocument();
  expect(signInWithPopup).toHaveBeenCalledWith({}, expect.any(Object));
  expect(GoogleAuthProvider).toHaveBeenCalled();
  expect(onClose).toHaveBeenCalled();
});

test("calls onSuccess instead of navigating to For You when provided", async () => {
  signInWithEmailAndPassword.mockResolvedValue({});
  const onClose = jest.fn();
  const onSuccess = jest.fn();

  render(
    <MemoryRouter initialEntries={["/book/book-1"]}>
      <Routes>
        <Route
          path="/book/:id"
          element={
            <Auth isOpen onClose={onClose} onSuccess={onSuccess} />
          }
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

  await waitFor(() => expect(onSuccess).toHaveBeenCalled());
  expect(onClose).toHaveBeenCalled();
  expect(screen.queryByText("For You page")).not.toBeInTheDocument();
});
