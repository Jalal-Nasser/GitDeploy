import { DownloadSection, FeatureSection, HeroSection, TourSection } from "./PageSections";

type GitHubRelease = {
    assets?: Array<{ download_count?: number | null }>;
};

async function getDownloadCount(): Promise<number | null> {
    try {
        const response = await fetch("https://api.github.com/repos/mDeploys/PassGen/releases", {
            headers: { Accept: "application/vnd.github+json" },
            next: { revalidate: 3600 },
        });

        if (!response.ok) return null;

        const releases = await response.json() as GitHubRelease[];
        if (!Array.isArray(releases)) return null;

        return releases.reduce(
            (releaseTotal, release) => releaseTotal + (release.assets ?? []).reduce(
                (assetTotal, asset) => assetTotal + (asset.download_count ?? 0),
                0,
            ),
            0,
        );
    } catch {
        return null;
    }
}

export default async function PassGenPage() {
    const downloadCount = await getDownloadCount();

    return (
        <main className="pg-page">
            <HeroSection downloadCount={downloadCount} />
            <FeatureSection />
            <TourSection />
            <DownloadSection downloadCount={downloadCount} />
        </main>
    );
}
