import Image from "next/image";
import Link from "next/link";
import { getPrimaryUnit, siteConfig } from "@/config/site";
import { unitWhatsAppUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const primary = getPrimaryUnit();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-3">
            <Image
              src="/logo-sos.png"
              alt="SOS Mangueiras e Conexões"
              width={160}
              height={122}
              style={{ width: "auto", height: 64 }}
            />
            <p className="mt-3 mb-2">{siteConfig.name}</p>
            <p className="muted-note mb-3">
              Oficina e fornecimento para linha leve e pesada: mangueiras,
              conexões, prensagem, torno e solda.
            </p>
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="bi bi-instagram me-2" aria-hidden="true" />
              {siteConfig.instagram.label}
            </a>
          </div>

          <div className="col-6 col-lg-2">
            <h2 className="footer-title h6">Institucional</h2>
            <ul className="list-unstyled d-grid gap-2 mb-0">
              {siteConfig.nav
                .filter((item) => item.label !== "Serviços")
                .map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h2 className="footer-title h6">Serviços</h2>
            <ul className="list-unstyled d-grid gap-2 mb-0">
              {siteConfig.services.map((service) => (
                <li key={service.slug}>
                  <Link href={service.href}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-4">
            <h2 className="footer-title h6">Unidades e contato</h2>
            <div className="d-grid gap-3">
              {siteConfig.units.map((unit) => (
                <div key={unit.id}>
                  <strong>
                    {unit.label}
                    {unit.isPrimary ? " · principal" : ""}
                  </strong>
                  <p className="small mb-1">{unit.addressLine}</p>
                  <div className="d-flex flex-wrap gap-2 small">
                    <a
                      href={unitWhatsAppUrl(unit.id)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-whatsapp me-1" aria-hidden="true" />
                      {unit.contactCta}
                    </a>
                    <a
                      href={unit.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Como chegar
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <p className="small muted-note mt-3 mb-0">
              WhatsApp principal do site: {primary.shortCity} (
              {primary.whatsappDisplay}).
            </p>
          </div>
        </div>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between gap-2 small">
          <p className="mb-0">
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="mb-0">
            {siteConfig.credit.textBefore}
            <a
              href={siteConfig.credit.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {siteConfig.credit.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
