import { fireEvent, render, screen } from "@testing-library/react";
import { onAuthStateChanged } from "firebase/auth";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import BookPage from "./BookPage";
import { getLibraryBooks } from "../../utils/libraryBooks";

jest.mock("firebase/auth", () => ({
  onAuthStateChanged: jest.fn(),
}));

jest.mock("../../firebase/firebase", () => ({
  auth: { currentUser: null },
}));

jest.mock("../../components/Auth/Auth", () => {
  const React = jest.requireActual("react");
  return ({ isOpen, onSuccess }) =>
    isOpen
      ? React.createElement(
          "button",
          { type: "button", onClick: onSuccess },
          "Complete login",
        )
      : null;
});

const originalFetch = global.fetch;

beforeEach(() => {
  window.localStorage.clear();
  onAuthStateChanged.mockImplementation((auth, callback) => {
    callback(globalThis.bookPageTestUser ?? null);
    return jest.fn();
  });
  global.fetch = jest.fn().mockResolvedValue({
    json: jest.fn().mockResolvedValue({
      title: "The Lean Startup",
      author: "Eric Ries",
      subTitle: "How to Build a Business",
      averageRating: 4.5,
      totalRating: 100,
      duration: "5 hours",
      type: "Audio",
      keyIdeas: 10,
      tags: [],
      bookDescription: "A book description.",
      authorDescription: "An author description.",
      imageLink: "cover.jpg",
    }),
  });
});

afterEach(() => {
  global.fetch = originalFetch;
  delete globalThis.bookPageTestUser;
  jest.clearAllMocks();
});

test("requires login before listening and continues to the selected book after login", async () => {
  render(
    <MemoryRouter initialEntries={["/book/book-1"]}>
      <Routes>
        <Route path="/book/:id" element={<BookPage />} />
        <Route path="/player/:id" element={<div>Selected book player</div>} />
      </Routes>
    </MemoryRouter>,
  );

  fireEvent.click(await screen.findByRole("button", { name: "Listen" }));

  expect(screen.getByRole("button", { name: "Complete login" })).toBeInTheDocument();
  expect(screen.queryByText("Selected book player")).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Complete login" }));

  expect(await screen.findByText("Selected book player")).toBeInTheDocument();
});

test("adds and removes a book from My Library using the bookmark button", async () => {
  render(
    <MemoryRouter initialEntries={["/book/book-1"]}>
      <Routes>
        <Route path="/book/:id" element={<BookPage />} />
      </Routes>
    </MemoryRouter>,
  );

  const addButton = await screen.findByRole("button", {
    name: "Add title to My Library",
  });

  fireEvent.click(addButton);

  const removeButton = screen.getByRole("button", {
    name: "Remove from My Library",
  });
  expect(removeButton).toHaveAttribute("aria-pressed", "true");
  expect(getLibraryBooks()).toHaveLength(1);

  fireEvent.click(removeButton);

  expect(
    screen.getByRole("button", { name: "Add title to My Library" }),
  ).toHaveAttribute("aria-pressed", "false");
  expect(getLibraryBooks()).toHaveLength(0);
});
