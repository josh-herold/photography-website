import { Link } from "react-router-dom";

export default function TextLink({ to, href, children, ...rest }) {
  const content = (
    <>
      {children}
      <span className="text-link__arrow" aria-hidden="true">
        →
      </span>
    </>
  );

  if (href) {
    return (
      <a className="text-link" href={href} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <Link className="text-link" to={to} {...rest}>
      {content}
    </Link>
  );
}
