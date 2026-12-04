export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/charan-dev-reddy-4b3130212/" },
  { label: "Instagram", href: "https://instagram.com/charandevreddy" },
  { label: "GitHub", href: "https://github.com/charandevreddy" },
];

export function SocialsSentence() {
  const [a, b, c] = socials;
  return (
    <p className="mt-6">
      Check me on socials{" "}
      <a target="_blank" rel="noopener noreferrer" href={a!.href}><u>{a!.label}</u></a>,{" "}
      <a target="_blank" rel="noopener noreferrer" href={b!.href}><u>{b!.label}</u></a>,{" "}
      {" and "}
      <a target="_blank" rel="noopener noreferrer" href={c!.href}><u>{c!.label}</u></a>.
    </p>
  );
}

export function Footer() {
  return (
    <div className="flex flex-col max-w-3xl mx-auto mb-8">
      <div className="flex flex-col sm:flex-row justify-evenly text-lg">
        {socials.map((s) => (
          <a key={s.label} target="_blank" rel="noopener noreferrer" href={s.href}><u>{s.label}</u></a>
        ))}
      </div>
    </div>
  );
}
