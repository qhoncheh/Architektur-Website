export type ProjectCategory = "architecture" | "interior";

export type Project = {
  id: string;
  translationKey: string;
  titleKey: string;
  subtitleKey: string;
  landArea: string;
  builtArea: string;
  designTeam: { architect: string };
  year: { design: string; completion: string };
  textKey: string;
  categories: ProjectCategory[];
  images: string[];
  plans?: string[];
};

export const slides: Project[] = [
  {
    id: "villaKhezershahr",
    translationKey: "villaKhezershahr",
    titleKey: "project.villaKhezershahr.titleProject",
    subtitleKey: "project.villaKhezershahr.subtitle",
    categories: ["architecture"],
    landArea: "280",
    builtArea: "450",
    designTeam: { architect: "Ghazaleh Ataei" },
    year: { design: "2025", completion: "2026" },
    textKey: "project.villaKhezershahr.text",
    images: [
      "/projects/third/3-asli.jpg",
      "/projects/third/3.jpg",
      "/projects/third/33.jpg",
      "/projects/third/333.jpg",
      "/projects/third/3333.jpg",
    ],
  },
  {
    id: "Bedroom design",
    translationKey: "apartmentInterior",
    titleKey: "project.apartmentInterior.titleProject",
    subtitleKey: "project.apartmentInterior.subtitle",
    categories: ["interior"],
    landArea: "220",
    builtArea: "400",
    designTeam: { architect: "Ghazaleh Ataei" },
    year: { design: "2024", completion: "2025" },
    textKey: "project.apartmentInterior.text",
    images: [
      "/projects/second/2.jpg",
      "/projects/second/22.jpg",
      "/projects/second/222.jpg",
      "/projects/second/2222.jpg",
    ],
  },
  {
    id: "Living Roome Design",
    translationKey: "duplexElahieh",
    titleKey: "project.duplexElahieh.titleProject",
    subtitleKey: "project.duplexElahieh.subtitle",
    categories: ["interior"],
    landArea: "200",
    builtArea: "340",
    designTeam: { architect: "Ghazaleh Ataei" },
    year: { design: "2025", completion: "2025" },
    textKey: "project.duplexElahieh.text",
    images: [
      "/projects/first/0-double living room.jpg",
      "/projects/first/0-living room 01.jpg",
      "/projects/first/0-living room 2.jpg",
      "/projects/first/0-Tv wall.jpg",
    ],
  },
  {
    id: "Facade and in a modern villa",
    translationKey: "duplexKela",
    titleKey: "project.duplexKela.titleProject",
    subtitleKey: "project.duplexKela.subtitle",
    categories: ["architecture", "interior"],
    landArea: "90",
    builtArea: "180",
    designTeam: { architect: "Ghazaleh Ataei" },
    year: { design: "2025", completion: "2025" },
    textKey: "project.duplexKela.text",
    images: [
      "/projects/four/01.png",
      "/projects/four/02.png",
      "/projects/four/010.png",
      "/projects/four/11.png",
      "/projects/four/12.png",
      "/projects/four/020.png",
      "/projects/four/سردرکلارا (1).jpg",
      "/projects/four/سردرکلارا (3).jpg",
      "/projects/four/سردرکلارا (4).jpg",
    ],
  },
  {
    id: "Modern Residence",
    translationKey: "fifthProject",
    titleKey: "project.fifthProject.titleProject",
    subtitleKey: "project.fifthProject.subtitle",
    categories: ["architecture"],
    landArea: "350",
    builtArea: "520",
    designTeam: { architect: "Ghazaleh Ataei" },
    year: { design: "2026", completion: "2027" },
    textKey: "project.fifthProject.text",
    images: [
      "/projects/five/1.png",
      "/projects/five/2.png",
      "/projects/five/02.jpeg",
      "/projects/five/3.png",
      "/projects/five/03.jpeg",
      "/projects/five/4.png",
      "/projects/five/04.jpeg",
    ],
  },
  // {
  //   id: "basat",
  //   translationKey: "basat",
  //   titleKey: "project.basat.titleProject",
  //   subtitleKey: "project.basat.subtitle",
  //   categories: ["architecture"],
  //   landArea: "—",
  //   builtArea: "—",
  //   designTeam: { architect: "Ghazaleh Ataei" },
  //   year: { design: "—", completion: "—" },
  //   textKey: "project.basat.text",
  //   images: ["/10.jpg", "/1010.jpg", "/222.JPG"],
  // },
  {
    id: "six",
    translationKey: "sixProject",
    titleKey: "project.sixProject.titleProject",
    subtitleKey: "project.sixProject.subtitle",
    categories: ["architecture"],
    landArea: "500",
    builtArea: "250",
    designTeam: { architect: "Ghazaleh Ataei" },
    year: { design: "1405", completion: "1405" },
    textKey: "",
    images: [
      "/projects/six/فاینال سردر 01.jpg",
      "/projects/six/رندر نهایی- تیره.png",
      "/projects/six/رندر شب.png",
    ],
  },
];