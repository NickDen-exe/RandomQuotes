const quotes = [
  {
    text: "The best way to get started is to quit talking and begin doing.",
    author: "Walt Disney",
  },
  {
    text: "Don't let yesterday take up too much of today.",
    author: "Will Rogers",
  },
  {
    text: "It's not whether you get knocked down, it's whether you get up.",
    author: "Vince Lombardi",
  },
  {
    text: "If you are working on something exciting, it will keep you motivated.",
    author: "Steve Jobs",
  },
  {
    text: "Success is not in what you have, but who you are.",
    author: "Bo Bennett",
  },
];

let lastIndex = -1;
const quoteText = document.getElementById("quote");
const generateBtn = document.getElementById("generate-btn");

function generateQuote() {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
    console.log(randomIndex);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;
  const randomQuote = quotes[randomIndex];

  quoteText.innerHTML = `<em>"${randomQuote.text}"</em> — ${randomQuote.author}`;
}

generateBtn.addEventListener("click", generateQuote);
