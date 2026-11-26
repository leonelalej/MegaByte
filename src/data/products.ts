import type { ImageMetadata } from 'astro';

import dellPro16pc16250Img from '../assets/products/dell-pro-16pc16250.jpg';
import hp15FdoxxxImg from '../assets/products/hp-15-fdoxxx.jpg';
import acerAspireA31524ptTactilImg from '../assets/products/acer-aspire-a315-24pt-tactil.jpg';
import hp17Cn3xxxImg from '../assets/products/hp-17-cn3xxx.jpg';
import dellLatitude5420Img from '../assets/products/dell-latitude-5420.jpg';
import hpEnvyX36016AdoxxxImg from '../assets/products/hp-envy-x360-16-adoxxx.jpg';
import hp255G10156inchImg from '../assets/products/hp-255-g10-15-6inch.jpg';
import lenovoIdeapad115iau7Img from '../assets/products/lenovo-ideapad-1-15iau7.jpg';
import dellVostro143430Img from '../assets/products/dell-vostro-14-3430.jpg';
import hp15Dy5xxxImg from '../assets/products/hp-15-dy5xxx.jpg';
import hp255G10Img from '../assets/products/hp-255-g10.jpg';
import hp15FcoxxxImg from '../assets/products/hp-15-fcoxxx.jpg';
import hpOmnibook315FnoxxxImg from '../assets/products/hp-omnibook3-15-fnoxxx.jpg';
import lenovoIdeapad115amn782vgImg from '../assets/products/lenovo-ideapad-1-15amn7-82vg.jpg';
import msiModern15B12moImg from '../assets/products/msi-modern-15-b12mo.jpg';
import hpEnvyX36015CpoxxxImg from '../assets/products/hp-envy-x360-15-cpoxxx.jpg';
import acerAspireA31524ptImg from '../assets/products/acer-aspire-a315-24pt.jpg';
import dellLatitude7420Img from '../assets/products/dell-latitude-7420.jpg';
import hp15Fcoxxx2Img from '../assets/products/hp-15-fcoxxx-2.jpg';
import dellLatitude5520Img from '../assets/products/dell-latitude-5520.jpg';
import hp15Fcoxxx3Img from '../assets/products/hp-15-fcoxxx-3.jpg';
import hp255G102Img from '../assets/products/hp-255-g10-2.jpg';
import hp14EmoxxxImg from '../assets/products/hp-14-emoxxx.jpg';
import dellLatitude54202Img from '../assets/products/dell-latitude-5420-2.jpg';
import dellLatitude3550Img from '../assets/products/dell-latitude-3550.jpg';
import lenovoIdeapad1i82qdImg from '../assets/products/lenovo-ideapad-1i-82qd.jpg';
import dellXps139305Img from '../assets/products/dell-xps-13-9305.jpg';
import lenovoIdeapadSlim315ian8Img from '../assets/products/lenovo-ideapad-slim3-15ian8.jpg';
import hp255G103Img from '../assets/products/hp-255-g10-3.jpg';
import lenovoIdeapad115amn7Img from '../assets/products/lenovo-ideapad-1-15amn7.jpg';
import dellLatitude3420Img from '../assets/products/dell-latitude-3420.jpg';
import hpElitebookG1iAiImg from '../assets/products/hp-elitebook-g1i-ai.jpg';
import hp15Fcoxxx4Img from '../assets/products/hp-15-fcoxxx-4.jpg';
import dellLatitude55202Img from '../assets/products/dell-latitude-5520-2.jpg';
import hp255G104Img from '../assets/products/hp-255-g10-4.jpg';
import dellLatitude74202Img from '../assets/products/dell-latitude-7420-2.jpg';
import dellInspiron153525Img from '../assets/products/dell-inspiron-15-3525.jpg';
import hpOmnibook516AgixxxImg from '../assets/products/hp-omnibook5-16-agixxx.jpg';
import dellLatitude55203Img from '../assets/products/dell-latitude-5520-3.jpg';
import acerNitroAnv1552Img from '../assets/products/acer-nitro-anv15-52.jpg';
import hp15FcoxxxTactilImg from '../assets/products/hp-15-fcoxxx-tactil.jpg';
import lenovo83leImg from '../assets/products/lenovo-83le.jpg';
import acerAspire3A31558Img from '../assets/products/acer-aspire-3-a315-58.jpg';
import acerAspireAg1551pImg from '../assets/products/acer-aspire-ag15-51p.jpg';
import acerNitroGamingAn51555Img from '../assets/products/acer-nitro-gaming-an515-55.jpg';
import hp15EfixxxImg from '../assets/products/hp-15-efixxx.jpg';
import dell15Dc15250Img from '../assets/products/dell-15-dc15250.jpg';
import lenovo82qdImg from '../assets/products/lenovo-82qd.jpg';
import microsoftSurface3Img from '../assets/products/microsoft-surface-3.jpg';
import acerNitroNl1671gImg from '../assets/products/acer-nitro-nl16-71g.jpg';
import lenovoIdeapad115amn72Img from '../assets/products/lenovo-ideapad-1-15amn7-2.jpg';
import dellLatitude74203Img from '../assets/products/dell-latitude-7420-3.jpg';
import hp17Cn0xxxImg from '../assets/products/hp-17-cn0xxx.jpg';
import dellInspiron145440Img from '../assets/products/dell-inspiron-14-5440.jpg';
import dellLatitude7410Img from '../assets/products/dell-latitude-7410.jpg';
import lenovoIdeapad115iau72Img from '../assets/products/lenovo-ideapad-1-15iau7-2.jpg';
import hpOmnibook315Fnoxxx2Img from '../assets/products/hp-omnibook3-15-fnoxxx-2.jpg';
import lenovoIdeapad114igl05Img from '../assets/products/lenovo-ideapad-1-14igl05.jpg';
import dellLatitude35502Img from '../assets/products/dell-latitude-3550-2.jpg';
import hp15Fcoxxx5Img from '../assets/products/hp-15-fcoxxx-5.jpg';
import macbookAirWithM2ModeloA2681Img from '../assets/products/macbook-air-with-m2-modelo-a2681.jpg';
import hp17Cp3xxxImg from '../assets/products/hp-17-cp3xxx.jpg';
import asusVivobookX1404vaImg from '../assets/products/asus-vivobook-x1404va.jpg';
import dellGamingG155515Img from '../assets/products/dell-gaming-g15-5515.jpg';
import dell15Dc15255Img from '../assets/products/dell-15-dc15255.jpg';
import acerAspireA31524pt2Img from '../assets/products/acer-aspire-a315-24pt-2.jpg';
import asusVivobookX1404zaImg from '../assets/products/asus-vivobook-x1404za.jpg';

