import { render, screen, waitFor } from "@testing-library/react";
import Library from "./Library";
import { addBookToLibrary } from "../../utils/libraryBooks";

const originalFetch = global.fetch;

beforeEach(() => {
  window.localStorage.clear();
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: jest.fn().mockResolvedValue({}),
  });
});

afterEach(() => {
  global.fetch = originalFetch;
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

  render(<Library />);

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
