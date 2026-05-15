"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextAbout from '@/components/sections/about/TextAbout';
import { Flame } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="blurBottom"
        cardStyle="solid"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Inicio",          id: "#hero"},
        {
          name: "Sobre Nosotros",          id: "#about"},
        {
          name: "Menú",          id: "#products"},
        {
          name: "Reservas",          id: "#contact"},
      ]}
      brandName="El Rincón de las Brasas"
      button={{
        text: "Reservar Ahora",        href: "#contact"}}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars"}}
      title="La verdadera esencia del fuego"
      description="Descubre el sabor auténtico de carnes seleccionadas a la brasa en un ambiente acogedor y familiar. Reserva tu experiencia gastronómica hoy mismo."
      testimonials={[
        {
          name: "Carlos M.",          handle: "@carlosm",          testimonial: "Las mejores carnes a la brasa que he probado. Un trato excelente.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-restaurant_23-2148006698.jpg"},
        {
          name: "Lucía P.",          handle: "@luciap",          testimonial: "El ambiente y el sabor de la brasa son inigualables. Volveremos.",          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-woman-brown-bra-smiles-widely-eats-tasty-waffle-with-ice-cream-chocolate-sauce_197531-18186.jpg"},
      ]}
      buttons={[
        {
          text: "Reservar mesa",          href: "#contact"},
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-hand-cooking-meat_23-2148723233.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={true}
      title="Tradición que se siente en el aroma"
      tag="Nuestra Historia"
      tagIcon={Flame}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "Sin procesos industriales",          "Sin compromisos en la calidad"],
      }}
      positiveCard={{
        items: [
          "Carnes de origen local premium",          "Técnicas de brasa tradicionales"],
      }}
      title="Calidad en cada detalle"
      description="Nos comprometemos con la excelencia desde la elección del producto hasta el servicio en mesa."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",          name: "Ribeye Premium",          price: "28€",          imageSrc: "http://img.b2bpic.net/free-photo/tasty-fresh-appetizing-meat-beef-grill-cooking-open-fire-grill-grid-nature-background-closeup_1220-1378.jpg"},
        {
          id: "p2",          name: "Costillas de cordero",          price: "24€",          imageSrc: "http://img.b2bpic.net/free-photo/grilled-ribs-pineapple-tomato-spices-dry-apricot-side-view_141793-3144.jpg"},
      ]}
      title="Nuestra Carta"
      description="Platos seleccionados, preparados con mimo y fuego."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",          value: "15+",          description: "Años de experiencia"},
        {
          id: "m2",          value: "10k+",          description: "Clientes satisfechos"},
      ]}
      title="Cifras que demuestran pasión"
      description="Años dedicados a perfeccionar el arte de la brasa."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",          name: "Juan Perez",          date: "2025-01-15",          title: "Increíble",          quote: "El mejor sitio de brasa.",          tag: "5 estrellas",          avatarSrc: "http://img.b2bpic.net/free-photo/man-presents-girl-ring_1398-4220.jpg"},
        {
          id: "t2",          name: "Maria Gomez",          date: "2025-01-20",          title: "Maravilloso",          quote: "Calidad inigualable.",          tag: "5 estrellas",          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-coffee-cup_23-2149005429.jpg"}
      ]}
      title="Opiniones de clientes"
      description="Lo que nuestros comensales dicen de nosotros."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain"}}
      tag="Reservas"
      title="Haz tu reserva"
      description="Ubicados en el corazón de la ciudad. Abierto todos los días de 13:00 a 23:00. Llámanos al 912 345 678 para mesas grandes."
      imageSrc="http://img.b2bpic.net/free-photo/dining-room-background-zoom-calls_23-2149684443.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      columns={[
        {
          title: "Navegación",          items: [
            { label: "Inicio", href: "#hero" },
            { label: "Reservas", href: "#contact" },
          ],
        },
        {
          title: "Contacto",          items: [
            { label: "Calle Mayor 123", href: "#" },
            { label: "hola@brasas.com", href: "mailto:hola@brasas.com" },
          ],
        },
      ]}
      logoText="El Rincón de las Brasas"
      copyrightText="© 2025 El Rincón de las Brasas. Todos los derechos reservados."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
