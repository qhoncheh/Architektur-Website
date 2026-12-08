import { useState } from "react";
import { Card, Row, Col, Image } from "antd";
import type { ProjectGalleryProps } from "../../types/type";
import { useTranslation } from "react-i18next";

const ProjectGallery = ({ images, plans, title }: ProjectGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { t } = useTranslation();

  return (
    <div className="project-media">
      <Card
        bordered={false}
        style={{ background: "transparent", boxShadow: "none" }}
        styles={{ body: { background: "transparent", padding: 0 } }}
      >
        <Image.PreviewGroup items={images}>
          <div className="project-gallery-main">
            <Image
              src={images[activeIndex]}
              alt={`${title} ${activeIndex + 1}`}
              preview={{ mask: null }}
              className="w-full h-full object-cover"
            />
          </div>
        </Image.PreviewGroup>

        <Row gutter={[12, 12]}>
          {images.map((img, index) => {
            if (index === activeIndex) return null;

            return (
              <Col key={`${img}-${index}`} xs={12} sm={8} md={6}>
                <button
                  type="button"
                  className="project-gallery-thumb"
                  aria-label={`${title} ${index + 1}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <Image
                    src={img}
                    alt=""
                    preview={false}
                    className="w-full h-full object-cover"
                  />
                </button>
              </Col>
            );
          })}
        </Row>
      </Card>

      {plans && plans.length > 0 && (
        <section className="project-plans" aria-labelledby="project-plans-title">
          <h2 id="project-plans-title">{t("project.plansTitle")}</h2>
          <Image.PreviewGroup items={plans}>
            <div className="project-plans-grid">
              {plans.map((plan, index) => (
                <Image
                  key={plan}
                  src={plan}
                  alt={`${title} ${t("project.plansTitle")} ${index + 1}`}
                  className="project-plan-image"
                />
              ))}
            </div>
          </Image.PreviewGroup>
        </section>
      )}
    </div>
  );
};

export default ProjectGallery;
