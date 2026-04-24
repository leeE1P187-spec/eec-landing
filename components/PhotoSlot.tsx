export default function PhotoSlot({
  label,
  ratio = "4/3",
}: {
  label: string;
  ratio?: string;
}) {
  return (
    <div className="photo-slot" style={{ aspectRatio: ratio }}>
      <div className="photo-corner photo-corner-tl" />
      <div className="photo-corner photo-corner-tr" />
      <div className="photo-corner photo-corner-bl" />
      <div className="photo-corner photo-corner-br" />
      <div className="photo-glow" />
      <div className="photo-label">
        <span className="photo-label-pre">PHOTO //</span>
        <span className="photo-label-body">{label}</span>
      </div>
    </div>
  );
}
