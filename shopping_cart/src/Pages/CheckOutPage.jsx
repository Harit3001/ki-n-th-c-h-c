export default function CheckOutPage({ totalPrice, onSubmit, onCancel }) {
  function handleSubmit(e) {
    e.preventDefault();

    const customer = {
      name: e.target.name.value,
      phone: e.target.phone.value,
      address: e.target.address.value,
    };

    onSubmit(customer);
  }

  return (
    <div className="checkout-overlay">
      <div className="checkout-container">
        <h2>Thông tin đặt hàng</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Họ tên</label>

            <input name="name" placeholder="Nhập họ tên" required />
          </div>

          <div className="form-group">
            <label>Số điện thoại</label>

            <input name="phone" placeholder="Nhập số điện thoại" required />
          </div>

          <div className="form-group">
            <label>Email</label>

            <input name="email" placeholder="Nhập email" required />
          </div>

          <div className="form-group">
            <label>Địa chỉ</label>

            <input name="address" placeholder="Nhập địa chỉ" required />
          </div>

          <div className="form-group">
            <label>Ghi chú</label>

            <input name="note" placeholder="Nhập ghi chú" required />
          </div>

          <div className="checkout-total">
            Tổng tiền: ${totalPrice.toFixed(2)}
          </div>

          <div className="checkout-actions">
            <button type="submit">Xác nhận đặt hàng</button>

            <button type="button" onClick={onCancel}>
              Hủy
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
