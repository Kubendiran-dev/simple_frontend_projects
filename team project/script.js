const books = [
  {
    title: "Bhagavad Gita",
    author: "Vyasa",
    year: "500 BCE",
    description: "A dialogue between Lord Krishna and Arjuna teaching Dharma, devotion, and self-realization.",
    image: "1.jpg"
  },
  {
    title: "Ramayana",
    author: "Valmiki",
    year: "400 BCE",
    description: "Epic story of Lord Rama’s journey to rescue Sita from Ravana, symbolizing virtue and sacrifice.",
    image: "2.jpg"
  },
  {
    title: "Mahabharata",
    author: "Vyasa",
    year: "400 BCE",
    description: "One of the longest epics, exploring family conflict, war, and moral duty in ancient India.",
    image: "3.jpg"
  },
  {
    title: "Vedas",
    author: "Ancient Rishis",
    year: "1500 BCE",
    description: "Sacred hymns and chants that form the foundation of Indian spiritual and philosophical knowledge.",
    image: "4.jpg"
  },
  {
    title: "Upanishads",
    author: "Various Sages",
    year: "800 BCE",
    description: "Philosophical texts that explain the relationship between the soul (Atman) and the universe (Brahman).",
    image: "5.jpg"
  },
  {
    title: "Arthashastra",
    author: "Chanakya (Kautilya)",
    year: "300 BCE",
    description: "A treatise on political science, economics, and governance — an ancient guide for kings and ministers.",
    image: "6.jpg"
  },
  {
    title: "Manusmriti",
    author: "Sage Manu",
    year: "200 BCE",
    description: "An ancient Indian text describing laws, ethics, and social duties of individuals and rulers.",
    image: "7.jpg"
  },
  {
    title: "Yoga Sutras of Patanjali",
    author: "Sage Patanjali",
    year: "200 BCE",
    description: "Classical text of Yoga philosophy explaining the path to mental clarity and spiritual enlightenment.",
    image: "8.jpg"
  }
];

function displayBooks(bookList) {
  const container = document.getElementById("bookContainer");
  container.innerHTML = "";

  bookList.forEach((book, index) => {
    const card = document.createElement("div");
    card.className = "book-card";

    card.innerHTML = `
      <img src="${book.image}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Year:</strong> ${book.year}</p>
      <button class="details-btn" id="btn-${index}">More Details</button>
      <div class="book-details" id="details-${index}">${book.description}</div>
    `;

    container.appendChild(card);

    // Add click event
    document.getElementById(`btn-${index}`).addEventListener("click", () => {
      const detailDiv = document.getElementById(`details-${index}`);
      detailDiv.style.display = (detailDiv.style.display === "block") ? "none" : "block";
    });
  });
}

// Display all books by default
displayBooks(books);

// Search Functionality
document.getElementById("searchBtn").addEventListener("click", () => {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(query) ||
    book.author.toLowerCase().includes(query)
  );
  displayBooks(filtered);
});



