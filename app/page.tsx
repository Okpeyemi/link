import Image from "next/image";
import {
  Globe02Icon,
  Linkedin01Icon,
  Github01Icon,
  SmartPhone01Icon,
  ArrowRight01Icon,
} from "hugeicons-react";

const profile = {
  name: "Maqsoud TAWALIOU",
  tagline: "Agentic Engineer | Consultant IA",
  avatar: "/maqsoud.png",
};

const links = [
  {
    id: "portfolio",
    label: "Portfolio",
    description: "Découvrez mes projets",
    href: "https://maqsoud.tech",
    Icon: Globe02Icon,
    external: true,
    download: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    description: "Mon profil professionnel",
    href: "https://linkedin.com/in/maqsoudtawaliou",
    Icon: Linkedin01Icon,
    external: true,
    download: false,
  },
  {
    id: "github",
    label: "GitHub",
    description: "Mon code open source",
    href: "https://github.com/Okpeyemi",
    Icon: Github01Icon,
    external: true,
    download: false,
  },
  {
    id: "contact",
    label: "Enregistrer le contact",
    description: "Ajouter à mes contacts téléphoniques",
    href: "/contact.vcf",
    Icon: SmartPhone01Icon,
    external: false,
    download: true,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16 bg-background">
      {/* Profil */}
      <div className="mb-10 flex flex-col items-center gap-4">
        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white/20">
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={96}
            height={96}
            className="object-cover w-full h-full"
            priority
          />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            {profile.name}
          </h1>
          <p className="text-white/50 text-sm mt-1 font-medium">
            {profile.tagline}
          </p>
        </div>
      </div>

      {/* Liens */}
      <div className="w-full max-w-sm flex flex-col gap-3">
        {links.map(({ id, label, description, href, Icon, external, download }) => (
          <a
            key={id}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            download={download || undefined}
            className="group flex items-center gap-4 rounded-xl px-5 py-4 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-200 cursor-pointer"
          >
            <div className="flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-white/10 group-hover:bg-white/15 transition-colors">
              <Icon size={20} color="#ffffff" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-sm">{label}</p>
              <p className="text-white/40 text-xs mt-0.5">{description}</p>
            </div>
            <ArrowRight01Icon
              size={16}
              color="rgba(255,255,255,0.35)"
              className="group-hover:translate-x-1 transition-transform duration-200 flex-shrink-0"
            />
          </a>
        ))}
      </div>

      {/* Footer */}
      <p className="mt-12 text-white/20 text-xs font-medium tracking-wide text-center">
        © {new Date().getFullYear()} · {profile.name} · Tous droits réservés.
      </p>
    </main>
  );
}
