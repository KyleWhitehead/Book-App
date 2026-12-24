import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { MemoryRouter } from "react-router-dom";
import Library from "./Library";
import { addBookToLibrary } from "../../utils/libraryBooks";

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
  window.localStorage.clear();
  globalThis.libraryTestUser = null;
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: jest.fn().mockResolvedValue({}),
  });
  onAuthStateChanged.mockImplementation((auth, callback) => {
    authStateListener = callback;
    callback(globalThis.libraryTestUser);
    return jest.fn();
  });
  signOut.mockImplementation(async () => {
    authStateListener(null);
  });
});

afterEach(() => {
  global.fetch = originalFetch;
  delete globalThis.libraryTestUser;
  jest.clearAllMocks();
});

test("renders saved books and their details in My Library", async () => {
  addBookToLibrary({
    id: "book-1",
    title: "How to Talk to Anyone",
    author: "Leil Lowndes",
    subTitle: "92 Little Tricks for Big Success in Relationships",
    imageLink: "book-cover.jpg",
    duration: "03:22",
    averageRating: 4.6,
  });

  render(
    <MemoryRouter>
      <Library />
    </MemoryRouter>,
  );

  expect(screen.getByText("Saved Books")).toBeInTheDocument();
  expect(screen.getByText("1 item")).toBeInTheDocument();
  expect(screen.getByText("How to Talk to Anyone")).toBeInTheDocument();
  expect(
    screen.getByText("92 Little Tricks for Big Success in Relationships"),
  ).toBeInTheDocument();
  expect(screen.getByText("03:22")).toBeInTheDocument();
  expect(screen.getByText("4.6")).toBeInTheDocument();

  await waitFor(() => {
    expect(screen.queryByText("Loading recommended books...")).not.toBeInTheDocument();
  });
});

test("shows Logout for signed-in users and lets them log out from My Library", async () => {
  globalThis.libraryTestUser = { uid: "reader-1" };

  render(
    <MemoryRouter>
      <Library />
    </MemoryRouter>,
  );

  fireEvent.click(await screen.findByRole("button", { name: "Logout" }));

  expect(signOut).toHaveBeenCalled();
  fireEvent.click(await screen.findByRole("button", { name: "Login" }));
  expect(screen.getByText("Auth modal")).toBeInTheDocument();
});