export type Category =
  | 'Empresariales y Ultrabooks'
  | 'Uso Diario y Oficina'
  | 'Estudiantes y Esenciales'
  | 'Convertibles y Táctiles'
  | 'Gaming y Alto Rendimiento';

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Category;
  description: string;
  specs?: string[];
  price: number;
  image: ImageMetadata;
  inStock: boolean;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "dell-pro-16pc16250",
    slug: "dell-pro-16pc16250",
    name: "Dell Pro 16PC16250",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Pro 16PC16250 con Intel Core 3 100U, 8 GB DDR5, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core 3 100U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: Intel Graphics 128 MB","Sistema Operativo: Windows 11 Home"],
    price: 400,
    image: dellPro16pc16250Img,
    inStock: true,
    featured: true,
  },
  {
    id: "hp-15-fdoxxx",
    slug: "hp-15-fdoxxx",
    name: "HP 15-FDOXXX",
    brand: "HP",
    category: "Uso Diario y Oficina",
    description: "Laptop HP 15-FDOXXX con Intel Core 5-120U, 8 GB DDR4, 512 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: Intel Core 5-120U","Memoria RAM: 8 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 500,
    image: hp15FdoxxxImg,
    inStock: true,
  },
  {
    id: "acer-aspire-a315-24pt-tactil",
    slug: "acer-aspire-a315-24pt-tactil",
    name: "Acer Aspire A315-24PT Táctil",
    brand: "Acer",
    category: "Convertibles y Táctiles",
    description: "Laptop Acer Aspire A315-24PT Táctil con pantalla táctil impulsada por AMD Ryzen 5-7520U, 8 GB DDR5, 512 GB SSD. Versatilidad y comodidad para trabajar, estudiar o diseñar.",
    specs: ["Procesador: AMD Ryzen 5-7520U","Memoria RAM: 8 GB DDR5","Almacenamiento: 512 GB SSD","Gráficos: AMD Radeon Graphics (488 MB)","Sistema Operativo: Windows 11 Home","Pantalla: Táctil"],
    price: 450,
    image: acerAspireA31524ptTactilImg,
    inStock: true,
  },
  {
    id: "hp-17-cn3xxx",
    slug: "hp-17-cn3xxx",
    name: "HP 17-CN3XXX",
    brand: "HP",
    category: "Uso Diario y Oficina",
    description: "Laptop HP 17-CN3XXX con Intel Core i3-N305, 16 GB DDR4, 1 TB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: Intel Core i3-N305","Memoria RAM: 16 GB DDR4","Almacenamiento: 1 TB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 450,
    image: hp17Cn3xxxImg,
    inStock: true,
  },
  {
    id: "dell-latitude-5420",
    slug: "dell-latitude-5420",
    name: "Dell Latitude 5420",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 5420 con Intel Core i5-1135G7, 16 GB DDR4, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i5-1135G7","Memoria RAM: 16 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: Intel Iris Xe Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 350,
    image: dellLatitude5420Img,
    inStock: true,
  },
  {
    id: "hp-envy-x360-16-adoxxx",
    slug: "hp-envy-x360-16-adoxxx",
    name: "HP Envy x360 16-ADOXXX",
    brand: "HP",
    category: "Convertibles y Táctiles",
    description: "Laptop HP Envy x360 16-ADOXXX con pantalla táctil impulsada por AMD Ryzen 5-8640HS, 8 GB DDR5, 512 GB SSD. Versatilidad y comodidad para trabajar, estudiar o diseñar.",
    specs: ["Procesador: AMD Ryzen 5-8640HS","Memoria RAM: 8 GB DDR5","Almacenamiento: 512 GB SSD","Gráficos: AMD Radeon Graphics (382 MB)","Sistema Operativo: Windows 11 Home","Pantalla: Táctil"],
    price: 500,
    image: hpEnvyX36016AdoxxxImg,
    inStock: true,
    featured: true,
  },
  {
    id: "hp-255-g10-15-6inch",
    slug: "hp-255-g10-15-6inch",
    name: "HP 255 G10 15.6\"",
    brand: "HP",
    category: "Estudiantes y Esenciales",
    description: "Equipo HP 255 G10 15.6\" con AMD Ryzen 3-7320U, 8 GB DDR5, 256 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home"],
    price: 330,
    image: hp255G10156inchImg,
    inStock: true,
  },
  {
    id: "lenovo-ideapad-1-15iau7",
    slug: "lenovo-ideapad-1-15iau7",
    name: "Lenovo IdeaPad 1 15IAU7",
    brand: "Lenovo",
    category: "Uso Diario y Oficina",
    description: "Laptop Lenovo IdeaPad 1 15IAU7 con Intel Core i5-1235U, 8 GB DDR4, 512 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: Intel Core i5-1235U","Memoria RAM: 8 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel Iris Xe Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 400,
    image: lenovoIdeapad115iau7Img,
    inStock: true,
  },
  {
    id: "dell-vostro-14-3430",
    slug: "dell-vostro-14-3430",
    name: "Dell Vostro 14-3430",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Vostro 14-3430 con Intel Core i5-1335U, 8 GB, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i5-1335U","Memoria RAM: 8 GB","Almacenamiento: 256 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 400,
    image: dellVostro143430Img,
    inStock: true,
  },
  {
    id: "hp-15-dy5xxx",
    slug: "hp-15-dy5xxx",
    name: "HP 15-DY5XXX",
    brand: "HP",
    category: "Estudiantes y Esenciales",
    description: "Equipo HP 15-DY5XXX con Intel Core i3-1215U, 8 GB DDR4, 128 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: Intel Core i3-1215U","Memoria RAM: 8 GB DDR4","Almacenamiento: 128 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 270,
    image: hp15Dy5xxxImg,
    inStock: true,
  },
  {
    id: "hp-255-g10",
    slug: "hp-255-g10",
    name: "HP 255 G10",
    brand: "HP",
    category: "Estudiantes y Esenciales",
    description: "Equipo HP 255 G10 con AMD Ryzen 3-7320U, 8 GB DDR5, 256 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home"],
    price: 330,
    image: hp255G10Img,
    inStock: true,
  },
  {
    id: "hp-15-fcoxxx",
    slug: "hp-15-fcoxxx",
    name: "HP 15-FCOXXX",
    brand: "HP",
    category: "Estudiantes y Esenciales",
    description: "Equipo HP 15-FCOXXX con AMD Ryzen 3-7320U, 8 GB, 256 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 8 GB","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home"],
    price: 320,
    image: hp15FcoxxxImg,
    inStock: true,
  },
  {
    id: "hp-omnibook3-15-fnoxxx",
    slug: "hp-omnibook3-15-fnoxxx",
    name: "HP OmniBook 3 15-FNOXXX",
    brand: "HP",
    category: "Empresariales y Ultrabooks",
    description: "Equipo HP OmniBook 3 15-FNOXXX con AMD Ryzen AI 5 330W, 16 GB DDR5, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: AMD Ryzen AI 5 330W","Memoria RAM: 16 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon 820M Graphics (512 MB)","Sistema Operativo: Windows 11 Home"],
    price: 700,
    image: hpOmnibook315FnoxxxImg,
    inStock: true,
  },
  {
    id: "lenovo-ideapad-1-15amn7-82vg",
    slug: "lenovo-ideapad-1-15amn7-82vg",
    name: "Lenovo IdeaPad 1-15AMN7/82VG",
    brand: "Lenovo",
    category: "Uso Diario y Oficina",
    description: "Laptop Lenovo IdeaPad 1-15AMN7/82VG con AMD Ryzen 5-7520U, 8 GB DDR5, 256 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: AMD Ryzen 5-7520U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon 610M 2 GB","Sistema Operativo: Windows 11 Home"],
    price: 360,
    image: lenovoIdeapad115amn782vgImg,
    inStock: true,
  },
  {
    id: "msi-modern-15-b12mo",
    slug: "msi-modern-15-b12mo",
    name: "MSI Modern 15-B12MO",
    brand: "MSI",
    category: "Empresariales y Ultrabooks",
    description: "Equipo MSI Modern 15-B12MO con Intel Core i5-1235U, 16 GB DDR4, 512 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i5-1235U","Memoria RAM: 16 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel Iris Xe Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 480,
    image: msiModern15B12moImg,
    inStock: true,
  },
  {
    id: "hp-envy-x360-15-cpoxxx",
    slug: "hp-envy-x360-15-cpoxxx",
    name: "HP Envy x360 15 CPOXXX",
    brand: "HP",
    category: "Convertibles y Táctiles",
    description: "Laptop HP Envy x360 15 CPOXXX con pantalla táctil impulsada por AMD Ryzen 5-2500U, 8 GB DDR4, 256 GB SSD. Versatilidad y comodidad para trabajar, estudiar o diseñar.",
    specs: ["Procesador: AMD Ryzen 5-2500U","Memoria RAM: 8 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Vega 8 Graphics (2 GB)","Sistema Operativo: Windows 11 Home","Pantalla: Táctil"],
    price: 260,
    image: hpEnvyX36015CpoxxxImg,
    inStock: true,
  },
  {
    id: "acer-aspire-a315-24pt",
    slug: "acer-aspire-a315-24pt",
    name: "Acer Aspire A315-24PT",
    brand: "Acer",
    category: "Uso Diario y Oficina",
    description: "Laptop Acer Aspire A315-24PT con AMD Ryzen 5-7520U, 16 GB DDR5, 1 TB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: AMD Ryzen 5-7520U","Memoria RAM: 16 GB DDR5","Almacenamiento: 1 TB SSD","Gráficos: AMD Radeon Graphics (488 MB)","Sistema Operativo: Windows 11 Home"],
    price: 550,
    image: acerAspireA31524ptImg,
    inStock: true,
  },
  {
    id: "dell-latitude-7420",
    slug: "dell-latitude-7420",
    name: "Dell Latitude 7420",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 7420 con Intel Core i7-1185G7, 32 GB DDR4, 512 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i7-1185G7","Memoria RAM: 32 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel Iris Xe Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 480,
    image: dellLatitude7420Img,
    inStock: true,
    featured: true,
  },
  {
    id: "hp-15-fcoxxx-2",
    slug: "hp-15-fcoxxx-2",
    name: "HP 15-FCOXXX Táctil",
    brand: "HP",
    category: "Convertibles y Táctiles",
    description: "Laptop HP 15-FCOXXX Táctil con pantalla táctil impulsada por AMD Ryzen 3-7320U, 8 GB DDR5, 128 GB SSD. Versatilidad y comodidad para trabajar, estudiar o diseñar.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 8 GB DDR5","Almacenamiento: 128 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home","Pantalla: Táctil"],
    price: 300,
    image: hp15Fcoxxx2Img,
    inStock: true,
  },
  {
    id: "dell-latitude-5520",
    slug: "dell-latitude-5520",
    name: "Dell Latitude 5520",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 5520 con Intel Core i7-1185G7, 16 GB DDR4, 512 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i7-1185G7","Memoria RAM: 16 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel Iris Xe Graphics 128 MB","Sistema Operativo: Windows 11 Home"],
    price: 420,
    image: dellLatitude5520Img,
    inStock: true,
  },
  {
    id: "hp-15-fcoxxx-3",
    slug: "hp-15-fcoxxx-3",
    name: "HP 15-FCOXXX",
    brand: "HP",
    category: "Uso Diario y Oficina",
    description: "Laptop HP 15-FCOXXX con AMD Ryzen 5-7520U, 8 GB DDR5, 256 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: AMD Ryzen 5-7520U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home"],
    price: 390,
    image: hp15Fcoxxx3Img,
    inStock: true,
  },
  {
    id: "hp-255-g10-2",
    slug: "hp-255-g10-2",
    name: "HP 255 G10",
    brand: "HP",
    category: "Estudiantes y Esenciales",
    description: "Equipo HP 255 G10 con AMD Ryzen 3-7320U, 8 GB DDR5, 256 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home"],
    price: 330,
    image: hp255G102Img,
    inStock: true,
  },
  {
    id: "hp-14-emoxxx",
    slug: "hp-14-emoxxx",
    name: "HP 14 EMOXXX",
    brand: "HP",
    category: "Estudiantes y Esenciales",
    description: "Equipo HP 14 EMOXXX con AMD Ryzen 3-7320U, 4 GB DDR5, 128 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 4 GB DDR5","Almacenamiento: 128 GB SSD","Gráficos: AMD Radeon Graphics (231 MB)","Sistema Operativo: Windows 11 Home"],
    price: 220,
    image: hp14EmoxxxImg,
    inStock: true,
  },
  {
    id: "dell-latitude-5420-2",
    slug: "dell-latitude-5420-2",
    name: "Dell Latitude 5420",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 5420 con Intel Core i5-1135G7, 16 GB DDR4, 128 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i5-1135G7","Memoria RAM: 16 GB DDR4","Almacenamiento: 128 GB SSD","Gráficos: Intel Iris Xe Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 340,
    image: dellLatitude54202Img,
    inStock: true,
  },
  {
    id: "dell-latitude-3550",
    slug: "dell-latitude-3550",
    name: "Dell Latitude 3550",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 3550 con Intel Core i3-1315U, 8 GB DDR5, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i3-1315U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 380,
    image: dellLatitude3550Img,
    inStock: true,
  },
  {
    id: "lenovo-ideapad-1i-82qd",
    slug: "lenovo-ideapad-1i-82qd",
    name: "Lenovo IdeaPad 1i-82QD Táctil",
    brand: "Lenovo",
    category: "Convertibles y Táctiles",
    description: "Laptop Lenovo IdeaPad 1i-82QD Táctil con pantalla táctil impulsada por Intel Core i3-1215U, 8 GB DDR4, 256 GB SSD. Versatilidad y comodidad para trabajar, estudiar o diseñar.",
    specs: ["Procesador: Intel Core i3-1215U","Memoria RAM: 8 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: Intel UHD Graphics 128 MB","Sistema Operativo: Windows 11 Home","Pantalla: Táctil"],
    price: 300,
    image: lenovoIdeapad1i82qdImg,
    inStock: true,
  },
  {
    id: "dell-xps-13-9305",
    slug: "dell-xps-13-9305",
    name: "Dell XPS 13-9305",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell XPS 13-9305 con Intel Core i7-1165G7, 16 GB DDR4, 512 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i7-1165G7","Memoria RAM: 16 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel Iris Xe Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 440,
    image: dellXps139305Img,
    inStock: true,
  },
  {
    id: "lenovo-ideapad-slim3-15ian8",
    slug: "lenovo-ideapad-slim3-15ian8",
    name: "Lenovo IdeaPad Slim3-15iAN8",
    brand: "Lenovo",
    category: "Estudiantes y Esenciales",
    description: "Equipo Lenovo IdeaPad Slim3-15iAN8 con Intel Core i3-N305, 8 GB DDR5, 256 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: Intel Core i3-N305","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 320,
    image: lenovoIdeapadSlim315ian8Img,
    inStock: true,
  },
  {
    id: "hp-255-g10-3",
    slug: "hp-255-g10-3",
    name: "HP 255 G10",
    brand: "HP",
    category: "Estudiantes y Esenciales",
    description: "Equipo HP 255 G10 con AMD Ryzen 3-7320U, 8 GB DDR5, 256 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics 486 MB","Sistema Operativo: Windows 11 Home"],
    price: 330,
    image: hp255G103Img,
    inStock: true,
  },
  {
    id: "lenovo-ideapad-1-15amn7",
    slug: "lenovo-ideapad-1-15amn7",
    name: "Lenovo IdeaPad 1-15AMN7",
    brand: "Lenovo",
    category: "Estudiantes y Esenciales",
    description: "Equipo Lenovo IdeaPad 1-15AMN7 con AMD Ryzen 3-7320U, 8 GB DDR5, 256 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics 2 GB","Sistema Operativo: Windows 11 Home"],
    price: 320,
    image: lenovoIdeapad115amn7Img,
    inStock: true,
  },
  {
    id: "dell-latitude-3420",
    slug: "dell-latitude-3420",
    name: "Dell Latitude 3420",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 3420 con Intel Core i5-1145G7, 16 GB DDR4, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i5-1145G7","Memoria RAM: 16 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: Intel Iris Xe Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 340,
    image: dellLatitude3420Img,
    inStock: true,
  },
  {
    id: "hp-elitebook-g1i-ai",
    slug: "hp-elitebook-g1i-ai",
    name: "HP EliteBook G1i-Ai",
    brand: "HP",
    category: "Empresariales y Ultrabooks",
    description: "Equipo HP EliteBook G1i-Ai con Intel Core Ultra7-255U, 16 GB DDR5, 512 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core Ultra7-255U","Memoria RAM: 16 GB DDR5","Almacenamiento: 512 GB SSD","Gráficos: Intel Graphics (128 MB)","Sistema Operativo: Windows 11 Pro"],
    price: 620,
    image: hpElitebookG1iAiImg,
    inStock: true,
    featured: true,
  },
  {
    id: "hp-15-fcoxxx-4",
    slug: "hp-15-fcoxxx-4",
    name: "HP 15-FCOXXX",
    brand: "HP",
    category: "Uso Diario y Oficina",
    description: "Laptop HP 15-FCOXXX con AMD Ryzen 5-7520U, 16 GB DDR5, 256 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: AMD Ryzen 5-7520U","Memoria RAM: 16 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home"],
    price: 450,
    image: hp15Fcoxxx4Img,
    inStock: true,
  },
  {
    id: "dell-latitude-5520-2",
    slug: "dell-latitude-5520-2",
    name: "Dell Latitude 5520",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 5520 con Intel Core i7-1185G7, 16 GB DDR4, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i7-1185G7","Memoria RAM: 16 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: Intel Iris Xe Graphics 128 MB","Sistema Operativo: Windows 11 Home"],
    price: 380,
    image: dellLatitude55202Img,
    inStock: true,
  },
  {
    id: "hp-255-g10-4",
    slug: "hp-255-g10-4",
    name: "HP 255 G10",
    brand: "HP",
    category: "Estudiantes y Esenciales",
    description: "Equipo HP 255 G10 con AMD Ryzen 3-7320U, 8 GB DDR5, 256 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon(TM) Graphics 486 MB","Sistema Operativo: Windows 11 Home"],
    price: 330,
    image: hp255G104Img,
    inStock: true,
  },
  {
    id: "dell-latitude-7420-2",
    slug: "dell-latitude-7420-2",
    name: "Dell Latitude 7420",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 7420 con Intel Core i5-1145G7, 16 GB DDR4, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i5-1145G7","Memoria RAM: 16 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: Intel Iris Xe Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 340,
    image: dellLatitude74202Img,
    inStock: true,
  },
  {
    id: "dell-inspiron-15-3525",
    slug: "dell-inspiron-15-3525",
    name: "Dell Inspiron 15-3525",
    brand: "Dell",
    category: "Uso Diario y Oficina",
    description: "Laptop Dell Inspiron 15-3525 con AMD Ryzen 5-5625U, 16 GB DDR4, 512 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: AMD Ryzen 5-5625U","Memoria RAM: 16 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: AMD Radeon Graphics (496 MB)","Sistema Operativo: Windows 11 Home"],
    price: 400,
    image: dellInspiron153525Img,
    inStock: true,
  },
  {
    id: "hp-omnibook5-16-agixxx",
    slug: "hp-omnibook5-16-agixxx",
    name: "HP OmniBook 5 16 AGIXXX",
    brand: "HP",
    category: "Empresariales y Ultrabooks",
    description: "Equipo HP OmniBook 5 16 AGIXXX con AMD Ryzen AI 7-350W, 16 GB DDR5, 512 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: AMD Ryzen AI 7-350W","Memoria RAM: 16 GB DDR5","Almacenamiento: 512 GB SSD","Gráficos: AMD Radeon Graphics 860M (2 GB)","Sistema Operativo: Windows 11 Home"],
    price: 780,
    image: hpOmnibook516AgixxxImg,
    inStock: true,
    featured: true,
  },
  {
    id: "dell-latitude-5520-3",
    slug: "dell-latitude-5520-3",
    name: "Dell Latitude 5520",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 5520 con Intel Core i5-1135G7, 16 GB DDR4, 512 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i5-1135G7","Memoria RAM: 16 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel Iris Xe Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 400,
    image: dellLatitude55203Img,
    inStock: true,
  },
  {
    id: "acer-nitro-anv15-52",
    slug: "acer-nitro-anv15-52",
    name: "Acer Nitro ANV15-52",
    brand: "Acer",
    category: "Gaming y Alto Rendimiento",
    description: "Laptop Acer Nitro ANV15-52 equipada con Intel Core i5-13420H, 16 GB DDR4, 512 GB SSD y Intel UHD Graphics (128 MB) GPU RTX 5050. Potencia dedicada para gaming competitivo, renderizado y multitarea intensiva.",
    specs: ["Procesador: Intel Core i5-13420H","Memoria RAM: 16 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel UHD Graphics (128 MB) GPU RTX 5050","Sistema Operativo: Windows 11 Home"],
    price: 950,
    image: acerNitroAnv1552Img,
    inStock: true,
    featured: true,
  },
  {
    id: "hp-15-fcoxxx-tactil",
    slug: "hp-15-fcoxxx-tactil",
    name: "HP 15-FCOXXX Táctil",
    brand: "HP",
    category: "Convertibles y Táctiles",
    description: "Laptop HP 15-FCOXXX Táctil con pantalla táctil impulsada por AMD Ryzen 3-7320U, 8 GB DDR5, 256 GB SSD. Versatilidad y comodidad para trabajar, estudiar o diseñar.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home","Pantalla: Táctil"],
    price: 330,
    image: hp15FcoxxxTactilImg,
    inStock: true,
  },
  {
    id: "lenovo-83le",
    slug: "lenovo-83le",
    name: "Lenovo 83LE",
    brand: "Lenovo",
    category: "Estudiantes y Esenciales",
    description: "Equipo Lenovo 83LE con Intel N150, 4 GB DDR5, 128 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: Intel N150","Memoria RAM: 4 GB DDR5","Almacenamiento: 128 GB SSD","Gráficos: Intel Graphics (128 MB)","Sistema Operativo: Windows 10 Home"],
    price: 180,
    image: lenovo83leImg,
    inStock: true,
  },
  {
    id: "acer-aspire-3-a315-58",
    slug: "acer-aspire-3-a315-58",
    name: "Acer Aspire 3-A315-58",
    brand: "Acer",
    category: "Estudiantes y Esenciales",
    description: "Equipo Acer Aspire 3-A315-58 con Intel Core i3-1115G4, 8 GB DDR4, 256 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: Intel Core i3-1115G4","Memoria RAM: 8 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: Intel UHD Graphics 128 MB","Sistema Operativo: Windows 11 Home"],
    price: 250,
    image: acerAspire3A31558Img,
    inStock: true,
  },
  {
    id: "acer-aspire-ag15-51p",
    slug: "acer-aspire-ag15-51p",
    name: "Acer Aspire AG15-51P",
    brand: "Acer",
    category: "Uso Diario y Oficina",
    description: "Laptop Acer Aspire AG15-51P con Intel Core i5-1334U, 8 GB DDR4, 256 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: Intel Core i5-1334U","Memoria RAM: 8 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 400,
    image: acerAspireAg1551pImg,
    inStock: true,
  },
  {
    id: "acer-nitro-gaming-an515-55",
    slug: "acer-nitro-gaming-an515-55",
    name: "Acer Nitro Gaming AN515-55",
    brand: "Acer",
    category: "Gaming y Alto Rendimiento",
    description: "Laptop Acer Nitro Gaming AN515-55 equipada con Intel Core i5-10300H, 16 GB DDR4, 256 GB SSD y GPU GTX 1650 4 GB. Potencia dedicada para gaming competitivo, renderizado y multitarea intensiva.",
    specs: ["Procesador: Intel Core i5-10300H","Memoria RAM: 16 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: GPU GTX 1650 4 GB","Sistema Operativo: Windows 11 Home"],
    price: 520,
    image: acerNitroGamingAn51555Img,
    inStock: true,
  },
  {
    id: "hp-15-efixxx",
    slug: "hp-15-efixxx",
    name: "HP 15 EFIXXX Táctil",
    brand: "HP",
    category: "Convertibles y Táctiles",
    description: "Laptop HP 15 EFIXXX Táctil con pantalla táctil impulsada por AMD Ryzen 3-3250U, 8 GB DDR4, 256 GB SSD. Versatilidad y comodidad para trabajar, estudiar o diseñar.",
    specs: ["Procesador: AMD Ryzen 3-3250U","Memoria RAM: 8 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics 2 GB","Sistema Operativo: Windows 11 Home","Pantalla: Táctil"],
    price: 250,
    image: hp15EfixxxImg,
    inStock: true,
  },
  {
    id: "dell-15-dc15250",
    slug: "dell-15-dc15250",
    name: "Dell 15 DC15250",
    brand: "Dell",
    category: "Uso Diario y Oficina",
    description: "Laptop Dell 15 DC15250 con Intel Core 3 100U, 8 GB DDR4, 512 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: Intel Core 3 100U","Memoria RAM: 8 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel Graphics 128 MB","Sistema Operativo: Windows 11 Home"],
    price: 420,
    image: dell15Dc15250Img,
    inStock: true,
  },
  {
    id: "lenovo-82qd",
    slug: "lenovo-82qd",
    name: "Lenovo 82QD Táctil",
    brand: "Lenovo",
    category: "Convertibles y Táctiles",
    description: "Laptop Lenovo 82QD Táctil con pantalla táctil impulsada por Intel Core i3-1215U, 8 GB DDR4, 256 GB SSD. Versatilidad y comodidad para trabajar, estudiar o diseñar.",
    specs: ["Procesador: Intel Core i3-1215U","Memoria RAM: 8 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home","Pantalla: Táctil"],
    price: 300,
    image: lenovo82qdImg,
    inStock: true,
  },
  {
    id: "microsoft-surface-3",
    slug: "microsoft-surface-3",
    name: "Microsoft Surface 3",
    brand: "Microsoft",
    category: "Convertibles y Táctiles",
    description: "Laptop Microsoft Surface 3 con pantalla táctil impulsada por Intel Core i5-1035G7, 8 GB DDR4, 128 GB SSD. Versatilidad y comodidad para trabajar, estudiar o diseñar.",
    specs: ["Procesador: Intel Core i5-1035G7","Memoria RAM: 8 GB DDR4","Almacenamiento: 128 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home","Pantalla: Táctil"],
    price: 240,
    image: microsoftSurface3Img,
    inStock: true,
  },
  {
    id: "acer-nitro-nl16-71g",
    slug: "acer-nitro-nl16-71g",
    name: "Acer Nitro NL16-71G",
    brand: "Acer",
    category: "Gaming y Alto Rendimiento",
    description: "Laptop Acer Nitro NL16-71G equipada con Intel Core i5-13420H, 8 GB DDR5, 512 GB SSD y NVIDIA GeForce RTX 3050 (6 GB). Potencia dedicada para gaming competitivo, renderizado y multitarea intensiva.",
    specs: ["Procesador: Intel Core i5-13420H","Memoria RAM: 8 GB DDR5","Almacenamiento: 512 GB SSD","Gráficos: NVIDIA GeForce RTX 3050 (6 GB)","Sistema Operativo: Windows 11 Home"],
    price: 730,
    image: acerNitroNl1671gImg,
    inStock: true,
  },
  {
    id: "lenovo-ideapad-1-15amn7-2",
    slug: "lenovo-ideapad-1-15amn7-2",
    name: "Lenovo IdeaPad 1-15AMN7",
    brand: "Lenovo",
    category: "Uso Diario y Oficina",
    description: "Laptop Lenovo IdeaPad 1-15AMN7 con AMD Ryzen 5-7520U, 8 GB DDR5, 256 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: AMD Ryzen 5-7520U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon 610M (2 GB)","Sistema Operativo: Windows 11 Home"],
    price: 390,
    image: lenovoIdeapad115amn72Img,
    inStock: true,
  },
  {
    id: "dell-latitude-7420-3",
    slug: "dell-latitude-7420-3",
    name: "Dell Latitude 7420",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 7420 con Intel Core i5-1145G7, 16 GB DDR4, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i5-1145G7","Memoria RAM: 16 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: Intel Iris Xe Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 340,
    image: dellLatitude74203Img,
    inStock: true,
  },
  {
    id: "hp-17-cn0xxx",
    slug: "hp-17-cn0xxx",
    name: "HP 17-CN0XXX",
    brand: "HP",
    category: "Estudiantes y Esenciales",
    description: "Equipo HP 17-CN0XXX con Intel Core i3-1125G4, 8 GB DDR4, 512 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: Intel Core i3-1125G4","Memoria RAM: 8 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 300,
    image: hp17Cn0xxxImg,
    inStock: true,
  },
  {
    id: "dell-inspiron-14-5440",
    slug: "dell-inspiron-14-5440",
    name: "Dell Inspiron 14-5440",
    brand: "Dell",
    category: "Uso Diario y Oficina",
    description: "Laptop Dell Inspiron 14-5440 con Intel Core i5-1334U, 8 GB DDR5, 512 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: Intel Core i5-1334U","Memoria RAM: 8 GB DDR5","Almacenamiento: 512 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 450,
    image: dellInspiron145440Img,
    inStock: true,
  },
  {
    id: "dell-latitude-7410",
    slug: "dell-latitude-7410",
    name: "Dell Latitude 7410",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 7410 con Intel Core i5-10310U, 16 GB DDR4, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i5-10310U","Memoria RAM: 16 GB DDR4","Almacenamiento: 256 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 310,
    image: dellLatitude7410Img,
    inStock: true,
  },
  {
    id: "lenovo-ideapad-1-15iau7-2",
    slug: "lenovo-ideapad-1-15iau7-2",
    name: "Lenovo IdeaPad 1-15IAU7",
    brand: "Lenovo",
    category: "Uso Diario y Oficina",
    description: "Laptop Lenovo IdeaPad 1-15IAU7 con Intel Core i5-1235U, 8 GB DDR4, 512 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: Intel Core i5-1235U","Memoria RAM: 8 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: Intel UHD Graphics 128 MB","Sistema Operativo: Windows 11 Home"],
    price: 400,
    image: lenovoIdeapad115iau72Img,
    inStock: true,
  },
  {
    id: "hp-omnibook3-15-fnoxxx-2",
    slug: "hp-omnibook3-15-fnoxxx-2",
    name: "HP OmniBook 3 15 FNOXXX",
    brand: "HP",
    category: "Empresariales y Ultrabooks",
    description: "Equipo HP OmniBook 3 15 FNOXXX con AMD Ryzen AI 5 340W, 16 GB DDR5, 512 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: AMD Ryzen AI 5 340W","Memoria RAM: 16 GB DDR5","Almacenamiento: 512 GB SSD","Gráficos: AMD Radeon Graphics 840M (512 MB)","Sistema Operativo: Windows 11 Home"],
    price: 700,
    image: hpOmnibook315Fnoxxx2Img,
    inStock: true,
  },
  {
    id: "lenovo-ideapad-1-14igl05",
    slug: "lenovo-ideapad-1-14igl05",
    name: "Lenovo IdeaPad 1-14IGL05",
    brand: "Lenovo",
    category: "Estudiantes y Esenciales",
    description: "Equipo Lenovo IdeaPad 1-14IGL05 con Intel Celeron N4020, 4 GB DDR4, 64 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: Intel Celeron N4020","Memoria RAM: 4 GB DDR4","Almacenamiento: 64 GB SSD","Gráficos: Intel UHD Graphics 128 MB","Sistema Operativo: Windows 11 Home"],
    price: 120,
    image: lenovoIdeapad114igl05Img,
    inStock: true,
  },
  {
    id: "dell-latitude-3550-2",
    slug: "dell-latitude-3550-2",
    name: "Dell Latitude 3550",
    brand: "Dell",
    category: "Empresariales y Ultrabooks",
    description: "Equipo Dell Latitude 3550 con Intel Core i5-1335U, 8 GB DDR5, 256 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Intel Core i5-1335U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: Intel UHD Graphics 128 MB","Sistema Operativo: Windows 11 Home"],
    price: 400,
    image: dellLatitude35502Img,
    inStock: true,
  },
  {
    id: "hp-15-fcoxxx-5",
    slug: "hp-15-fcoxxx-5",
    name: "HP 15-FCOXXX",
    brand: "HP",
    category: "Estudiantes y Esenciales",
    description: "Equipo HP 15-FCOXXX con AMD Ryzen 3-7320U, 8 GB DDR5, 256 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: AMD Ryzen 3-7320U","Memoria RAM: 8 GB DDR5","Almacenamiento: 256 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home"],
    price: 330,
    image: hp15Fcoxxx5Img,
    inStock: true,
  },
  {
    id: "macbook-air-with-m2-modelo-a2681",
    slug: "macbook-air-with-m2-modelo-a2681",
    name: "MacBook Air M2 (A2681)",
    brand: "Apple",
    category: "Empresariales y Ultrabooks",
    description: "Equipo MacBook Air M2 (A2681) con Apple M2, 8 GB, 512 GB SSD. Diseño ejecutivo y rendimiento confiable para productividad profesional, oficina y movilidad diaria.",
    specs: ["Procesador: Apple M2","Memoria RAM: 8 GB","Almacenamiento: 512 GB SSD","Sistema Operativo: macOS"],
    price: 700,
    image: macbookAirWithM2ModeloA2681Img,
    inStock: true,
    featured: true,
  },
  {
    id: "hp-17-cp3xxx",
    slug: "hp-17-cp3xxx",
    name: "HP 17-CP3XXX",
    brand: "HP",
    category: "Uso Diario y Oficina",
    description: "Laptop HP 17-CP3XXX con AMD Ryzen 5-7430U, 8 GB DDR4, 512 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: AMD Ryzen 5-7430U","Memoria RAM: 8 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home"],
    price: 390,
    image: hp17Cp3xxxImg,
    inStock: true,
  },
  {
    id: "asus-vivobook-x1404va",
    slug: "asus-vivobook-x1404va",
    name: "Asus VivoBook X1404VA",
    brand: "ASUS",
    category: "Uso Diario y Oficina",
    description: "Laptop Asus VivoBook X1404VA con Intel Core i3-1315U, 8 GB DDR4, 128 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: Intel Core i3-1315U","Memoria RAM: 8 GB DDR4","Almacenamiento: 128 GB SSD","Gráficos: Intel UHD Graphics (128 MB)","Sistema Operativo: Windows 11 Home"],
    price: 340,
    image: asusVivobookX1404vaImg,
    inStock: true,
  },
  {
    id: "dell-gaming-g15-5515",
    slug: "dell-gaming-g15-5515",
    name: "Dell Gaming G15-5515",
    brand: "Dell",
    category: "Gaming y Alto Rendimiento",
    description: "Laptop Dell Gaming G15-5515 equipada con AMD Ryzen 7 5800H, 8 GB DDR4, 512 GB SSD y GPU RTX 3050Ti (4 GB). Potencia dedicada para gaming competitivo, renderizado y multitarea intensiva.",
    specs: ["Procesador: AMD Ryzen 7 5800H","Memoria RAM: 8 GB DDR4","Almacenamiento: 512 GB SSD","Gráficos: GPU RTX 3050Ti (4 GB)","Sistema Operativo: Windows 11 Home"],
    price: 650,
    image: dellGamingG155515Img,
    inStock: true,
    featured: true,
  },
  {
    id: "dell-15-dc15255",
    slug: "dell-15-dc15255",
    name: "Dell 15 DC15255",
    brand: "Dell",
    category: "Uso Diario y Oficina",
    description: "Laptop Dell 15 DC15255 con AMD Ryzen 5-7520, 8 GB DDR5, 512 GB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: AMD Ryzen 5-7520","Memoria RAM: 8 GB DDR5","Almacenamiento: 512 GB SSD","Gráficos: AMD Radeon Graphics (486 MB)","Sistema Operativo: Windows 11 Home"],
    price: 430,
    image: dell15Dc15255Img,
    inStock: true,
  },
  {
    id: "acer-aspire-a315-24pt-2",
    slug: "acer-aspire-a315-24pt-2",
    name: "Acer Aspire A315-24PT",
    brand: "Acer",
    category: "Uso Diario y Oficina",
    description: "Laptop Acer Aspire A315-24PT con AMD Ryzen 5-7520U, 16 GB DDR5, 1 TB SSD. Desempeño ágil y fluido para trabajo remoto, gestión administrativa y entretenimiento diario.",
    specs: ["Procesador: AMD Ryzen 5-7520U","Memoria RAM: 16 GB DDR5","Almacenamiento: 1 TB SSD","Gráficos: AMD Radeon Graphics (489 MB)","Sistema Operativo: Windows 11 Home"],
    price: 550,
    image: acerAspireA31524pt2Img,
    inStock: true,
  },
  {
    id: "asus-vivobook-x1404za",
    slug: "asus-vivobook-x1404za",
    name: "Asus VivoBook X1404ZA",
    brand: "ASUS",
    category: "Estudiantes y Esenciales",
    description: "Equipo Asus VivoBook X1404ZA con Intel Core i3-1215U, 8 GB DDR4, 128 GB SSD. Opción práctica y accesible para estudios, clases virtuales, navegación y tareas cotidianas.",
    specs: ["Procesador: Intel Core i3-1215U","Memoria RAM: 8 GB DDR4","Almacenamiento: 128 GB SSD","Gráficos: Intel UHD Graphics 128 MB","Sistema Operativo: Windows 11 Home"],
    price: 280,
    image: asusVivobookX1404zaImg,
    inStock: true,
  }
];

