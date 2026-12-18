import { render, screen } from "@testing-library/react";
import { onAuthStateChanged } from "firebase/auth";
import Settings from "./Settings";

jest.mock("firebase/auth", () => ({
  onAuthStateChanged: jest.fn(),
}));

jest.mock("../../firebase/firebase", () => ({
  auth: { currentUser: null },
}));

jest.mock("../../components/Auth/Auth.jsx", () => () => null);

describe("Settings subscription plan", () => {
  beforeEach(() => {
    onAuthStateChanged.mockImplementation((auth, callback) => {
      callback(globalThis.settingsTestUser);
      return jest.fn();
    });
  });

  afterEach(() => {
    delete globalThis.settingsTestUser;
  });

  test.each([
    ["Basic", true],
    ["premium", false],
    ["premium-plus", false],
  ])("shows the upgrade option for %s plans only", (subscriptionPlan, canUpgrade) => {
    globalThis.settingsTestUser = {
      subscriptionPlan,
      email: "reader@example.com",
    };

    render(<Settings />);

    expect(screen.getByText(subscriptionPlan)).toBeInTheDocument();

    if (canUpgrade) {
      expect(
        screen.getByRole("button", { name: "Upgrade To Premium" }),
      ).toBeInTheDocument();
    } else {
      expect(
        screen.queryByRole("button", { name: "Upgrade To Premium" }),
      ).not.toBeInTheDocument();
    }
  });
});
