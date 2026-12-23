import Image from "next/image";
import {
    ArrowDownToLine,
    ArrowUpRight,
    Check,
    Cloud,
    Crown,
    Database,
    KeyRound,
    LockKeyhole,
    Shield,
    Zap,
} from "lucide-react";
import { MsStoreBadge } from "../components/ui/MsStoreBadge";

type DownloadProps = {
    downloadCount: number | null;
};

const featureItems = [
    {
        icon: KeyRound,
        label: "GENERATE",
        title: "Strong passwords, on demand.",
        description: "Create secure passwords in seconds, with the length and character rules each account needs.",
        points: ["Custom length and character sets", "One-click copy", "No network required"],
    },
    {
        icon: Shield,
        label: "STORE",
        title: "A vault only you can unlock.",
        description: "Keep logins, notes, and account details together in an encrypted, offline-capable vault.",
        points: ["AES-256 encryption", "Searchable credentials", "Master-password protection"],
    },
    {
        icon: Zap,
        label: "BUILD",
        title: "Developer secrets, ready to use.",
        description: "Generate strong application secrets and move them into the environment your project expects.",
        points: ["Base64URL and hex output", ".env key/value format", "Generated locally"],
    },
    {
        icon: Cloud,
        label: "BACK UP",
        title: "Sync without exposing your data.",
        description: "Back up encrypted snapshots to supported storage while keeping readable credentials on your device.",
        points: ["Google Drive backup", "S3-compatible storage", "Restore on a new device"],
    },
];

const tourItems = [
    {
        eyebrow: "MASTER PASSWORD",
        title: "Start with a key only you know.",
        description: "Your master password unlocks the vault. PassGen keeps the experience straightforward while your credentials stay encrypted on your device.",
        points: ["Locally encrypted", "Offline capable"],
        image: "/passgen/login.png",
        alt: "PassGen master-password unlock screen",
        width: 835,
        height: 736,
        icon: LockKeyhole,
    },
    {
        eyebrow: "PASSWORD BUILDER",
        title: "Make a strong password fit the moment.",
        description: "Choose the length and character sets you need, generate a password, and copy it when you are ready.",
        points: ["Customizable rules", "One-click copy"],
        image: "/passgen/generator.png",
        alt: "PassGen password generator with length and character options",
        width: 828,
        height: 736,
        icon: KeyRound,
    },
    {
        eyebrow: "ENCRYPTED CREDENTIALS",
        title: "Find every login without the clutter.",
        description: "Keep account details together, search your entries, and manage your vault from one clear workspace.",
        points: ["Quick search", "Credential details at a glance"],
        image: "/passgen/vault-v2.png",
        alt: "PassGen encrypted password vault showing saved credentials",
        width: 828,
        height: 731,
        icon: Database,
    },
    {
        eyebrow: "DEVELOPER WORKFLOW",
        title: "Create production-ready secrets locally.",
        description: "Generate API and application secrets in common formats, then use them in your project workflow.",
        points: ["Base64URL and hex formats", ".env key/value output", "Secrets never stored in plaintext"],
        image: "/passgen/developer-secrets.png",
        alt: "PassGen developer secret generator with environment key and output formats",
        width: 829,
        height: 734,
        icon: LockKeyhole,
    },
];

function StoreLinks() {
    return (
        <div className="pg-store-links">
            <MsStoreBadge className="pg-store-badge" productName="PassGen Secrets Vault" />
            <a
                className="pg-app-store-link"
                href="https://apps.apple.com/sa/app/passgen-secret-vault/id6759681459"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download PassGen Secret Vault on the App Store"
            >
                <img
                    src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/en-us?size=250x83"
                    alt="Download on the App Store"
                />
            </a>
        </div>
    );
}

function DownloadProof({ downloadCount }: DownloadProps) {
    if (downloadCount === null) return null;

    return (
        <p className="pg-download-proof font-mono">
            <span className="pg-proof-dot" aria-hidden="true" />
            {downloadCount.toLocaleString("en-US")} downloads across GitHub releases
        </p>
    );
}

