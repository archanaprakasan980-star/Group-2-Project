export function getRentedBooks() {
  return JSON.parse(localStorage.getItem("rentedBooks")) || [];
}

export function rentBook(book) {
  const rented = getRentedBooks();

  // Check if already rented
  if (rented.find(b => b.id === book.id)) {
    return false; // already rented
  }

  rented.push(book);
  localStorage.setItem("rentedBooks", JSON.stringify(rented));
  return true;
}

export function returnBook(bookId) {
  let rented = getRentedBooks();
  rented = rented.filter(book => book.id !== bookId);
  localStorage.setItem("rentedBooks", JSON.stringify(rented));
}
