import React, { useEffect, useState } from "react";
import "./Settings.css";
import Auth from "../../components/Auth/Auth.jsx";
import logo from "../../assets/logo.png";
import login from "../../assets/login.png";
import { faBars, faSearch, faHome, faBook, faPencil, faGear, faQuestionCircle, faSignIn, faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../firebase/firebase";
import useMobileSidebar from "../../hooks/useMobileSidebar";


const Settings = () => {
  const {
    isOpen: isSidebarOpen,
    open: openSidebar,
    close: closeSidebar,
    sidebarRef,
  } = useMobileSidebar();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState(auth.currentUser);
  const subscriptionPlan = user?.subscriptionPlan || "Basic";
  const canUpgrade = subscriptionPlan.toLowerCase() === "basic";

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  return (

    <div className="id">
      <div className="wrapper">
        <div className="search__background">
          <div className="search__wrapper">
            <figure></figure>
            <div className="search__content">
              <div className="search">
                <div className="search__input--wrapper">
                  <input className="search__input" placeholder="Search for books" type="text"></input>
                  <div className="search__icon">
                    <FontAwesomeIcon icon={faSearch} />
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
        </div>
        <div
          className={`sidebar__overlay ${isSidebarOpen ? "sidebar__overlay--visible" : "sidebar__overlay--hidden"}`}
          aria-hidden={!isSidebarOpen}
          onClick={closeSidebar}
        ></div>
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
                  <FontAwesomeIcon icon={faPencil} />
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
              <div className="sidebar__link--line active--tab"></div>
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
              <div className="sidebar__link--wrapper" onClick={() => (user ? signOut(auth) : setIsAuthOpen(true))}>
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <FontAwesomeIcon icon={faSignIn} />
                </div>
                <div className="sidebar__link--text">{user ? 'Logout' : 'Login'}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div className="row">
            <div className="section__title page__title">Settings</div>
            {user ? (
              <>
                <div className="setting__content">
                  <div className="settings__sub--title">Your Subscription Plan</div>
                  <div className="settings__text">{subscriptionPlan}</div>
                  {canUpgrade && (
                    <button className="btn settings__upgrade">
                      Upgrade To Premium
                    </button>
                  )}
                </div>
                <div className="setting__content">
                  <div className="settings__sub--title">Email</div>
                  <div className="settings__text">{user.email || "Not available"}</div>
                </div>
              </>
            ) : (
              <div className="settings__login--wrapper">
                <img src={login} alt="Login" />
                <div className="settings__login--text">
                  Login to see your account details.
                </div>
                <button className="btn settings__login--btn"
                  onClick={() => setIsAuthOpen(true)}
                >
                  Login
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Auth isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
};

export default Settings;