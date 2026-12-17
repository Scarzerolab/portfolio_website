import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="flex items-center justify-between gap-2 border-t border-line pt-6 text-[13px]">
      <p className="text-muted">© 2026 {site.profile.nameLines.join(" ")}</p>
      <a href="#top" className="font-semibold text-ink">
        Back to top ↑
      </a>
    </footer>
  );
}
