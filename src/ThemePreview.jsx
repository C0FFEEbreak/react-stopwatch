function ThemePreview({ themes, themeColors, currentTheme, onSelectTheme }) {
  return (
    <div className="theme-preview">
      {themes.map((name) => (
        <div
          key={name}
          className={`theme-circle ${name} ${currentTheme === name ? "active" : ""}`}
          style={{ background: themeColors[name] }}
          onClick={() => onSelectTheme(name)}
        ></div>
      ))}
    </div>
  );
}

export default ThemePreview;
