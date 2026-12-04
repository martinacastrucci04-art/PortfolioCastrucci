// Bottom of every page
function Footer() {
  return (
    <footer className="footer">
      {/* The year comes from the computer date */}
      <p>© {new Date().getFullYear()} Martina Castrucci</p>
      <p>Interaction &amp; Experience Design</p>
    </footer>
  );
}

export default Footer;
