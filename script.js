// Select the button and the featured information section.
const toggleButton = document.querySelector("#toggle-feature");
const featureDetails = document.querySelector("#feature-details");

// Listen for clicks on the button.
toggleButton.addEventListener("click", () => {

   // Toggle the CSS class that hides the information.
   featureDetails.classList.toggle("is-hidden");

   // Check whether the information is currently hidden.
   const isHidden = featureDetails.classList.contains("is-hidden");

   // Update the button text and accessibility information.
   toggleButton.textContent = isHidden
      ? "Show Featured Information"
      : "Hide Featured Information";

   toggleButton.setAttribute("aria-expanded", String(!isHidden));

});