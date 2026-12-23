import { useEffect } from "react";
import { Row, Col } from "antd";
import { useSearchParams } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from "react-i18next";
import { contactData } from "../../components/contact/data";
import ContactItem from "../../components/contact/Contact";
import { slides } from "../../components/projects/projectsData";
import { publicAsset } from "../../utils/publicAsset";
import "./Contact.css";

const Contact = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const requestedProject = slides.find((project) => project.id === searchParams.get("project"));
  const projectEmail = contactData.find((item) => item.type === "email");
  const projectTitle = requestedProject ? t(requestedProject.titleKey) : "";
  const emailSubject = requestedProject
    ? t("contact.projectEmailSubject", { project: projectTitle })
    : "";
  const emailBody = requestedProject
    ? t("contact.projectEmailBody", { project: projectTitle })
    : "";
  const gmailComposeUrl = new URL("https://mail.google.com/mail/");
  gmailComposeUrl.searchParams.set("view", "cm");
  gmailComposeUrl.searchParams.set("fs", "1");
  if (projectEmail) gmailComposeUrl.searchParams.set("to", projectEmail.value);
  gmailComposeUrl.searchParams.set("su", emailSubject);
  gmailComposeUrl.searchParams.set("body", emailBody);
  const photoUrl = publicAsset("113.png");

  useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: "ease-out-cubic",
      once: true,
    });
  }, []);

  return (
    <main className="contact-page">
      <section className="contact-section">
        <div className="contact-kicker" data-aos="fade-up">
          <span>{t("contact.kicker")}</span>
          <span>{t("contact.prompt")}</span>
        </div>
        <Row gutter={[64, 48]} align="middle" className="contact-grid">
          <Col xs={24} lg={12}>
            <div className="contact-copy" data-aos="fade-up">
              <span className="contact-eyebrow">{t("contact.eyebrow")}</span>
              <h1 className="sr-only">{t("ContactMe")}</h1>
              <p>{t("contact.text")}</p>
              {requestedProject && projectEmail && (
                <div className="contact-project-cta">
                  <p>{t("contact.projectPrompt", { project: t(requestedProject.titleKey) })}</p>
                  <a
                    className="contact-project-link"
                    href={gmailComposeUrl.toString()}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("contact.projectEmail")}
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    className="contact-project-fallback"
                    href={`${projectEmail.href}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`}
                  >
                    {t("contact.projectEmailFallback")}
                  </a>
                </div>
              )}
              <div className="contact-list">
                {contactData.map((item) => (
                  <ContactItem key={item.type} {...item} />
                ))}
              </div>
            </div>
          </Col>
          <Col xs={24} lg={12}>
            <figure className="contact-image" data-aos="fade-up" data-aos-delay="150">
              <img src={photoUrl} alt={t("contact.imageAlt")} />
              {/* <figcaption><span>{t("contact.location")}</span></figcaption> */}
            </figure>
          </Col>
        </Row>
      </section>
    </main>
  );
};

export default Contact;