export function HeroSection({ downloadCount }: DownloadProps) {
    return (
        <section className="pg-hero" aria-labelledby="pg-hero-title">
            <div className="pg-shell pg-hero-grid">
                <div className="pg-hero-copy">
                    <p className="pg-eyebrow font-mono">
                        <span className="pg-eyebrow-mark" aria-hidden="true" />
                        PRIVATE BY DESIGN · WINDOWS + IOS
                    </p>
                    <h1 id="pg-hero-title" className="pg-hero-title font-sans">
                        Passwords, protected.
                        <span className="pg-hero-title-accent font-serif">Secrets, simplified.</span>
                    </h1>
                    <p className="pg-hero-description">
                        Keep logins, generate strong passwords, and create developer secrets in one private workspace. Your vault is encrypted on your device before any backup.
                    </p>
                    <StoreLinks />
                    <DownloadProof downloadCount={downloadCount} />
                    <div className="pg-trust-row" aria-label="PassGen security features">
                        <span><LockKeyhole size={16} aria-hidden="true" /> On-device encryption</span>
                        <span><Shield size={16} aria-hidden="true" /> Offline capable</span>
                    </div>
                </div>

                <div className="pg-hero-visual">
                    <div className="pg-hero-visual-head font-mono">
                        <span>PASSGEN / VAULT</span>
                        <span className="pg-live-status"><span aria-hidden="true" /> DEVICE-SECURED</span>
                    </div>
                    <div className="pg-hero-image-wrap">
                        <Image
                            src="/passgen/hero-phone.png"
                            alt="PassGen mobile vault preview with protected account entries"
                            width={312}
                            height={604}
                            priority
                            sizes="(max-width: 900px) 250px, 290px"
                            className="pg-hero-image"
                        />
                    </div>
                    <div className="pg-hero-visual-foot">
                        <div className="pg-visual-lock"><LockKeyhole size={17} aria-hidden="true" /></div>
                        <div>
                            <strong>Private from the first unlock</strong>
                            <span>Your vault stays yours.</span>
                        </div>
                        <ArrowUpRight size={18} aria-hidden="true" />
                    </div>
                </div>
            </div>
            <div className="pg-shell pg-hero-bottomline">
                <span>Passwords</span><span aria-hidden="true">/</span><span>Encrypted vault</span><span aria-hidden="true">/</span><span>Developer secrets</span>
            </div>
        </section>
    );
}

