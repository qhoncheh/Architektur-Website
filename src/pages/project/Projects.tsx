import { useEffect } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { slides } from "../../components/projects/projectsData";

const Projects = () => {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="projects-page">
      <section className="section-shell">
        <header className="projects-page-heading">
          <div>
            <span className="section-label">{t("projectsPage.kicker")}</span>
            <h1>{t("projectsPage.title")}</h1>
          </div>
          <p>{t("projectsPage.description")}</p>
        </header>

        <div className="project-grid">
          {slides.map((project, index) => (
            <Link
              to={`/project/${encodeURIComponent(project.id)}`}
              className={`project-card project-card-${index + 1}`}
              key={project.id}
            >
              <div className="project-image-wrap">
                <img
                  src={project.images[0]}
                  alt={t(project.titleKey)}
                  loading={index === 0 ? "eager" : "lazy"}
                />
                <span className="project-open" aria-hidden="true">↗</span>
                <span className="project-number">0{index + 1}</span>
              </div>
              <div className="project-caption">
                <div>
                  <h2>{t(project.titleKey)}</h2>
                  <p>{t(project.subtitleKey)}</p>
                </div>
                <span>{t(`project.${project.translationKey}.location`)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Projects;
