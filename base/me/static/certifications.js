(() => {
  const dialog = document.querySelector("#certification-modal");
  if (!dialog) return;

  const preview = dialog.querySelector(".certification-modal-image");
  const closeButton = dialog.querySelector(".certification-modal-close");

  document.querySelectorAll("[data-certification-image]").forEach((button) => {
    button.addEventListener("click", () => {
      preview.src = button.dataset.certificationImage;
      preview.alt = button.dataset.certificationTitle;
      dialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
