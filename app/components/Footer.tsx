import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const productLinks = [
    { label: "Features", href: "/passgen#features" },
    { label: "Interface tour", href: "/passgen#tour" },
    { label: "Download PassGen", href: "/passgen#download" },
    { label: "Let's Pray", href: "/lets-pray" },
];

const resourceLinks = [
    { label: "User guide", href: "https://github.com/mDeploys/PassGen/blob/main/USER_GUIDE.md" },
    { label: "Release notes", href: "https://github.com/mDeploys/PassGen/releases" },
    { label: "Product Hunt", href: "https://www.producthunt.com/products/passgen-4/" },
];

export function Footer() {
    return (
        <footer className="pg-footer">
            <div className="pg-shell pg-footer-main">
                <div className="pg-footer-brand">
                    <Link href="/passgen" className="pg-footer-brand-link" aria-label="PassGen home">
                        <Image src="/passgen-logo.png" alt="" width={42} height={42} />
                        <span>PassGen</span>
                    </Link>
                    <p>A private home for passwords, everyday logins, and the secrets behind your software.</p>
                    <a className="pg-footer-contact" href="https://github.com/mDeploys/PassGen" target="_blank" rel="noopener noreferrer">
                        Explore the project <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                </div>

                <div className="pg-footer-column">
                    <h2 className="font-mono">PRODUCT</h2>
                    <ul>
                        {productLinks.map((link) => (
                            <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
                        ))}
                        <li><a href="https://buy.polar.sh/polar_cl_Mx8gK1hRBp7XjCNUW73gpIGOreTLVOn5qDGl92ZuTEh" target="_blank" rel="noopener noreferrer">PassGen Premium</a></li>
                    </ul>
                </div>

                <div className="pg-footer-column">
                    <h2 className="font-mono">RESOURCES</h2>
                    <ul>
                        {resourceLinks.map((link) => (
                            <li key={link.href}>
                                <a href={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
                            </li>
                        ))}
                        <li><Link href="/privacy">Privacy policy</Link></li>
                        <li><Link href="/terms">Terms of service</Link></li>
                        <li><Link href="/passgen/ios-privacy">iOS privacy</Link></li>
                    </ul>
                </div>
            </div>

            <div className="pg-shell pg-footer-bottom">
                <p>© {new Date().getFullYear()} PassGen. Built for private-by-default security.</p>
                <div className="pg-footer-attributions" aria-label="Project attribution">
                    <a href="https://ideploy.dev" target="_blank" rel="noopener noreferrer">
                        Deployed to <strong>iDeploy</strong> <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a href="https://pilotai.link" target="_blank" rel="noopener noreferrer">
                        Powered by <strong>Pilot Link</strong> <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
