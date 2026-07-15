export default function Tooltip({ text }) {
  if (!text) return null;
  return (
    <div className="tooltip" role="tooltip">
      {text}
    </div>
  );
}
