export default function Alert({ alert }) {
  return (
    <div className={`alert ${alert.type}`}>
      {alert.message}
    </div>
  );
}