import Link from "next/link";

type Crumb = { label: string; href?: string };

export function PageHero({
  title,
  description,
  crumbs,
}: {
  title: string;
  description?: string;
  crumbs: Crumb[];
}) {
  return (
    <div className="page-hero">
      <div className="container">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb breadcrumb-sos mb-3">
            {crumbs.map((crumb, index) => {
              const last = index === crumbs.length - 1;
              return (
                <li
                  key={`${crumb.label}-${index}`}
                  className={`breadcrumb-item${last ? " active" : ""}`}
                  aria-current={last ? "page" : undefined}
                >
                  {crumb.href && !last ? (
                    <Link href={crumb.href}>{crumb.label}</Link>
                  ) : (
                    crumb.label
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        <h1 className="display-title mb-3" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
          {title}
        </h1>
        {description ? <p className="mb-0 col-lg-8 lead fs-6">{description}</p> : null}
      </div>
    </div>
  );
}
