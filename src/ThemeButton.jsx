function ThemeButton({ label, onClick }) {
  return (
    <button className="cycle-button" onClick={onClick}>
      {label}
    </button>
  );
}

export default ThemeButton;
