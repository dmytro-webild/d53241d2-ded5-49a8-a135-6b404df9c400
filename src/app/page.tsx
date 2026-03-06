"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplitDualMedia from "@/components/sections/hero/HeroSplitDualMedia";
import TextSplitAbout from "@/components/sections/about/TextSplitAbout";
import MetricCardThree from "@/components/sections/metrics/MetricCardThree";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import { Sparkles, Award, Building2, Globe, Users, Star, Image, Quote } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="largeSmallSizeLargeTitles"
      background="none"
      cardStyle="glass-depth"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="Design Hyts Architecture "
          navItems={[
            { name: "Work", id: "portfolio" },
            { name: "About", id: "about" },
            { name: "Services", id: "services" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Get In Touch", href: "#contact" }}
          className="backdrop-blur-md"
          buttonClassName="font-light tracking-wide"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDualMedia
          title="Design Refined"
          description="Architectural excellence through minimalist principles. We create spaces that challenge convention and inspire innovation."
          tag="Architecture Studio"
          tagIcon={Sparkles}
          background={{ variant: "plain" }}
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/modern-architecture-building-with-geometric-facade-clean-lines-clear-sky_41433-196.jpg",              imageAlt: "Contemporary architectural render with clean lines"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/white-sculptural-chair-futuristic-curved-interior_1194-640230.jpg",              imageAlt: "Minimalist interior design space"},
          ]}
          rating={5}
          ratingText="Award-winning design collective"
          buttons={[{ text: "View Portfolio", href: "#portfolio" }]}
          buttonAnimation="none"
          mediaAnimation="slide-up"
          tagAnimation="opacity"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Our Philosophy"
          description={[
            "We believe in the power of restraint. Every line, every surface, every material choice serves purpose. No ornament without intention.",            "Our practice merges brutalist sensibilities with contemporary design thinking. We craft spaces that endure—architecturally and emotionally—challenging occupants to reconsider what space can communicate."]}
          showBorder={true}
          useInvertedBackground={false}
          buttons={[{ text: "Explore Our Work", href: "#portfolio" }]}
          buttonAnimation="none"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardThree
          title="By The Numbers"
          description="A decade of transformative architectural practice"
          tag="Studio Statistics"
          tagIcon={Award}
          tagAnimation="opacity"
          metrics={[
            { id: "1", icon: Building2, title: "Projects", value: "87" },
            { id: "2", icon: Globe, title: "Countries", value: "12" },
            { id: "3", icon: Users, title: "Team", value: "24" },
            { id: "4", icon: Star, title: "Awards", value: "18" },
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          carouselMode="buttons"
        />
      </div>

      <div id="portfolio" data-section="portfolio">
        <ProductCardTwo
          title="Latest Works"
          description="A selection of recent architectural achievements"
          tag="Portfolio"
          tagIcon={Image}
          tagAnimation="opacity"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          gridVariant="three-columns-all-equal-width"
          products={[
            {
              id: "proj-001",              brand: "2024",              name: "Metropolitan Residence",              price: "Commercial",              rating: 5,
              reviewCount: "Award",              imageSrc: "http://img.b2bpic.net/free-photo/frog-s-eye-view-architectural-twin-buildings-against-clear-blue-sky_181624-59777.jpg",              imageAlt: "Metropolitan residential complex"},
            {
              id: "proj-002",              brand: "2024",              name: "Museum of Contemporary Form",              price: "Cultural",              rating: 5,
              reviewCount: "Award",              imageSrc: "http://img.b2bpic.net/free-photo/town-square_1359-607.jpg",              imageAlt: "Contemporary museum architecture"},
            {
              id: "proj-003",              brand: "2023",              name: "Brutalist Office Complex",              price: "Commercial",              rating: 5,
              reviewCount: "Finalist",              imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-textured-facade-modern-building_181624-16993.jpg",              imageAlt: "Brutalist office building design"},
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="Client Recognition"
          description="What our collaborators say about our design philosophy"
          tag="Testimonials"
          tagIcon={Quote}
          tagAnimation="opacity"
          textboxLayout="default"
          useInvertedBackground={false}
          showRating={true}
          animationType="slide-up"
          testimonials={[
            {
              id: "1",              name: "Elena Rossi",              handle: "Creative Director",              testimonial: "Their design philosophy transcends trends. They created a space that feels timeless and purposeful.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/attractive-blond-business-woman-white-shirt-grey-background_613910-11739.jpg?_wi=1",              imageAlt: "Elena Rossi"},
            {
              id: "2",              name: "Marcus Chen",              handle: "Project Lead",              testimonial: "Exceptional attention to detail. Every material, every line serves the overall vision. Truly transformative.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=1",              imageAlt: "Marcus Chen"},
            {
              id: "3",              name: "Sophie Laurent",              handle: "Developer",              testimonial: "Minimalist in concept but maximalist in impact. Their spaces challenge and inspire everyone who enters.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/attractive-blond-business-woman-white-shirt-grey-background_613910-11739.jpg?_wi=2",              imageAlt: "Sophie Laurent"},
            {
              id: "4",              name: "James Morrison",              handle: "Corporate Executive",              testimonial: "A rare studio that understands restraint as strength. Their work elevated our entire brand experience.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-young-handsome-successful-man_1163-5475.jpg?_wi=2",              imageAlt: "James Morrison"},
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="Design Hyts Architecture "
          columns={[
            {
              items: [
                { label: "Work", href: "#portfolio" },
                { label: "About", href: "#about" },
                { label: "Services", href: "#services" },
              ],
            },
            {
              items: [
                { label: "Contact", href: "#contact" },
                { label: "Instagram", href: "https://instagram.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
              ],
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms", href: "#" },
                { label: "Cookies", href: "#" },
              ],
            },
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
