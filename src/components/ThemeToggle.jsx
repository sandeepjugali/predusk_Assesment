import { useTheme } from "../contexts/ThemeContext";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    // <button
    //   onClick={toggleTheme}
    //   className="p-2 rounded bg-gray-200 dark:bg-gray-700"
    // >
    //   {theme === "light" ? "🌞" : "🌙"}
    // </button>
     <button
      onClick={toggleTheme}
      className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors
        ${theme === "light" ? "bg-gray-300" : "bg-gray-600"}
        focus:outline-none focus:ring-2 focus:ring-blue-500`}
      aria-label="Toggle dark mode"   // 👈 Screen reader label
    >
      <div
        className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform
          ${theme === "light" ? "translate-x-0" : "translate-x-5"}`}
      />
    </button>
  );
}
