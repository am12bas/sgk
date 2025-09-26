function handleFormSubmission(formId, redirectUrl) {
  document.addEventListener("DOMContentLoaded", function () {
    let form = document.getElementById(formId);
    if (!form) {
      console.error("Form not found: " + formId);
      return;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault(); // Prevent default form submission

      let formData = new FormData(form);

      fetch(form.action, {
        method: form.method,
        body: formData,
      })
        .then((response) => {
          if (response.ok) {
            window.location.href = redirectUrl; // Redirect on success
          } else {
            alert("There was an issue submitting the form.");
          }
        })
        .catch((error) => {
          console.error("Error:", error);
        });
    });
  });
}
