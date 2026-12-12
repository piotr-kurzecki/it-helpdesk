import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import Link from 'next/link';
export const metadata={title:'IT Helpdesk',description:'System zgłoszeń serwisowych'};
export default function Layout({children}) {return <html lang="pl"><body><nav className="navbar navbar-dark bg-dark"><div className="container d-flex flex-wrap gap-3"><Link className="navbar-brand fw-bold" href="/">IT Helpdesk</Link><Link className="btn btn-outline-light" href="/tickets/new">+ Nowe zgłoszenie</Link></div></nav><main className="container py-4">{children}</main></body></html>}
