import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ForYou from "./ForYou";

jest.mock("firebase/auth", () => ({
  onAuthStateChanged: jest.fn(),
  signOut: jest.fn(),
}));

jest.mock("../../firebase/firebase", () => ({
  auth: { currentUser: null },
}));

jest.mock("../../components/Auth/Auth", () => ({ isOpen }) =>
  isOpen ? "Auth modal" : null,
);

const originalFetch = global.fetch;
let authStateListener;

beforeEach(() => {
  global.fetch = jest.fn().mockResolvedValue({
    json: jest.fn().mockResolvedValue([]),
  });
  globalThis.forYouTestUser = { uid: "reader-1" };
  onAuthStateChanged.mockImplementation((auth, callback) => {
    authStateListener = callback;
    callback(globalThis.forYouTestUser);
    return jest.fn();
  });
  signOut.mockImplementation(async () => {
    authStateListener(null);
  });
});

afterEach(() => {
  global.fetch = originalFetch;
  delete globalThis.forYouTestUser;
  jest.clearAllMocks();
});

test("stays on For You after logout and opens Auth when Login is clicked", async () => {
  render(
    <MemoryRouter initialEntries={["/for-you"]}>
      <Routes>
        <Route
          path="/for-you"
          element={
            <>
              <ForYou />
              <div>For You page</div>
            </>
          }
        />
        <Route path="*" element={<div>Different page</div>} />
      </Routes>
    </MemoryRouter>,
  );

  fireEvent.click(await screen.findByRole("button", { name: "Logout" }));

  const loginButton = await screen.findByRole("button", { name: "Login" });
  expect(screen.getByText("For You page")).toBeInTheDocument();
  expect(screen.queryByText("Different page")).not.toBeInTheDocument();

  fireEvent.click(loginButton);

  await waitFor(() => {
    expect(screen.getByText("Auth modal")).toBeInTheDocument();
  });
});

test("opens the mobile navigation dialog and closes it with Escape", async () => {
  render(
    <MemoryRouter initialEntries={["/for-you"]}>
      <Routes>
        <Route path="/for-you" element={<ForYou />} />
      </Routes>
    </MemoryRouter>,
  );

  fireEvent.click(screen.getByRole("button", { name: "Open navigation menu" }));

  expect(
    screen.getByRole("dialog", { name: "Navigation menu" }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Settings" })).toBeInTheDocument();

  fireEvent.keyDown(document, { key: "Escape" });

  expect(screen.queryByRole("dialog", { name: "Navigation menu" })).toBeNull();
});
