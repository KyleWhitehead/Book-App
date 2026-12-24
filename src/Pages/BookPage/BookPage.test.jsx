import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import BookPage from "./BookPage";
import { getLibraryBooks } from "../../utils/libraryBooks";

const originalFetch = global.fetch;

beforeEach(() => {
  window.localStorage.clear();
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
