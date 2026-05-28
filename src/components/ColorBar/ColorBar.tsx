import styles from "./ColorBar.module.css";

type ColorBarProps = {
  colors: string[];
  disabled: boolean;
  onSelectColor: (color: string) => void;
};

function ColorBar({ colors, disabled, onSelectColor }: ColorBarProps) {
  return (
    <div className={styles.colorBar}>
      {colors.map((color) => (
        <button
          key={color}
          type="button"
          className={styles.colorButton}
          style={{ backgroundColor: color }}
          onClick={() => onSelectColor(color)}
          disabled={disabled}
          aria-label={`Change note color to ${color}`}
        />
      ))}
    </div>
  );
}

export default ColorBar;
