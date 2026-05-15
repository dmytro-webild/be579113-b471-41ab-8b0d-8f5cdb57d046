"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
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
          name: "Inicio",
          id: "#hero",
        },
        {
          name: "Sobre Nosotros",
          id: "#about",
        },
        {
          name: "Menú",
          id: "#products",
        },
        {
          name: "Reservas",
          id: "#contact",
        },
      ]}
      brandName="El Rincón de las Brasas"
      button={{
        text: "Reservar Ahora",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="La verdadera esencia del fuego"
      description="Descubre el sabor auténtico de carnes seleccionadas a la brasa en un ambiente acogedor y familiar. Reserva tu experiencia gastronómica hoy mismo."
      testimonials={[
        {
          name: "Carlos M.",
          handle: "@carlosm",
          testimonial: "Las mejores carnes a la brasa que he probado. Un trato excelente.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-restaurant_23-2148006698.jpg",
        },
        {
          name: "Lucía P.",
          handle: "@luciap",
          testimonial: "El ambiente y el sabor de la brasa son inigualables. Volveremos.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-woman-brown-bra-smiles-widely-eats-tasty-waffle-with-ice-cream-chocolate-sauce_197531-18186.jpg",
        },
        {
          name: "Javier S.",
          handle: "@javiers",
          testimonial: "Una experiencia gastronómica de diez. Recomendado al 100%.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-friends-shaking-hands_23-2148395404.jpg",
        },
        {
          name: "María D.",
          handle: "@mariad",
          testimonial: "Todo delicioso. La calidad de la carne se nota en cada bocado.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-woman-sitting-table-cafe-drinking-red-wine_496169-278.jpg",
        },
        {
          name: "Roberto G.",
          handle: "@robertog",
          testimonial: "El rincón perfecto para amantes de la carne. Servicio impecable.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/cafe-restaurants-coffee-shop-owners-retail-concept-close-up-cheeky-handsome-waiter-black-apron-barista-guarantee-quality-drinks-showing-okay-sign-smiling-pleased_1258-59319.jpg",
        },
      ]}
      buttons={[
        {
          text: "Reservar mesa",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-hand-cooking-meat_23-2148723233.jpg"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-happy-people-table_23-2149212128.jpg",
          alt: "Close up happy people at table",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-people-celebrating-engagement_23-2149212184.jpg",
          alt: "Close up people celebrating engagement",
        },
        {
          src: "http://img.b2bpic.net/free-photo/side-view-friends-eating-restaurant_23-2150491790.jpg",
          alt: "Side view friends eating at restaurant",
        },
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-friends-restaurant_23-2148395392.jpg",
          alt: "High angle friends at restaurant",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-couple-talking-each-other-lunch-time-restaurant-focus-is-woman-eating-sandwich_637285-1962.jpg",
          alt: "Happy couple talking to each other",
        },
      ]}
      avatarText="Más de 10,000 clientes satisfechos"
      marqueeItems={[
        {
          type: "text",
          text: "Carnes a la brasa",
        },
        {
          type: "text",
          text: "Ingredientes de temporada",
        },
        {
          type: "text",
          text: "Ambiente acogedor",
        },
        {
          type: "text",
          text: "Brasas naturales",
        },
        {
          type: "text",
          text: "Tradición familiar",
        },
      ]}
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
          "Sin procesos industriales",
          "Sin compromisos en la calidad",
          "Sin esperas innecesarias",
        ],
      }}
      positiveCard={{
        items: [
          "Carnes de origen local premium",
          "Técnicas de brasa tradicionales",
          "Servicio al cliente de proximidad",
        ],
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
          id: "p1",
          name: "Ribeye Premium",
          price: "28€",
          imageSrc: "http://img.b2bpic.net/free-photo/tasty-fresh-appetizing-meat-beef-grill-cooking-open-fire-grill-grid-nature-background-closeup_1220-1378.jpg",
        },
        {
          id: "p2",
          name: "Costillas de cordero",
          price: "24€",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-ribs-pineapple-tomato-spices-dry-apricot-side-view_141793-3144.jpg",
        },
        {
          id: "p3",
          name: "Verduras de temporada",
          price: "14€",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-cooked-bell-peppers-with-eggplants-green-desk_140725-61537.jpg",
        },
        {
          id: "p4",
          name: "Hamburguesa de autor",
          price: "18€",
          imageSrc: "http://img.b2bpic.net/free-photo/chicken-burger-with-onion-rings-cheddar_140725-1513.jpg",
        },
        {
          id: "p5",
          name: "Tabla de embutidos",
          price: "20€",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-baked-vegetables-potatoes-eggplants-fresh-off-oven-dark-space_140725-79609.jpg",
        },
        {
          id: "p6",
          name: "Pescado del día",
          price: "22€",
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-fish-tabacca-vegetable-mix_114579-1141.jpg",
        },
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
          id: "m1",
          value: "15+",
          description: "Años de experiencia",
        },
        {
          id: "m2",
          value: "10k+",
          description: "Clientes satisfechos",
        },
        {
          id: "m3",
          value: "50+",
          description: "Proveedores locales",
        },
      ]}
      title="Cifras que demuestran pasión"
      description="Años dedicados a perfeccionar el arte de la brasa."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          title: "Increíble",
          quote: "El mejor sitio de brasa.",
          name: "Sara G.",
          role: "Cliente habitual",
          imageSrc: "http://img.b2bpic.net/free-photo/man-presents-girl-ring_1398-4220.jpg",
        },
        {
          id: "t2",
          title: "Maravilloso",
          quote: "Calidad inigualable.",
          name: "Luis M.",
          role: "Foodie",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-coffee-cup_23-2149005429.jpg",
        },
        {
          id: "t3",
          title: "Experiencia top",
          quote: "Volveremos pronto.",
          name: "Ana R.",
          role: "Cliente",
          imageSrc: "http://img.b2bpic.net/free-photo/group-friends-dining-out_23-2149187164.jpg",
        },
        {
          id: "t4",
          title: "Sabor auténtico",
          quote: "Se nota la leña.",
          name: "Pedro H.",
          role: "Fan",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-people-party_23-2149882891.jpg",
        },
        {
          id: "t5",
          title: "Recomendable",
          quote: "Servicio impecable.",
          name: "Sofía C.",
          role: "Cliente",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-with-delicious-burger_23-2150347940.jpg",
        },
      ]}
      title="Lo que dicen nuestros clientes"
      description="Gracias por hacernos parte de vuestras mejores comidas."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contacto"
      title="Haz tu reserva ahora"
      description="Estamos listos para recibirte. Reserva tu mesa fácilmente y prepárate para disfrutar."
      imageSrc="http://img.b2bpic.net/free-photo/dining-room-background-zoom-calls_23-2149684443.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Navegación",
          items: [
            {
              label: "Inicio",
              href: "#hero",
            },
            {
              label: "Sobre nosotros",
              href: "#about",
            },
            {
              label: "Reservas",
              href: "#contact",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Política de Privacidad",
              href: "#",
            },
            {
              label: "Términos y Condiciones",
              href: "#",
            },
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
