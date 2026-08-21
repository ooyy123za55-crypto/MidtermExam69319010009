function BookCard({ book, onBorrow }) {
  const getStatus = () => {
    if (book.remaining === 0) {
      return {
        text: "ถูกยืมหมด",
        className: "bg-secondary"
      };
    }

    if (book.remaining <= 3) {
      return {
        text: "เหลือน้อย",
        className: "bg-warning text-dark"
      };
    }

    return {
      text: "พร้อมให้ยืม",
      className: "bg-success"
    };
  };

  const status = getStatus();

  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{book.title}</h5>

        <p className="card-text text-muted">
          โดย: {book.author}
        </p>

        <span className={`badge ${status.className} mb-3`}>
          {status.text}
        </span>

        <p>
          <strong>คงเหลือ:</strong> {book.remaining} เล่ม
        </p>

        <button
          className="btn btn-primary w-100"
          onClick={() => onBorrow(book.id)}
          disabled={book.remaining === 0}
        >
          {book.remaining === 0 ? "หมดแล้ว" : "ยืม"}
        </button>
      </div>
    </div>
  );
}

export default BookCard;