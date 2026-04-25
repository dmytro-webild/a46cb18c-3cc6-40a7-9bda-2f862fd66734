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
        { videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ", videoAriaLabel: "Marketing Digital Vídeo 1" },
        { videoSrc: "https://www.youtube.com/embed/Jfrjeg2UukA", videoAriaLabel: "Marketing Digital Vídeo 2" },
        { videoSrc: "https://www.youtube.com/embed/nCBASt507WA", videoAriaLabel: "Marketing Digital Vídeo 3" },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Explicação: O Poder do Digital"
      description="Entenda como as ferramentas digitais funcionam, como criar autoridade e por que uma boa presença online é o divisor de águas entre o anonimato e o sucesso empresarial."
      videoSrc="https://www.youtube.com/embed/dQw4w9WgXcQ"
      videoAriaLabel="Explicação Marketing Digital"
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
        { title: "Redes Sociais", description: "Transformando seguidores em fãs.", videoSrc: "https://www.youtube.com/embed/Jfrjeg2UukA", videoAriaLabel: "Redes Sociais" },
        { title: "Tráfego Pago", description: "O segredo para anúncios que vendem.", videoSrc: "https://www.youtube.com/embed/nCBASt507WA", videoAriaLabel: "Tráfego Pago" },
        { title: "Funil de Vendas", description: "Como conduzir o cliente até o check-out.", videoSrc: "https://www.youtube.com/embed/dQw4w9WgXcQ", videoAriaLabel: "Funil de Vendas" },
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