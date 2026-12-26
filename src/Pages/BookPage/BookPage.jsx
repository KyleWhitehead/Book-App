import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faMagnifyingGlass,
  faHome,
  faBook,
  faPen,
  faSearch,
  faGear,
  faQuestionCircle,
  faSignIn,
  faStar,
  faClock,
  faMicrophone,
  faLightbulb,
  faBookOpen,
  faBookBookmark,
} from "@fortawesome/free-solid-svg-icons";

import logo from "../../assets/logo.png";
import useMobileSidebar from "../../hooks/useMobileSidebar";
import Auth from "../../components/Auth/Auth";
import { auth } from "../../firebase/firebase";
import {
  addBookToLibrary,
  getLibraryBooks,
  removeBookFromLibrary,
} from "../../utils/libraryBooks";
import "./BookPage.css";

const BookPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [isInLibrary, setIsInLibrary] = useState(false);
  const [libraryError, setLibraryError] = useState("");
  const [user, setUser] = useState(auth.currentUser);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [continueToPlayerOnAuth, setContinueToPlayerOnAuth] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");
  const {
    isOpen: isSidebarOpen,
    open: openSidebar,
    close: closeSidebar,
    sidebarRef,
  } = useMobileSidebar();

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`,
        );

        const data = await response.json();

        setBook(data);
      } catch (error) {
        console.error("Error fetching book data:", error);
      }
    };

    fetchBook();
  }, [id]);

  useEffect(() => {
    if (!book) {
      return;
    }

    try {
      setIsInLibrary(getLibraryBooks().some((savedBook) => savedBook.id === id));
      setLibraryError("");
    } catch (error) {
      console.error("Error reading saved books:", error);
      setLibraryError("Unable to read your library.");
    }
  }, [book, id]);

  const handleToggleLibrary = () => {
    try {
      if (isInLibrary) {
        removeBookFromLibrary(id);
        setIsInLibrary(false);
      } else {
        addBookToLibrary({ ...book, id });
        setIsInLibrary(true);
      }

      setLibraryError("");
    } catch (error) {
      console.error("Error updating saved books:", error);
      setLibraryError(
        isInLibrary
          ? "Unable to remove this book from your library."
          : "Unable to add this book to your library.",
      );
    }
  };

  const handleListen = () => {
    if (!user) {
      setContinueToPlayerOnAuth(true);
      setIsAuthOpen(true);
      return;
    }

    navigate(`/player/${id}`);
  };

  const handleLogout = async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error logging out:", error);
      setLogoutError(`Unable to log out: ${error.message}`);
    } finally {
      setIsLoggingOut(false);
    }
  };

  const handleAuthAction = () => {
    if (isLoggingOut) {
      return;
    }

    if (user) {
      handleLogout();
      return;
    }

    setContinueToPlayerOnAuth(false);
    setLogoutError("");
    setIsAuthOpen(true);
  };

  const handleAuthSuccess = () => {
    setIsAuthOpen(false);
    if (continueToPlayerOnAuth) {
      setContinueToPlayerOnAuth(false);
      navigate(`/player/${id}`);
    }
  };

  if (!book) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div id="__next">
        {/* MAIN WRAPPER */}
        <div className="wrapper">
          {/* SEARCH BAR */}
          <div className="search__wrapper">
            <div className="search__content">
              <div className="search">
                <div className="search__input--wrapper">
                  <input
                    className="search__input"
                    placeholder="Search books..."
                    type="text"
                  />

                  <div className="search__icon">
                    <FontAwesomeIcon icon={faMagnifyingGlass} />
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="sidebar__toggle--btn"
                aria-label={isSidebarOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isSidebarOpen}
                aria-controls="mobile-sidebar"
                onClick={openSidebar}
              >
                <FontAwesomeIcon icon={faBars} />
              </button>
            </div>
          </div>

          {/* BOOK CONTENT */}
          <div className="row">
            <audio></audio>

            <div className="container">
              <div className="inner__wrapper">
                {/* BOOK INFORMATION */}
                <div className="inner__book">
                  <div className="inner-book__title">{book.title}</div>

                  <div className="inner-book__author">{book.author}</div>

                  <div className="inner-book__sub--title">{book.subTitle}</div>

                  {/* BOOK STATS */}
                  <div className="inner-book__wrapper">
                    <div className="inner-book__description--wrapper">
                      <div className="inner-book__description">
                        <div className="inner-book__icon">
                          <FontAwesomeIcon icon={faStar} />
                        </div>

                        <div className="inner-book__overall--rating">
                          {book.averageRating}
                        </div>

                        <div className="inner-book__total--rating">
                          ({book.totalRating + " ratings"})
                        </div>
                      </div>

                      <div className="inner-book__description">
                        <div className="inner-book__icon">
                          <FontAwesomeIcon icon={faClock} />
                        </div>

                        <div className="inner-book__duration">
                          {book.duration}
                        </div>
                      </div>

                      <div className="inner-book__description">
                        <div className="inner-book__icon">
                          <FontAwesomeIcon icon={faMicrophone} />
                        </div>

                        <div className="inner-book__type">{book.type}</div>
                      </div>

                      <div className="inner-book__description">
                        <div className="inner-book__icon">
                          <FontAwesomeIcon icon={faLightbulb} />
                        </div>

                        <div className="inner-book__key-ideas">
                          {book.keyIdeas + " Key ideas"}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* READ / LISTEN BUTTONS */}
                  <div className="inner-book__read--btn-wrapper">
                    <button
                      type="button"
                      className="inner-book__read--btn"
                      onClick={() => navigate(`/player/${id}`)}
                    >
                      <div className="inner-book__read--icon">
                        <FontAwesomeIcon icon={faBookOpen} />
                      </div>

                      <div className="inner-book__read--text">Read</div>
                    </button>

                    <button
                      type="button"
                      className="inner-book__read--btn"
                      onClick={handleListen}
                    >
                      <div className="inner-book__read--icon">
                        <FontAwesomeIcon icon={faMicrophone} />
                      </div>

                      <div className="inner-book__read--text">Listen</div>
                    </button>
                  </div>

                  {/* LIBRARY BUTTON */}
                  <button
                    type="button"
                    className="inner-book__bookmark"
                    onClick={handleToggleLibrary}
                    aria-pressed={isInLibrary}
                  >
                    <div className="inner-book__bookmark--icon">
                      <FontAwesomeIcon icon={faBookBookmark} />
                    </div>

                    <div className="inner-book__bookmark--text">
                      {isInLibrary ? "Remove from My Library" : "Add title to My Library"}
                    </div>
                  </button>
                  {libraryError && <p role="alert">{libraryError}</p>}

                  {/* ABOUT THE BOOK */}
                  <div className="inner-book__secondary--title">
                    What's it about?
                  </div>

                  <div className="inner-book__tags--wrapper">
                    {book.tags.map((tag, index) => (
                      <div key={index} className="inner-book__tag">
                        {tag}
                      </div>
                    ))}
                  </div>

                  <div className="inner-book__book--description">
                    {book.bookDescription}
                  </div>

                  {/* ABOUT THE AUTHOR */}
                  <h2 className="inner-book__secondary--title">
                    About the Author
                  </h2>

                  <div className="inner-book__author--description">
                    {book.authorDescription}
                  </div>
                </div>

                {/* BOOK IMAGE */}
                <div className="inner-book__img-wrapper">
                  <img
                    className="inner-book__img"
                    src={book.imageLink}
                    alt={book.title}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SIDEBAR OVERLAY */}
      <div
        className={`sidebar__overlay ${isSidebarOpen ? "sidebar__overlay--visible" : "sidebar__overlay--hidden"}`}
        aria-hidden={!isSidebarOpen}
        onClick={closeSidebar}
      ></div>

      {/* SIDEBAR */}
      <div
        id="mobile-sidebar"
        ref={sidebarRef}
        className={`sidebar sidebar--${isSidebarOpen ? "open" : "closed"}`}
        role={isSidebarOpen ? "dialog" : "navigation"}
        aria-label={isSidebarOpen ? "Navigation menu" : "Main navigation"}
        aria-modal={isSidebarOpen ? "true" : undefined}
        tabIndex={isSidebarOpen ? -1 : undefined}
      >
        <div className="sidebar__logo">
          <img src={logo} alt="Logo" />
          <button
            type="button"
            className="sidebar__close--btn"
            aria-label="Close navigation menu"
            onClick={closeSidebar}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className="sidebar__wrapper">
          <div className="sidebar__top">
            <a className="sidebar__link--wrapper" href="/for-you">
              <div className="sidebar__link--line"></div>

              <div className="sidebar__icon--wrapper">
                <FontAwesomeIcon icon={faHome} />
              </div>

              <div className="sidebar__link--text">For You</div>
            </a>

            <a className="sidebar__link--wrapper" href="/library">
              <div className="sidebar__link--line"></div>

              <div className="sidebar__icon--wrapper">
                <FontAwesomeIcon icon={faBook} />
              </div>

              <div className="sidebar__link--text">Library</div>
            </a>

            <div className="sidebar__link--wrapper sidebar__link--not-allowed">
              <div className="sidebar__link--line"></div>

              <div className="sidebar__icon--wrapper">
                <FontAwesomeIcon icon={faPen} />
              </div>

              <div className="sidebar__link--text">Highlights</div>
            </div>

            <div className="sidebar__link--wrapper sidebar__link--not-allowed">
              <div className="sidebar__link--line"></div>

              <div className="sidebar__icon--wrapper">
                <FontAwesomeIcon icon={faSearch} />
              </div>

              <div className="sidebar__link--text">Search</div>
            </div>
          </div>

          <div className="sidebar__bottom">
            <a className="sidebar__link--wrapper" href="/settings">
              <div className="sidebar__link--line"></div>

              <div className="sidebar__icon--wrapper">
                <FontAwesomeIcon icon={faGear} />
              </div>

              <div className="sidebar__link--text">Settings</div>
            </a>

            <div className="sidebar__link--wrapper sidebar__link--not-allowed">
              <div className="sidebar__link--line"></div>

              <div className="sidebar__icon--wrapper">
                <FontAwesomeIcon icon={faQuestionCircle} />
              </div>

              <div className="sidebar__link--text">Help & Support</div>
            </div>

            <div
              className="sidebar__link--wrapper"
              role="button"
              tabIndex={0}
              aria-disabled={isLoggingOut}
              onClick={handleAuthAction}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleAuthAction();
                }
              }}
            >
              <div className="sidebar__link--line"></div>

              <div className="sidebar__icon--wrapper">
                <FontAwesomeIcon icon={faSignIn} />
              </div>
              <div className="sidebar__link--text">
                {isLoggingOut ? "Logging out..." : user ? "Logout" : "Login"}
              </div>
            </div>
            {logoutError && <p role="alert">{logoutError}</p>}
          </div>
        </div>
      </div>
      <Auth
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
};

export default BookPage;
