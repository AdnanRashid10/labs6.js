const button = document.getElementById("searchBtn");
const input = document.getElementById("wordInput");
const result = document.getElementById("result");
const error = document.getElementById("error");

// When button is clicked
button.addEventListener("click", function () {
  const word = input.value;

  // Clear old data
  result.innerHTML = "";
  error.textContent = "";

  // Fetch word from dictionary API
  fetch("https://api.dictionaryapi.dev/api/v2/entries/en/" + word)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Word not found");
      }
      return response.json();
    })
    .then((data) => {
      const info = data[0];
      const meaning = info.meanings[0];
      const definition = meaning.definitions[0];

      // Display result
      result.innerHTML = `
        <h2>${info.word}</h2>
        <p><strong>Definition:</strong> ${definition.definition}</p>
      `;
    })
    .catch(() => {
      error.textContent = "Word not found. Try another word.";
    });
});
