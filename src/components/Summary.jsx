function Summary({ totalBorrowed, onReset }) {
  return (
    <div
      className="d-flex justify-content-between align-items-center p-3 mb-4"
      style={{
        backgroundColor: "white",
        border: "1px solid gray",
        borderRadius: "5px"
      }}
    >
      <div> 
        <strong>ยืมไปแล้วทั้งหมด: </strong>
        {totalBorrowed} เล่ม
      </div>

      <button
        className="btn btn-outline-danger btn-sm"
        onClick={onReset}
      >
        ล้างข้อมูลการยืม
      </button>
    </div> 
  );
}

export default Summary;