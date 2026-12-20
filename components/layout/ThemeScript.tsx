export default function ThemeScript() {
  const script = `
    (function() {
      try {
        localStorage.removeItem('theme');
      } catch (e) {}
      var root = document.documentElement;
      root.setAttribute('data-theme', 'dark');
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    })();
  `;

  return <script dangerouslySetInnerHTML={{ __html: script }} suppressHydrationWarning />;
}
