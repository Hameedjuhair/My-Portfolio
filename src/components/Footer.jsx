const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer>
      <p>© {year} Hameed Juhair. All rights reserved.</p>
    </footer>
  );
};

export default Footer;