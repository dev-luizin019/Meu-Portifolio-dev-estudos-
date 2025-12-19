import "../scss/home.scss";

import {
  Alert,
  Button,
  Carousel,
  Collapse,
  Dropdown,
  Modal,
  Offcanvas,
  Popover,
  ScrollSpy,
  Tab,
  Toast,
  Tooltip,
} from "bootstrap";

document.addEventListener("DOMContentLoaded", () => {
  const activeModal = document.getElementById("activeModal");
  const modalId = document.getElementById("createPostModel");

  if (modalId && activeModal) {
    const getModal = new Modal(modalId);
    activeModal.addEventListener("click", (ev) => {
      ev.preventDefault();
      getModal.show();
      setTimeout(() => {
        document.getElementById("message-text").focus();
      }, 500);
    });
  } else {
    console.log("error");
  }
});
