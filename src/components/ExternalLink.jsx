export default function ExternalLink({ href, children, className }) {
  const isHttp = href.startsWith("http://") || href.startsWith("https://");

  return (
    <a
      href={href}
      className={className}
      target={isHttp ? "_blank" : undefined}
      rel={isHttp ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
