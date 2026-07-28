export default function OrderSuccess({ order, onContinue }) {
  return (
    <div className="order-success">
      <h1>🎉 Đặt hàng thành công!</h1>

      <h2>Mã đơn hàng: {order.id}</h2>

      <h3>Tổng tiền: ${order.total}</h3>

      <p>Cảm ơn bạn đã mua hàng.</p>

      <button onClick={onContinue}>Tiếp tục mua</button>
    </div>
  );
}
