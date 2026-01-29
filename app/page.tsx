"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      gsap.to(".hero-title", {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        delay: 0.3,
      });

      gsap.to(".hero-subtitle", {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        delay: 0.6,
      });

      // Section title animations
      const sections = document.querySelectorAll(".animate-section");
      sections.forEach((section) => {
        const title = section.querySelector(".section-title");
        const subtitle = section.querySelector(".section-subtitle");

        gsap.to(title, {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.to(subtitle, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // About section animations
      gsap.from(".about-image", {
        x: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(".about-content", {
        x: -50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      // Menu items animation
      gsap.utils.toArray(".menu-item").forEach((item: any) => {
        gsap.from(item, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });

      // Gallery images animation
      gsap.utils.toArray(".gallery-item").forEach((item: any, i) => {
        gsap.from(item, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          delay: i * 0.1,
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={mainRef} className="min-h-screen bg-flor-light">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <AboutSection />

      {/* Menu Section */}
      <MenuSection />

      {/* Gallery Section */}
      <GallerySection />

      {/* Reservations Section */}
      <ReservationsSection />

      {/* Contact/Footer Section */}
      <ContactSection />
    </main>
  );
}

function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/98 backdrop-blur-sm shadow-sm" : "bg-white/95"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="#"
              className="text-2xl font-serif font-medium text-flor-primary tracking-wider"
            >
              FLOR PORTO
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            {["About", "Menu", "Gallery", "Reservations", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm uppercase tracking-widest text-flor-primary hover:text-flor-accent transition-colors duration-300"
                >
                  {item}
                </a>
              ),
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-flor-primary hover:text-flor-accent transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-6 py-6 space-y-4">
              {["About", "Menu", "Gallery", "Reservations", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="block text-sm uppercase tracking-widest text-flor-primary hover:text-flor-accent transition-colors duration-300"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item}
                  </a>
                ),
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/interior.jpg"
          alt="Restaurant Interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/35" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <h1
          className="hero-title text-5xl md:text-7xl lg:text-8xl font-serif font-light text-white mb-6 tracking-wide"
          style={{ transform: "translateY(40px)", opacity: 0 }}
        >
          FLOR PORTO
        </h1>
        <p
          className="hero-subtitle text-sm md:text-base text-flor-secondary uppercase tracking-[0.3em] mb-10"
          style={{ transform: "translateY(30px)", opacity: 0 }}
        >
          Restaurant & Bar
        </p>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-5 h-5 text-white/70"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="about-section py-24 lg:py-32 bg-flor-light">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="about-content order-2 lg:order-1">
            <p className="section-subtitle text-xs uppercase tracking-[0.25em] text-flor-accent mb-4">
              Our Story
            </p>
            <h2 className="section-title text-3xl md:text-4xl lg:text-5xl font-serif font-light text-flor-primary mb-8 leading-tight">
              A Culinary Journey Through Time
            </h2>
            <div className="w-12 h-px bg-flor-accent mb-8" />
            <p className="text-base text-flor-charcoal leading-relaxed mb-6 font-light">
              Welcome to Flor Porto, where culinary artistry meets timeless
              elegance. Our restaurant is a celebration of fine dining, crafted
              with passion and dedication to the art of cuisine.
            </p>
            <p className="text-base text-flor-charcoal leading-relaxed mb-8 font-light">
              Every dish tells a story, every plate is a canvas, and every
              moment becomes a cherished memory. Join us for an unforgettable
              experience.
            </p>
            <a
              href="#reservations"
              className="inline-block text-sm uppercase tracking-widest text-flor-primary hover:text-flor-accent transition-colors duration-300 border-b border-flor-primary pb-1 hover:border-flor-accent"
            >
              Reserve a Table
            </a>
          </div>

          {/* Image */}
          <div className="about-image order-1 lg:order-2 relative">
            <div className="aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="/abut.jpg"
                alt="About Flor Porto"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  const menuCategories = [
    {
      name: "Starters",
      items: [
        {
          name: "Truffle Arancini",
          description: "Crispy risotto balls with black truffle and mozzarella",
          price: "16",
        },
        {
          name: "Burrata Salad",
          description: "Fresh burrata with heirloom tomatoes and basil",
          price: "18",
        },
        {
          name: "Carpaccio",
          description: "Thinly sliced beef with arugula and parmesan",
          price: "20",
        },
      ],
    },
    {
      name: "Mains",
      items: [
        {
          name: "Pan-Seared Salmon",
          description: "Atlantic salmon with lemon butter sauce",
          price: "32",
        },
        {
          name: "Filet Mignon",
          description: "Prime beef tenderloin with red wine reduction",
          price: "48",
        },
        {
          name: "Lobster Risotto",
          description: "Creamy arborio rice with fresh lobster",
          price: "45",
        },
      ],
    },
    {
      name: "Desserts",
      items: [
        {
          name: "Tiramisu",
          description: "Classic Italian coffee-flavored dessert",
          price: "12",
        },
        {
          name: "Crème Brûlée",
          description: "Rich vanilla custard with caramelized sugar",
          price: "14",
        },
        {
          name: "Chocolate Lava Cake",
          description: "Warm chocolate cake with molten center",
          price: "15",
        },
      ],
    },
  ];

  return (
    <section id="menu" className="animate-section py-24 lg:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-subtitle text-xs uppercase tracking-[0.25em] text-flor-accent mb-4">
            Culinary Delights
          </p>
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl font-serif font-light text-flor-primary">
            Our Menu
          </h2>
          <div className="w-12 h-px bg-flor-accent mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {menuCategories.map((category) => (
            <div key={category.name} className="menu-item">
              <h3 className="text-lg font-serif text-flor-primary mb-8 text-center tracking-wide">
                {category.name}
              </h3>
              <div className="space-y-6">
                {category.items.map((item, index) => (
                  <div
                    key={item.name}
                    className={
                      index < category.items.length - 1
                        ? "pb-6 border-b border-flor-warm"
                        : ""
                    }
                  >
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-sm font-medium text-flor-primary">
                        {item.name}
                      </h4>
                      <span className="text-sm text-flor-accent font-light">
                        ${item.price}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 font-light">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-block text-sm uppercase tracking-widest text-flor-primary hover:text-flor-accent transition-colors duration-300 border-b border-flor-primary pb-1 hover:border-flor-accent"
          >
            View Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const images = [
    {
      src: "/interior.jpg",
      title: "Interior",
      alt: "Restaurant Interior",
      cols: "col-span-1 md:col-span-2",
    },
    { src: "/dish1.jpg", title: "", alt: "Signature Dish", cols: "col-span-1" },
    { src: "/dish2.jpg", title: "", alt: "Gourmet Dish", cols: "col-span-1" },
    {
      src: "/chef.jpg",
      title: "",
      alt: "Head Chef",
      cols: "col-span-1 md:col-span-2",
    },
  ];

  return (
    <section
      id="gallery"
      className="animate-section py-24 lg:py-32 bg-flor-light"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-subtitle text-xs uppercase tracking-[0.25em] text-flor-accent mb-4">
            Visual Journey
          </p>
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl font-serif font-light text-flor-primary">
            Gallery
          </h2>
          <div className="w-12 h-px bg-flor-accent mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`gallery-item ${image.cols} aspect-square rounded-sm overflow-hidden group relative`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Overlay on hover */}
              {image.title && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-sm uppercase tracking-widest font-light">
                    {image.title}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReservationsSection() {
  return (
    <section
      id="reservations"
      className="animate-section py-24 lg:py-32 bg-flor-light"
    >
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="section-subtitle text-xs uppercase tracking-[0.25em] text-flor-accent mb-4">
            Book Your Experience
          </p>
          <h2 className="section-title text-3xl md:text-4xl lg:text-5xl font-serif font-light text-flor-primary">
            Reservations
          </h2>
          <div className="w-12 h-px bg-flor-accent mx-auto mt-6" />
        </div>

        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-xs uppercase tracking-widest text-flor-primary mb-3"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-3 bg-white border border-flor-warm focus:border-flor-accent focus:outline-none transition-colors text-sm"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs uppercase tracking-widest text-flor-primary mb-3"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 bg-white border border-flor-warm focus:border-flor-accent focus:outline-none transition-colors text-sm"
                placeholder="your@email.com"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label
                htmlFor="date"
                className="block text-xs uppercase tracking-widest text-flor-primary mb-3"
              >
                Date
              </label>
              <input
                type="date"
                id="date"
                className="w-full px-4 py-3 bg-white border border-flor-warm focus:border-flor-accent focus:outline-none transition-colors text-sm"
              />
            </div>
            <div>
              <label
                htmlFor="time"
                className="block text-xs uppercase tracking-widest text-flor-primary mb-3"
              >
                Time
              </label>
              <select
                id="time"
                className="w-full px-4 py-3 bg-white border border-flor-warm focus:border-flor-accent focus:outline-none transition-colors text-sm"
              >
                <option>5:00 PM</option>
                <option>6:00 PM</option>
                <option>7:00 PM</option>
                <option>8:00 PM</option>
                <option>9:00 PM</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="guests"
                className="block text-xs uppercase tracking-widest text-flor-primary mb-3"
              >
                Guests
              </label>
              <select
                id="guests"
                className="w-full px-4 py-3 bg-white border border-flor-warm focus:border-flor-accent focus:outline-none transition-colors text-sm"
              >
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5 Guests</option>
                <option>6+ Guests</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="special-requests"
              className="block text-xs uppercase tracking-widest text-flor-primary mb-3"
            >
              Special Requests
            </label>
            <textarea
              id="special-requests"
              rows={4}
              className="w-full px-4 py-3 bg-white border border-flor-warm focus:border-flor-accent focus:outline-none transition-colors text-sm resize-none"
              placeholder="Any dietary requirements or special occasions?"
            />
          </div>

          <div className="text-center pt-4">
            <button
              type="submit"
              className="px-10 py-3 bg-flor-primary text-white text-sm uppercase tracking-widest hover:bg-flor-accent transition-colors duration-300"
            >
              Reserve Table
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <footer id="contact" className="bg-flor-primary text-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-light mb-6 tracking-wide">
              FLOR PORTO
            </h3>
            <p className="text-white/60 mb-6 leading-relaxed font-light text-sm">
              A culinary destination where exceptional cuisine meets elegant
              atmosphere.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-6 text-flor-secondary">
              Contact
            </h4>
            <div className="space-y-4 text-white/60 text-sm">
              <p>123 Gourmet Avenue</p>
              <p>New York, NY 10001</p>
              <p className="pt-2">+1 (555) 123-4567</p>
              <p>info@florporto.com</p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-sm uppercase tracking-widest mb-6 text-flor-secondary">
              Hours
            </h4>
            <div className="space-y-3 text-white/60 text-sm">
              <div className="flex justify-between">
                <span>Mon - Thu</span>
                <span className="text-white">5PM - 10PM</span>
              </div>
              <div className="flex justify-between">
                <span>Fri - Sat</span>
                <span className="text-white">5PM - 11PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white">4PM - 9PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-16 pt-8 text-center text-white/40 text-xs">
          <p>
            &copy; {new Date().getFullYear()} Flor Porto. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
