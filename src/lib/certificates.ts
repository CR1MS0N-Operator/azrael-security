/** Credentials and verification pages supplied by the owner. */
interface Certificate {
  short: string;
  title: string;
  issuer: string;
  image: string;
  verification: string;
  featured: boolean;
  verificationNote?: string;
}

export const certificates: Certificate[] = [
  {
    short: "AD-RTS",
    title: "Active Directory Red Team Specialist",
    issuer: "CyberWarfare Labs",
    image: "/certificates/AD-RTS-Certificate.png",
    verification: "https://labs.cyberwarfare.live/credential/achievement/692075a2524427687600cad2",
    featured: true,
  },
  {
    short: "CAPT",
    title: "Certified Associate Penetration Tester",
    issuer: "HackViser",
    image: "/certificates/CAPT-Certificate.png",
    verification: "https://hackviser.com/verify?id=HV-CAPT-LXMFXN0L",
    featured: true,
  },
  {
    short: "COSJ",
    title: "Certified Offensive Security Junior",
    issuer: "RedTeam Ops",
    image: "/certificates/COSJ.png",
    verification: "https://redops-academy.coursestack.com/completion/8a600225d03bab30",
    verificationNote: "Issuer sign-in may be required.",
    featured: true,
  },
  {
    short: "Cyberdyne",
    title: "Operation Cyberdyne — Adversary Emulation / Capture the Flag",
    issuer: "Rogue Labs",
    image: "/certificates/Operation-Cyberdyne.webp",
    verification: "https://credsverse.com/credentials/d4f7cc4c-535a-45ba-8189-dbeef27d7512?preview=1",
    featured: true,
  },
];

export const homepageCertificates = certificates.filter((certificate) => certificate.featured);
