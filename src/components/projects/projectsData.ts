import { publicAsset } from "../../utils/publicAsset";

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
      publicAsset("projects/third/3-asli.jpg"),
      publicAsset("projects/third/3.jpg"),
      publicAsset("projects/third/33.jpg"),
      publicAsset("projects/third/333.jpg"),
      publicAsset("projects/third/3333.jpg"),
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
      publicAsset("projects/second/2.jpg"),
      publicAsset("projects/second/22.jpg"),
      publicAsset("projects/second/222.jpg"),
      publicAsset("projects/second/2222.jpg"),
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
      publicAsset("projects/first/0-double living room.jpg"),
      publicAsset("projects/first/0-living room 01.jpg"),
      publicAsset("projects/first/0-living room 2.jpg"),
      publicAsset("projects/first/0-Tv wall.jpg"),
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
      publicAsset("projects/four/01.png"),
      publicAsset("projects/four/02.png"),
      publicAsset("projects/four/010.png"),
      publicAsset("projects/four/11.png"),
      publicAsset("projects/four/12.png"),
      publicAsset("projects/four/020.png"),
      publicAsset("projects/four/سردرکلارا (1).jpg"),
      publicAsset("projects/four/سردرکلارا (3).jpg"),
      publicAsset("projects/four/سردرکلارا (4).jpg"),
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
      publicAsset("projects/five/1.png"),
      publicAsset("projects/five/2.png"),
      publicAsset("projects/five/02.jpeg"),
      publicAsset("projects/five/3.png"),
      publicAsset("projects/five/03.jpeg"),
      publicAsset("projects/five/4.png"),
      publicAsset("projects/five/04.jpeg"),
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
      publicAsset("projects/six/03.jpg"),
      publicAsset("projects/six/02.png"),
      publicAsset("projects/six/01.png"),
    ],
  },
];