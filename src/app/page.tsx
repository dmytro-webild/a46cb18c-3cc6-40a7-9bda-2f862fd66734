"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';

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
        { name: "Abertura", id: "hero" },
        { name: "Explicação", id: "about" },
        { name: "Exemplos", id: "features" },
        { name: "Conclusão", id: "contact" },
      ]}
      brandName="Curso de Marketing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardGallery
      title="Domine o Marketing Digital"
      description="Aprenda o passo a passo completo, desde a base até as estratégias avançadas que transformam o seu negócio."
      background={{ variant: "radial-gradient" }}
      buttons={[{ text: "Conhecer o Curso", href: "#about" }]}
      mediaItems={[
        { imageSrc: "http://img.b2bpic.net/free-photo/abstract-glowing-digital-waveform_84443-86252.jpg", imageAlt: "Marketing Digital Abertura" },
        { imageSrc: "http://img.b2bpic.net/free-photo/realistic-phone-studio-social-media-concept_23-2151459581.jpg", imageAlt: "Conceitos" },
        { imageSrc: "http://img.b2bpic.net/free-photo/3d-render-modern-network-communications-background_1048-15564.jpg", imageAlt: "Estratégias" },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Explicação: O Poder do Digital"
      description="Entenda como as ferramentas digitais funcionam, como criar autoridade e por que uma boa presença online é o divisor de águas entre o anonimato e o sucesso empresarial."
      imageSrc="http://img.b2bpic.net/free-photo/employee-reviews-statistics-laptop-while-he-works-development-strategy-online-ai-developer-professional-analyst-looking-marketing-information-reports-unicorn-business-open-space_482257-65814.jpg"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      title="Exemplos e Aplicações Práticas"
      description="Estudos de caso reais de campanhas que geraram autoridade e receita."
      features={[
        { title: "Redes Sociais", description: "Transformando seguidores em fãs.", imageSrc: "http://img.b2bpic.net/free-photo/digital-tablet-online-learning_53876-97299.jpg" },
        { title: "Tráfego Pago", description: "O segredo para anúncios que vendem.", imageSrc: "http://img.b2bpic.net/free-photo/luminescent-technology-application_23-2151876480.jpg" },
        { title: "Funil de Vendas", description: "Como conduzir o cliente até o check-out.", imageSrc: "http://img.b2bpic.net/free-photo/3d-abstract-digital-connections-design-background_1048-16922.jpg" },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      tag="Conclusão"
      title="Pronto para dar o próximo passo?"
      description="O seu sucesso no marketing digital começa com uma decisão. Matricule-se hoje e aplique estratégias que funcionam."
      background={{ variant: "radial-gradient" }}
      useInvertedBackground={false}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="Curso de Marketing"
      columns={[
        { title: "Curso", items: [{ label: "Início", href: "#hero" }, { label: "Sobre", href: "#about" }] },
        { title: "Legal", items: [{ label: "Privacidade", href: "#" }, { label: "Termos", href: "#" }] },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}