export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/40 py-8 text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-xl font-heading font-bold text-gradient mb-4">Fitrah Maulana</h2>
        <div className="flex justify-center gap-6 mb-6">
          <a href="https://github.com/hopeful21" target="_blank" rel="noopener noreferrer" className="text-foreground/50 hover:text-primary transition-colors">
            GitHub
          </a>
          <a href="mailto:fitrahmm09@gmail.com" className="text-foreground/50 hover:text-primary transition-colors">
            Email
          </a>
        </div>
        <p className="text-foreground/40 text-sm">
          &copy; {currentYear} Fitrah Maulana. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
