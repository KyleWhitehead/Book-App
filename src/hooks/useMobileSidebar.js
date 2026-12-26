import { useCallback, useEffect, useRef, useState } from "react";

const useMobileSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);
  const triggerRef = useRef(null);

  const open = useCallback((event) => {
    triggerRef.current = event.currentTarget;
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) {
      triggerRef.current?.focus();
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    sidebarRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
        return;
      }

      if (event.key === "Tab") {
        const focusableElements = sidebarRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), [role="button"][tabindex="0"]',
        );
        const firstElement = focusableElements?.[0];
        const lastElement = focusableElements?.[focusableElements.length - 1];

        if (!firstElement || !lastElement) {
          event.preventDefault();
          sidebarRef.current?.focus();
        } else if (
          event.shiftKey &&
          (document.activeElement === firstElement ||
            document.activeElement === sidebarRef.current)
        ) {
          event.preventDefault();
          lastElement.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [close, isOpen]);

  return { isOpen, open, close, sidebarRef };
};

export default useMobileSidebar;
