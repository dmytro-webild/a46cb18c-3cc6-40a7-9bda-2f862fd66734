"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { DollarSign, TrendingUp, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="circleGradient"
        cardStyle="gradient-radial"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Início",
          id: "#hero",
        },
        {
          name: "Sobre",
          id: "#about",
        },
        {
          name: "Serviços",
          id: "#features",
        },
        {
          name: "Blog",
          id: "#blog",
        },
        {
          name: "Contacto",
          id: "#contact",
        },
      ]}
      brandName="MarketGrowth"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      background={{
        variant: "plain",
      }}
      title="Domine o Marketing Digital"
      description="Transforme a sua marca com estratégias digitais comprovadas que geram resultados reais. Comece a escalar hoje."
      buttons={[
        {
          text: "Começar Agora",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-glowing-digital-waveform_84443-86252.jpg",
          imageAlt: "Dashboard de Marketing",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/realistic-phone-studio-social-media-concept_23-2151459581.jpg",
          imageAlt: "Análise de métricas",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-modern-network-communications-background_1048-15564.jpg",
          imageAlt: "Rede digital",
        },
      ]}
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="O que é Marketing Digital?"
      description="O marketing digital é a forma de promover produtos ou serviços através da internet. Com estratégias de redes sociais, anúncios e conteúdo, posicionamos a sua empresa onde os seus clientes estão."
      imageSrc="http://img.b2bpic.net/free-photo/employee-reviews-statistics-laptop-while-he-works-development-strategy-online-ai-developer-professional-analyst-looking-marketing-information-reports-unicorn-business-open-space_482257-65814.jpg"
      imageAlt="Equipa de Marketing"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Redes Sociais",
          description: "Gestão estratégica para Instagram, Facebook e TikTok.",
          imageSrc: "http://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg",
          imageAlt: "Redes Sociais",
        },
        {
          title: "Anúncios Online",
          description: "Campanhas de alto impacto que convertem visitantes em clientes.",
          imageSrc: "http://img.b2bpic.net/free-photo/luminescent-technology-application_23-2151876480.jpg",
          imageAlt: "Anúncios",
        },
        {
          title: "Criação de Conteúdo",
          description: "Conteúdo magnético que atrai e retém a atenção do público.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-abstract-digital-connections-design-background_1048-16922.jpg",
          imageAlt: "Conteúdo",
        },
      ]}
      title="As Nossas Especialidades"
      description="Soluções completas para levar o seu negócio ao próximo nível digital."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          icon: TrendingUp,
          title: "Crescimento",
          value: "200%",
        },
        {
          id: "m2",
          icon: Users,
          title: "Novos Clientes",
          value: "5.000+",
        },
        {
          id: "m3",
          icon: DollarSign,
          title: "ROI Médio",
          value: "15x",
        },
      ]}
      title="Impacto Real"
      description="Resultados mensuráveis para o seu crescimento contínuo."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Ana Silva",
          role: "CEO",
          company: "TechStart",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-successful-middle-aged-business-leader_1262-4872.jpg",
        },
        {
          id: "2",
          name: "Carlos Mendes",
          role: "Fundador",
          company: "VendasUp",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/successful-man-pointing-camera-with-finger_1262-3118.jpg",
        },
        {
          id: "3",
          name: "Mariana Costa",
          role: "Marketing",
          company: "ModaStyle",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-office-holding-tablet_23-2148356266.jpg",
        },
        {
          id: "4",
          name: "Ricardo Neto",
          role: "Gerente",
          company: "AutoDrive",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/happy-young-professional-posing-office_1262-21170.jpg",
        },
        {
          id: "5",
          name: "Sofia Lima",
          role: "Especialista",
          company: "DigitalGrow",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-portrait-successful-goodlooking-young-professional-headhunter-female-entrepreneur-office-worker-beige-blazer-look-away-cross-hands-chest-confident-manage-own-business_197531-30576.jpg",
        },
      ]}
      title="O Que Dizem Sobre Nós"
      description="Veja o impacto das nossas estratégias no negócio dos nossos parceiros."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Preciso de um grande orçamento?",
          content: "Não! O marketing digital permite começar com valores ajustados à sua realidade.",
        },
        {
          id: "f2",
          title: "Qual a rede social ideal?",
          content: "Depende do seu nicho, mas estamos aqui para identificar onde o seu público-alvo passa mais tempo.",
        },
        {
          id: "f3",
          title: "Quanto tempo demora o resultado?",
          content: "Estratégias de marketing digital trazem resultados a curto, médio e longo prazo dependendo da estratégia aplicada.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/girl-sits-front-computer-with-notepads-books-top-view_169016-49314.jpg"
      title="Dúvidas Frequentes"
      description="Tudo o que precisa saber para começar."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="blog" data-section="blog">
      <BlogCardOne
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Dicas e Estratégias"
      description="Artigos que o ajudam a compreender melhor o universo digital."
      blogs={[
        {
          id: "b1",
          category: "Dicas",
          title: "O Poder das Redes Sociais",
          excerpt: "Como engajar o seu público-alvo agora.",
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-hipster-girl-working-her-laptop-city-cafe-coworking-place-young-freelancer-tap-notebook-summer-atmosphere_291049-1181.jpg",
          authorName: "Equipa MarketGrowth",
          authorAvatar: "http://img.b2bpic.net/free-photo/confident-outline-business-side-face-male_1194-3839.jpg",
          date: "10 Nov, 2023",
        },
        {
          id: "b2",
          category: "Estratégia",
          title: "Anúncios que Vendem",
          excerpt: "Segmentação correta para o máximo de retorno.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-analytics_53876-163234.jpg",
          authorName: "Equipa MarketGrowth",
          authorAvatar: "http://img.b2bpic.net/free-photo/attractive-blond-business-woman-white-shirt-eyeglasses-crossed-arms-grey-background_613910-13618.jpg",
          date: "12 Nov, 2023",
        },
        {
          id: "b3",
          category: "Conteúdo",
          title: "Conteúdo Criativo",
          excerpt: "Ideias para atrair mais seguidores hoje.",
          imageSrc: "http://img.b2bpic.net/free-photo/colleagues-smiling-speaking-discussing-drawings-new-ideas-office_176420-1687.jpg",
          authorName: "Equipa MarketGrowth",
          authorAvatar: "http://img.b2bpic.net/free-photo/portrait-handsome-businessman-wearing-glasses_329181-677.jpg",
          date: "15 Nov, 2023",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Contacto"
      title="Pronto para crescer?"
      description="Preencha o formulário e receba um diagnóstico gratuito da sua presença digital."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="MarketGrowth"
      columns={[
        {
          title: "Navegação",
          items: [
            {
              label: "Início",
              href: "#hero",
            },
            {
              label: "Sobre",
              href: "#about",
            },
            {
              label: "Blog",
              href: "#blog",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacidade",
              href: "#",
            },
            {
              label: "Termos",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2023 MarketGrowth. Todos os direitos reservados."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
