import { Button } from "./ui/button";

export default function LandingNavbar() {
  return (
    <nav className="flex items-center justify-between w-full px-6 py-5 md:px-12 lg:px-20 font-body relative z-20">
      <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
        <img src="/logo.png" alt="CheckmateX Logo" style={{ width: '32px', height: '32px', objectFit: 'contain' }} />
        <span style={{color: 'white', fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-0.5px'}}>
           CheckmateX
        </span>
      </div>
      
      <div className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
        <a href="#" className="hover:text-foreground transition-colors">Home</a>
        <a href="#" className="hover:text-foreground transition-colors">Pricing</a>
        <a href="#" className="hover:text-foreground transition-colors">About</a>
        <a href="#" className="hover:text-foreground transition-colors">Contact</a>
      </div>
      <div className="flex items-center gap-6">
        <a href="/auth" style={{color: 'white', fontWeight: 600, fontSize: '0.95rem', letterSpacing: '0.5px'}}>Login</a>
        <a href="/auth">
          <Button className="rounded-full px-5 text-sm font-medium" style={{backgroundColor: '#81b64c', color: 'white', border: 'none'}}>Get Started</Button>
        </a>
      </div>
    </nav>
  );
}
