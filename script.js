// space facts located on home page
const facts = [
  "There are hundreds of billions of stars in the Milky Way.",
  "The only planet that mankind knows about that has water on its surface is Earth.",
  "The atmosphere of Earth shields humans from seriously harmful solar radiation.",
  "It takes around 8 minutes for light from the Sun to reach Earth."
];

// button new fact situated on home page 
const factText = document.getElementById("factText");
const newFactButton = document.getElementById("newFactButton");

if (factText && newFactButton) {
  newFactButton.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * facts.length);
    factText.textContent = facts[randomIndex];
  });
}

//  accordion makes the buton open and close, we find those on Earth and Visit pages
const accordionButtons = document.querySelectorAll('[data-accordion="true"]');

accordionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    const panelId = button.getAttribute("aria-controls");
    const panel = document.getElementById(panelId);

    // open or closed state
    button.setAttribute("aria-expanded", String(!expanded));

    // show or hide the panel
    if (panel) {
      panel.hidden = expanded;
    }
  });
});
