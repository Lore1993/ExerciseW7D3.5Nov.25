
const booksURL = "https://striveschool-api.herokuapp.com/books";


// salva il carrello su localStorage
function saveCart(cartArray) {
  localStorage.setItem("cart", JSON.stringify(cartArray));
}

// carica il carrello da localStorage
function loadCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// aggiorna il carrello sullo schermo
function renderCart() {
  const cartList = document.getElementById("cart-list");
  cartList.innerHTML = `
    <li class="list-group-item bg-info text-white border-0 fw-bold text-center">
      🛒 Carrello
    </li>
  `;

  const cartArray = loadCart();

  cartArray.forEach((book) => {
    const cartItem = document.createElement("li");
    cartItem.classList.add(
      "list-group-item",
      "bg-primary",
      "text-white",
      "border-1",
      "d-flex",
      "justify-content-between",
      "align-items-center"
    );
    
    cartItem.dataset.asin = book.asin;
    cartItem.innerText = `${book.title} - € ${book.price}`;

    // bottone per rimuovere
    const removeBtn = document.createElement("button");
    removeBtn.classList.add("btn", "btn-sm", "btn-light", "ms-2");
    removeBtn.innerText = "❌";
    removeBtn.addEventListener("click", () => {
      const updatedCart = loadCart().filter((b) => b.asin !== book.asin);
      saveCart(updatedCart);
      renderCart();
    });

    cartItem.appendChild(removeBtn);
    cartList.appendChild(cartItem);
  });
}

// ---------------------------
// FUNZIONE PRINCIPALE
// ---------------------------
const getBooks = function () {
  fetch(booksURL)
    .then((response) => {
      if (response.ok) {
        return response.json();
      } else {
        throw new Error(
          "Stiamo lavorando sodo per risolvere il problema. Per favore riprova più tardi."
        );
      }
    })
    .then((datiLibri) => {
      const booksRow = document.getElementById("books-row");

      datiLibri.forEach((element) => {
        // colonna Bootstrap
        const col = document.createElement("div");
        col.classList.add("col-4", "col-lg-3", "mb-4");

        // card principale
        const card = document.createElement("div");
        card.classList.add("card", "h-100", "shadow-sm");

        // immagine sopra
        const img = document.createElement("img");
        img.classList.add("card-img-top");
        img.src = element.img;
        img.alt = element.title;

        // corpo della card
        const cardBody = document.createElement("div");
        cardBody.classList.add("card-body");

        // titolo
        const cardTitle = document.createElement("h5");
        cardTitle.classList.add("card-title");
        cardTitle.innerText = element.title;

        // testo con info
        const cardText = document.createElement("p");
        cardText.classList.add("card-text");
        cardText.innerHTML = `
          <strong>Categoria:</strong> ${element.category}<br>
          <strong>Prezzo:</strong> € ${element.price}<br>
          <strong>ASIN:</strong> ${element.asin}
        `;

        // bottone SCARTA
        const buttonDiscard = document.createElement("button");
        buttonDiscard.classList.add("btn", "btn-danger", "text-white", "me-2");
        buttonDiscard.innerText = "Scarta";
        buttonDiscard.addEventListener("click", () => {
          col.remove();
        });

        // bottone AGGIUNGI AL CARRELLO
        const buttonBuy = document.createElement("button");
        buttonBuy.classList.add("btn", "btn-success", "text-white");
        buttonBuy.innerText = "Aggiungi al Carrello";
        buttonBuy.addEventListener("click", () => {
          const cartArray = loadCart();


          cartArray.push({
            asin: element.asin,
            title: element.title,
            price: element.price,
          });

          saveCart(cartArray);
          renderCart();
        });

        // montaggio
        cardBody.appendChild(cardTitle);
        cardBody.appendChild(cardText);
        cardBody.appendChild(buttonDiscard);
        cardBody.appendChild(buttonBuy);
        card.appendChild(img);
        card.appendChild(cardBody);
        col.appendChild(card);
        booksRow.appendChild(col);
      });

     
      renderCart();
    })
    .catch((err) => {
      console.log("ERRORE!", err);
    });
};


getBooks();