const CATEGORY_ORDER: Category[] = [
  'Empresariales y Ultrabooks',
  'Uso Diario y Oficina',
  'Estudiantes y Esenciales',
  'Convertibles y Táctiles',
  'Gaming y Alto Rendimiento',
];

/**
 * Categorías dinámicamente extraídas del inventario activo, ordenadas por relevancia comercial.
 */
export const CATEGORIES: Category[] = Array.from(
  new Set(PRODUCTS.map((product) => product.category))
).sort((a, b) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b));

/**
 * Marcas disponibles dinámicamente extraídas del inventario.
 */
export const BRANDS: string[] = Array.from(
  new Set(PRODUCTS.map((product) => product.brand))
).sort((a, b) => a.localeCompare(b, 'es'));

/**
 * Formatea un precio en dólares estadounidenses (USD) para el catálogo de Megabyte.
 */
export function formatUsdPrice(price: number): string {
  const hasDecimals = !Number.isInteger(price);
  return `$${price.toLocaleString('en-US', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: Category): Product[] {
  return PRODUCTS.filter((product) => product.category === category);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((product) => product.featured);
}

export function getPriceBounds(): { min: number; max: number } {
  if (PRODUCTS.length === 0) return { min: 0, max: 0 };
  const prices = PRODUCTS.map((product) => product.price);
  return {
    min: Math.min(...prices),
    max: Math.max(...prices),
  };
}
