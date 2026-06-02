import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("Fiction");

  const [editingId, setEditingId] = useState(null);

  const [cart, setCart] = useState([]);

  const [showCheckout, setShowCheckout] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Fiction",
    "Children",
    "Education",
    "Novels",
    "Science",
  ];

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = () => {
    fetch("http://127.0.0.1:5000/books")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const bookData = {
      title,
      price,
      image,
      category,
    };

    if (editingId) {
      fetch(`http://127.0.0.1:5000/books/${editingId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookData),
      }).then(() => {
        resetForm();
        getBooks();
      });
    } else {
      fetch("http://127.0.0.1:5000/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookData),
      }).then(() => {
        resetForm();
        getBooks();
      });
    }
  };

  const deleteBook = (id) => {
    fetch(`http://127.0.0.1:5000/books/${id}`, {
      method: "DELETE",
    }).then(() => getBooks());
  };

  const editBook = (book) => {
    setEditingId(book.id);
    setTitle(book.title);
    setPrice(book.price);
    setImage(book.image);
    setCategory(book.category);
  };

  const resetForm = () => {
    setTitle("");
    setPrice("");
    setImage("");
    setCategory("Fiction");
    setEditingId(null);
  };

  const addToCart = (book) => {
    setCart([...cart, book]);
  };

  const removeFromCart = (index) => {
    const updated = cart.filter((_, i) => i !== index);
    setCart(updated);
  };

  const totalPrice = cart.reduce((total, item) => {
    const number = parseInt(
      String(item.price).replace("Rs.", "").replace(",", "")
    );

    return total + number;
  }, 0);

  const filteredBooks = books.filter((book) => {
    if (selectedCategory === "All") return true;
    return book.category === selectedCategory;
  });

  return (
    <div>

      <nav className="navbar">
        <h2>📚 BookNest</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#books">Books</a>
          <a href="#cart">Cart ({cart.length})</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="overlay">
          <div className="hero-content">
            <h1>THE BEST BOOKSTORE NEAR YOU</h1>

            <p>
              Discover amazing books and enjoy your reading journey.
            </p>

            <a href="#books" className="hero-btn">
              Explore Books
            </a>
          </div>
        </div>
      </section>

      <section className="categories">

        {categories.map((cat) => (
          <button
            key={cat}
            className={
              selectedCategory === cat
                ? "cat active-cat"
                : "cat"
            }
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}

      </section>

      <section id="books" className="books-section">

        <h2>Our Books</h2>

        <div className="book-grid">

          {filteredBooks.map((book) => (
            <div className="book-card" key={book.id}>

              <img src={book.image} alt={book.title} />

              <span className="badge">{book.category}</span>

              <h3>{book.title}</h3>

              <p className="price">{book.price}</p>

              <div className="buttons">

                <button
                  className="cart-btn"
                  onClick={() => addToCart(book)}
                >
                  Add To Cart
                </button>

                <button
                  className="edit-btn"
                  onClick={() => editBook(book)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteBook(book.id)}
                >
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>

      </section>

      <section className="form-section">

        <h2>
          {editingId ? "Update Book" : "Add New Book"}
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            placeholder="Book Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Image URL"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Fiction</option>
            <option>Children</option>
            <option>Education</option>
            <option>Novels</option>
            <option>Science</option>
          </select>

          <button type="submit">
            {editingId ? "Update Book" : "Add Book"}
          </button>

        </form>

      </section>

      <section id="cart" className="cart-section">

        <h2>🛒 Shopping Cart</h2>

        {cart.length === 0 ? (
          <p>No books added to cart.</p>
        ) : (
          <div className="cart-box">

            {cart.map((item, index) => (
              <div className="cart-item" key={index}>

                <img src={item.image} alt={item.title} />

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.price}</p>
                </div>

                <button
                  onClick={() => removeFromCart(index)}
                >
                  Remove
                </button>

              </div>
            ))}

            <h3 className="total">
              Total Items: {cart.length}
            </h3>

            <h3 className="total">
              Total Price: Rs. {totalPrice}
            </h3>

            <button
              className="checkout-btn"
              onClick={() => setShowCheckout(true)}
            >
              Proceed To Checkout
            </button>

            {showCheckout && (

              <div className="checkout-form">

                <h2>Payment Details</h2>

                <input
                  type="text"
                  placeholder="Full Name"
                />

                <input
                  type="text"
                  placeholder="Delivery Address"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                />

                <select>
                  <option>Cash On Delivery</option>
                  <option>Bank Transfer</option>
                  <option>Card Payment</option>
                </select>

                <input
                  type="text"
                  placeholder="Card / Bank Reference"
                />

                <textarea
                  placeholder="Order note"
                ></textarea>

                <button
                  onClick={() =>
                    alert("Order placed successfully!")
                  }
                >
                  Confirm Purchase
                </button>

              </div>

            )}

          </div>
        )}

      </section>

      <section id="contact" className="contact">
        <h2>Contact Us</h2>

        <p>Email: booknest@gmail.com</p>

        <p>Phone: +94 77 123 4567</p>

        <p>Location: Colombo, Sri Lanka</p>
      </section>

      <footer>
        <p>© 2026 BookNest. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;