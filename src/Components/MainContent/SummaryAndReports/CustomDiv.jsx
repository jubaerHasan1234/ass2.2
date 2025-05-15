export default function CustomDiv({
  numberStyle,
  stringStyle,
  number,
  string,
}) {
  return (
    <div className="bg-cardbg rounded-lg p-4 relative overflow-hidden">
      <div className={numberStyle}>{number}</div>
      <div className={stringStyle}>{string}</div>
    </div>
  );
}