export function FeatureSection() {
    return (
        <section id="features" className="pg-features" aria-labelledby="pg-features-title">
            <div className="pg-shell">
                <div className="pg-section-heading">
                    <p className="pg-eyebrow font-mono">THE SECURITY TOOLKIT</p>
                    <h2 id="pg-features-title">One workspace.<br /><span className="pg-heading-accent">Every kind of secret.</span></h2>
                    <p>Simple tools for the credentials you use every day and the secrets your projects depend on.</p>
                </div>
                <div className="pg-feature-grid">
                    {featureItems.map(({ icon: Icon, label, title, description, points }) => (
                        <article className="pg-feature-card" key={label}>
                            <div className="pg-feature-card-head">
                                <span className="pg-feature-icon"><Icon size={20} aria-hidden="true" /></span>
                                <span className="pg-feature-label font-mono">{label}</span>
                            </div>
                            <h3>{title}</h3>
                            <p>{description}</p>
                            <ul>
                                {points.map((point) => (
                                    <li key={point}><Check size={16} aria-hidden="true" /><span>{point}</span></li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
                <div className="pg-security-note">
                    <div className="pg-security-note-icon"><Shield size={22} aria-hidden="true" /></div>
                    <p><strong>Zero-knowledge by design.</strong> Your passwords and secrets are encrypted on your device before backup. PassGen cannot read your data.</p>
                    <span className="pg-security-note-tag font-mono">AES-256</span>
                </div>
            </div>
        </section>
    );
}

export function TourSection() {
    return (
        <section id="tour" className="pg-tour" aria-labelledby="pg-tour-title">
            <div className="pg-shell">
                <div className="pg-tour-heading">
                    <div>
                        <p className="pg-eyebrow pg-eyebrow-light font-mono">INSIDE PASSGEN</p>
                        <h2 id="pg-tour-title">A calmer way to<br /><span>stay in control.</span></h2>
                    </div>
                    <p>Purpose-built screens for protecting everyday credentials and the secrets behind your software.</p>
                </div>
                <div className="pg-tour-list">
                    {tourItems.map(({ eyebrow, title, description, points, image, alt, width, height, icon: Icon }, index) => (
                        <article className={`pg-tour-row${index % 2 === 1 ? " pg-tour-row-reverse" : ""}`} key={image}>
                            <div className="pg-tour-copy">
                                <p className="pg-tour-eyebrow font-mono"><Icon size={15} aria-hidden="true" /> {eyebrow}</p>
                                <h3>{title}</h3>
                                <p className="pg-tour-description">{description}</p>
                                <ul className="pg-tour-points">
                                    {points.map((point) => <li key={point}><Check size={16} aria-hidden="true" />{point}</li>)}
                                </ul>
                            </div>
                            <figure className="pg-tour-frame">
                                <div className="pg-tour-frame-bar font-mono">
                                    <span>PASSGEN <span aria-hidden="true">/</span> APP PREVIEW</span>
                                    <span className="pg-frame-status"><span aria-hidden="true" /> ENCRYPTED</span>
                                </div>
                                <Image
                                    src={image}
                                    alt={alt}
                                    width={width}
                                    height={height}
                                    sizes="(max-width: 900px) 100vw, 55vw"
                                    className="pg-tour-image"
                                />
                            </figure>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function DownloadSection({ downloadCount }: DownloadProps) {
    return (
        <section id="download" className="pg-download" aria-labelledby="pg-download-title">
            <div className="pg-shell">
                <div className="pg-download-panel">
                    <div className="pg-download-copy">
                        <p className="pg-eyebrow pg-eyebrow-light font-mono">TAKE BACK CONTROL</p>
                        <h2 id="pg-download-title">Make room for<br />peace of mind.</h2>
                        <p>Bring your passwords and developer secrets into a vault built around your privacy.</p>
                        <StoreLinks />
                        <DownloadProof downloadCount={downloadCount} />
                    </div>
                    <aside className="pg-premium-card" aria-labelledby="pg-premium-title">
                        <div className="pg-premium-heading">
                            <span className="pg-premium-icon"><Crown size={19} aria-hidden="true" /></span>
                            <div>
                                <p className="pg-premium-kicker font-mono">PASSGEN / PREMIUM</p>
                                <h3 id="pg-premium-title">PassGen Premium</h3>
                            </div>
                        </div>
                        <p className="pg-premium-price"><strong>$40</strong><span>one-time payment</span></p>
                        <ul className="pg-premium-benefits">
                            <li><Check size={16} aria-hidden="true" /><span>Unlimited passwords</span></li>
                            <li><Check size={16} aria-hidden="true" /><span>Cloud sync: Google Drive, OneDrive, S3 and Supabase</span></li>
                            <li><Check size={16} aria-hidden="true" /><span>Vault backup and restore</span></li>
                            <li><Check size={16} aria-hidden="true" /><span>Unlimited developer tools</span></li>
                        </ul>
                        <a className="pg-premium-cta" href="https://buy.polar.sh/polar_cl_Mx8gK1hRBp7XjCNUW73gpIGOreTLVOn5qDGl92ZuTEh" target="_blank" rel="noopener noreferrer">
                            Buy Premium — $40 <ArrowUpRight size={17} aria-hidden="true" />
                        </a>
                    </aside>
                </div>
                <div className="pg-download-footnote">
                    <span><ArrowDownToLine size={15} aria-hidden="true" /> Available from the Microsoft Store</span>
                    <a href="https://github.com/mDeploys/PassGen/releases" target="_blank" rel="noopener noreferrer">View release notes <ArrowUpRight size={14} aria-hidden="true" /></a>
                </div>
            </div>
        </section>
    );
}
