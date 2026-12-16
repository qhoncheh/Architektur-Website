import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { slides } from "../../components/projects/projectsData";
import HomeAssistant from "../../components/layout/HomeAssistant";
import "./Home.css";

const Arrow = () => <span aria-hidden="true" className="arrow-icon">↗</span>;

const Home = () => {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [night, setNight] = useState(true);

  useEffect(() => {
    const hero = heroRef.current;
    const canvas = canvasRef.current;
    if (!hero || !canvas) return;

    hero.style.setProperty("--k", "1");
    hero.style.setProperty("--k2", "1");
    hero.style.setProperty("--sink", "0px");
    hero.style.setProperty("--dip", "0");

    const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    let uniforms: Record<string, WebGLUniformLocation | null> = {};
    if (gl) {
      const vertex = `#version 300 es
        void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}`;
      const fragment = `#version 300 es
        precision highp float;
        uniform vec2 R;uniform float T,S,K;out vec4 O;
        float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
        float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
        float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);p=mat2(.8,.6,-.6,.8)*p+5.3;for(int i=0;i<5;i++){s+=a*n(p);p=m*p;a*=.5;}return s;}
        float sm(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
        void main(){
          vec2 uv=gl_FragCoord.xy/R;uv.y=1.-uv.y;
          float asp=R.x/R.y;vec2 p=vec2(uv.x*asp,uv.y);float t=T*.05;
          vec2 w=vec2(fbm(p*1.3+vec2(t,-t*.6)),fbm(p*1.3+vec2(-t*.8,t)+7.));
          float d=fbm(p*1.9+w*1.7+vec2(t*1.6,-t*1.1+S*.5));
          float e=fbm(p*.9-w+vec2(-t,t*.5)+3.);
          float low=sm(.70,1.04,uv.y+(d-.5)*.34);
          float side=(smoothstep(.2,.0,uv.x+(e-.5)*.28)+smoothstep(.8,1.,uv.x+(e-.5)*.28));
          side*=smoothstep(.25,.6,uv.y)*.2;
          float wisps=smoothstep(.5,.78,d)*smoothstep(.22,.5,uv.y)*smoothstep(.86,.6,uv.y)*.18;
          float rest=clamp(low+side+wisps,0.,1.);
          float front=1.02-S*.68;
          float rise=sm(front-.02,front+.26,uv.y+(d-.5)*.5);
          float haze=S*(.3+.46*d);
          float a=clamp(max(rest,max(rise*.97,haze)),0.,1.);
          vec3 dayA=vec3(.97,.93,.84),dayB=vec3(.79,.78,.71);
          vec3 nitA=vec3(.40,.45,.57),nitB=vec3(.15,.19,.29);
          vec3 c=mix(mix(dayB,dayA,d*1.15),mix(nitB,nitA,d*1.1),K);
          vec2 q=(uv-vec2(.72,.74))*vec2(1.7,2.6);
          float porch=exp(-dot(q,q)*3.2);
          c=mix(c,vec3(.86,.55,.27),K*porch*.42*(1.-S));
          O=vec4(c*a,a);
        }`;
      const compile = (type: number, source: string) => {
        if (!gl) return null;
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        return shader;
      };
      const program = gl.createProgram();
      const vs = compile(gl.VERTEX_SHADER, vertex);
      const fs = compile(gl.FRAGMENT_SHADER, fragment);
      if (program && vs && fs) {
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.useProgram(program);
        ["R", "T", "S", "K"].forEach((name) => {
          uniforms[name] = gl.getUniformLocation(program, name);
        });
      }
    }

    const size = () => {
      if (!gl) return;
      const w = Math.round(Math.min(window.innerWidth, 960));
      const h = Math.round(w * window.innerHeight / window.innerWidth);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
    };
    size();
    window.addEventListener("resize", size);

    const SINK = 240;
    const RISE = 820;
    const DEPTH = 0.27;
    const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const smooth = (a: number, b: number, value: number) => {
      const x = clamp((value - a) / (b - a));
      return x * x * (3 - 2 * x);
    };
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 1;
    let target = 1;
    let from = 1;
    let start = -1000000;
    let animating = false;
    let swapped = true;
    let queue: boolean | null = null;

    const pick = (next: boolean) => {
      const nextValue = next ? 1 : 0;
      if (!reducedMotion && nextValue === target && queue === null) return;
      if (reducedMotion) {
        target = current = from = nextValue;
        setNight(next);
        hero.style.setProperty("--k", String(nextValue));
        hero.style.setProperty("--k2", String(nextValue));
        hero.style.setProperty("--sink", "0px");
        hero.style.setProperty("--dip", "0");
        return;
      }
      if (animating) {
        queue = next;
        return;
      }
      target = nextValue;
      from = current;
      start = performance.now();
      swapped = false;
      animating = true;
    };

    const data = (window as Window & { __lumenPick?: (next: boolean) => void });
    data.__lumenPick = pick;

    let frame = 0;
    const loop = (now: number) => {
      let sink = 0;
      let surge = 0;
      let dip = 0;
      let k2 = current;

      if (animating) {
        const elapsed = now - start;
        if (elapsed < SINK) {
          const x = elapsed / SINK;
          sink = x * x * (3 - 2 * x) * DEPTH;
        } else {
          if (!swapped) {
            swapped = true;
            setNight(target === 1);
          }
          const x = clamp((elapsed - SINK) / RISE);
          sink = Math.pow(1 - x, 3.4) * DEPTH;
        }
        surge = smooth(0, SINK * 0.92, elapsed) * (1 - smooth(SINK + 70, SINK + RISE * 0.92, elapsed));
        dip = smooth(30, 190, elapsed) * (1 - smooth(330, 720, elapsed));
        current = from + (target - from) * smooth(120, 520, elapsed);
        k2 = from + (target - from) * smooth(340, 760, elapsed);
        if (elapsed >= SINK + RISE) {
          animating = false;
          current = k2 = target;
          sink = surge = dip = 0;
          if (queue !== null && (queue ? 1 : 0) !== target) {
            const next = queue;
            queue = null;
            pick(next);
          } else {
            queue = null;
          }
        }
      }

      hero.style.setProperty("--sink", `${sink * window.innerHeight}px`);
      hero.style.setProperty("--k", current.toFixed(3));
      hero.style.setProperty("--k2", k2.toFixed(3));
      hero.style.setProperty("--dip", dip.toFixed(3));

      if (gl) {
        gl.uniform2f(uniforms.R, canvas.width, canvas.height);
        gl.uniform1f(uniforms.T, now / 1000);
        gl.uniform1f(uniforms.S, surge);
        gl.uniform1f(uniforms.K, current);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      frame = window.requestAnimationFrame(loop);
    };
    frame = window.requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("resize", size);
      window.cancelAnimationFrame(frame);
      delete data.__lumenPick;
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal-up, .reveal-image").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="home-page">
      <section className="lumen-hero" ref={heroRef} aria-label={t("home.heroLabel")}>
        <div className="lumen-sky" aria-hidden="true">
          <img src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040343_a73684b4-3f71-4613-a843-c8be80fb1211.png&amp;w=1600&amp;q=80" alt="" />
          <img className="lumen-sky-night" src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040308_f31964ab-ed8e-4ea4-90eb-3226c0859936.png&amp;w=1600&amp;q=80" alt="" />
        </div>
        <div className="lumen-home" aria-hidden="true">
          <div className={`lumen-set${night ? "" : " is-on"}`}>
            <div className="lumen-ground"><img src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040259_1be34093-835e-4de4-b3a8-f875e6a74591.png&amp;w=2560&amp;q=85" alt="" /></div>
            <img className="lumen-cutout" src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040416_e3b05fa4-cc80-4a43-afde-8a0a053933e9.png&amp;w=2560&amp;q=85" alt="A charcoal farmhouse with solar panels in soft morning light" />
          </div>
          <div className={`lumen-set${night ? " is-on" : ""}`}>
            <div className="lumen-ground"><img src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040211_c8fd4865-285e-4c1f-8a37-4bfe0771357b.png&amp;w=2560&amp;q=85" alt="" /></div>
            <img className="lumen-cutout" src="https://images.higgs.ai/?default=1&amp;output=webp&amp;url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261102_040415_2ab95096-8c39-449f-b36c-17c2813815a4.png&amp;w=2560&amp;q=85" alt="The same farmhouse at dusk with warm amber windows" />
          </div>
        </div>
        <div className="lumen-tilt" />
        <canvas className="lumen-fog" ref={canvasRef} aria-hidden="true" />
        <div className="lumen-ui">
          <header className="lumen-bar">
            <a className="lumen-logo" href="/" aria-label="Ghazaleh Ataei home">
              <svg viewBox="0 0 40 40" aria-hidden="true">
                <g className="lumen-rays">
                  <path id="lumen-ray" d="M18.3 3.5h3.4l.9 8.4h-5.2Z" />
                  {[30,60,90,120,150,180,210,240,270,300,330].map((rotation) => <use key={rotation} href="#lumen-ray" transform={`rotate(${rotation} 20 20)`} />)}
                </g>
              </svg>
              Ghazaleh Ataei
            </a>
            <ul className="lumen-links">
              <li><Link to="/projects">Projects</Link></li>
              <li><Link to="/#projects">Our Cases</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href="#intro">Resources</a></li>
            </ul>
            <div className="lumen-side"><Link to="/contact">Customers</Link><Link className="lumen-cta" to="/contact">Get an Instant Quote</Link></div>
          </header>
          {/* <h1><span className="lumen-line-one">$0 Electricity Bills</span><span><i>for the next</i> <span className="lumen-years">7 Years</span></span></h1> */}
          <div className="lumen-dock">
            <div className="lumen-toggle" role="group" aria-label="Time of day">
              <button className="lumen-morning" type="button" aria-pressed={!night} onClick={() => (window as Window & { __lumenPick?: (next: boolean) => void }).__lumenPick?.(false)}><b>ِDay</b><small></small></button>
              <button className="lumen-night" type="button" aria-pressed={night} onClick={() => (window as Window & { __lumenPick?: (next: boolean) => void }).__lumenPick?.(true)}><b>Night</b><small></small></button>
            </div>
            {/* <p className="lumen-caption">Forget the energy market, weather conditions and seasons. Our Smart<br />Controller guarantees you get no electricity bill for seven years.</p> */}
          </div>
        </div>
      </section>

      <section className="intro-section section-shell" id="intro">
        <div className="section-kicker reveal-up"><span>{t("home.approach")}</span><span>{t("home.approachTitle")}</span></div>
        <div className="intro-grid">
          <h2 className="reveal-up">{t("home.introTitle").split("|")[0]}<br /><em>{t("home.introTitle").split("|")[1]}</em></h2>
          <div className="intro-copy reveal-up">
            <p>{t("home.introText")}</p>
            <Link to="/about" className="text-link">{t("menu.about")} <Arrow /></Link>
          </div>
        </div>
        <div className="intro-note reveal-up"><span>{t("home.noteOne")}</span><span>{t("home.noteTwo")}</span></div>
      </section>

      <section className="projects-section section-shell" id="projects">
        <div className="section-heading reveal-up"><div><span className="section-label">{t("home.selected")}</span><h2>{t("home.selectedTitle").split("|")[0]}<br /><em>{t("home.selectedTitle").split("|")[1]}</em></h2></div></div>
        <div className="project-grid">
          {slides.slice(0, 4).map((project) => {
            const projectNumber = slides.indexOf(project) + 1;
            return (
            <Link
              to={`/project/${encodeURIComponent(project.id)}`}
              className={`project-card project-card-${projectNumber} reveal-up`}
              key={project.id}
              style={{ transitionDelay: `${(projectNumber - 1) * 120}ms` }}
            >
              <div className="project-image-wrap"><img src={project.images[0]} alt={t(project.titleKey)} loading={projectNumber === 1 ? "eager" : "lazy"} /><span className="project-open"><Arrow /></span><span className="project-number">0{projectNumber}</span></div>
              <div className="project-caption"><div><h3>{t(project.titleKey)}</h3><p>{t(project.subtitleKey)}</p></div><span>{t(`project.${project.translationKey}.location`)}</span></div>
            </Link>
            );
          })}
        </div>
        <div className="projects-actions">
          <Link to="/projects" className="all-projects-link">
            {t("home.viewAllProjects")} <Arrow />
          </Link>
        </div>
        <div className="projects-endnote reveal-up"><span>{t("home.projectsNote")}</span><span>{t("home.projectsEnd")}</span></div>
      </section>

      <section className="services-section">
        <div className="services-image reveal-image" />
        <div className="services-content reveal-up"><span className="section-label">{t("home.services")}</span><h2>{t("home.servicesTitle").split("|")[0]}<br /><em>{t("home.servicesTitle").split("|")[1]}</em></h2><p>{t("home.servicesText")}</p>
          <div className="service-list"><div className="reveal-up" style={{ transitionDelay: "100ms" }}><span>01</span><span>{t("home.serviceArchitecture")}</span><span>↗</span></div><div className="reveal-up" style={{ transitionDelay: "200ms" }}><span>02</span><span>{t("home.serviceInterior")}</span><span>↗</span></div><div className="reveal-up" style={{ transitionDelay: "300ms" }}><span>03</span><span>{t("home.serviceSpatial")}</span><span>↗</span></div></div>
        </div>
      </section>

      {/* <section className="contact-cta section-shell reveal-up"><span className="section-label">04 / HAVE A PROJECT IN MIND?</span><h2>Let’s make<br /><em>space for it.</em></h2><Link to="/contact" className="cta-link">TELL US ABOUT IT <Arrow /></Link><div className="cta-orbit" aria-hidden="true">GA</div></section> */}
      <HomeAssistant />
    </div>
  );
};

export default Home;
