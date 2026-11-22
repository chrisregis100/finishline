import { InstallHelp } from "@/components/install-help";
import { Card, Mono } from "@/components/ui";

export const dynamic = "force-dynamic";

export default function InstallPage() {
  return (
    <main id="content" className="grid gap-4">
      <Mono>App</Mono>
      <h1 className="font-display text-4xl font-semibold">Install FinishLine</h1>
      <p className="text-muted">It runs as an app on your home screen. Today stays available offline, and a check-in you start offline waits until you&apos;re back.</p>
      <InstallHelp />
      <Card>
        <h2 className="font-semibold">iPhone and iPad</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted">
          <li>Open FinishLine in Safari.</li>
          <li>Tap Share.</li>
          <li>Tap Add to Home Screen.</li>
        </ol>
      </Card>
      <Card>
        <h2 className="font-semibold">Android</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-muted">
          <li>Open FinishLine in Chrome.</li>
          <li>Tap the menu.</li>
          <li>Tap Install app, or Add to Home screen.</li>
        </ol>
      </Card>
    </main>
  );
}
