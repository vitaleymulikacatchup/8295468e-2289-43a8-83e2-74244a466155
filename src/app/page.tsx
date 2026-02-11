"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroBillboardGallery from '@/components/sections/hero/HeroBillboardGallery';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import FaqBase from '@/components/sections/faq/FaqBase';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { Zap, Car, Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="sharp"
      contentWidth="small"
      sizing="mediumLargeSizeMediumTitles"
      background="aurora"
      cardStyle="subtle-shadow"
      primaryButtonStyle="flat"
      secondaryButtonStyle="layered"
      headingFontWeight="medium"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Home", id: "home" },
            { name: "Vehicles", id: "vehicles" },
            { name: "Pricing", id: "pricing" },
            { name: "Why Speed", id: "features" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Speed"
          bottomLeftText="Premium Car Rental"
          bottomRightText="hello@speedrentals.com"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardGallery
          title="Experience Premium Car Rentals at Maximum Speed"
          description="Discover our curated fleet of luxury vehicles designed for those who demand performance, comfort, and reliability. Book your dream car in seconds."
          tag="Rent Now"
          tagIcon={Zap}
          background={{ variant: "radial-gradient" }}
          mediaItems={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-speed-silver-sport-car-driving-highway-sunny-weather_114579-4031.jpg",              imageAlt: "High-speed sports car"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/happy-groom-near-car_8353-61.jpg",              imageAlt: "Premium sedan"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/white-sport-car-driving-highway_114579-4001.jpg",              imageAlt: "Luxury SUV"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/speeding-sports-car-multiple-lane-highway-generated-by-ai_188544-29799.jpg",              imageAlt: "Luxury vehicle"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/high-speed-silver-sport-car-driving-highway-sunny-weather_114579-4031.jpg",              imageAlt: "High-performance car"
            }
          ]}
          buttons={[
            { text: "Browse Fleet", href: "vehicles" },
            { text: "Book Now", href: "pricing" }
          ]}
        />
      </div>

      <div id="vehicles" data-section="vehicles">
        <ProductCardFour
          title="Our Premium Fleet"
          description="Choose from our extensive collection of meticulously maintained vehicles tailored to your travel needs"
          tag="Featured Vehicles"
          tagIcon={Car}
          textboxLayout="default"
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          useInvertedBackground="noInvert"
          products={[
            {
              id: "1",              name: "Tesla Model S",              price: "$89/day",              variant: "Electric  Autopilot",              imageSrc: "https://img.b2bpic.net/free-photo/happy-groom-near-car_8353-61.jpg",              imageAlt: "Tesla Model S"
            },
            {
              id: "2",              name: "BMW 7 Series",              price: "$75/day",              variant: "Premium  Luxury",              imageSrc: "https://img.b2bpic.net/free-photo/speeding-sports-car-multiple-lane-highway-generated-by-ai_188544-29799.jpg",              imageAlt: "BMW 7 Series"
            },
            {
              id: "3",              name: "Range Rover Sport",              price: "$95/day",              variant: "SUV  Adventure",              imageSrc: "https://img.b2bpic.net/free-photo/white-sport-car-driving-highway_114579-4001.jpg",              imageAlt: "Range Rover Sport"
            },
            {
              id: "4",              name: "Porsche 911",              price: "$150/day",              variant: "Sports  Performance",              imageSrc: "https://img.b2bpic.net/free-photo/high-speed-silver-sport-car-driving-highway-sunny-weather_114579-4031.jpg",              imageAlt: "Porsche 911"
            }
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardSixteen
          title="Why Choose Speed?"
          description="We set the standard for car rental excellence with unmatched service quality"
          textboxLayout="default"
          useInvertedBackground="invertDefault"
          animationType="slide-up"
          negativeCard={{
            items: [
              "Hidden booking fees",              "Outdated vehicle inventory",              "Slow customer support",              "Inflexible cancellation policies",              "Limited vehicle selection"
            ]
          }}
          positiveCard={{
            items: [
              "Transparent pricing, no surprises",              "Modern, well-maintained fleet",              "24/7 dedicated support team",              "Free cancellation up to 48 hours",              "Wide selection for every journey"
            ]
          }}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardFive
          title="Simple Pricing. Maximum Value."
          description="Choose the rental plan that fits your lifestyle and budget"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="slide-up"
          plans={[
            {
              id: "daily",              tag: "Daily Rental",              price: "$45",              period: "/day",              description: "Perfect for weekend getaways and short trips",              button: { text: "Book Now", href: "contact" },
              featuresTitle: "What's Included:",              features: [
                "Unlimited mileage",                "Basic insurance coverage",                "GPS navigation system",                "24/7 roadside assistance"
              ]
            },
            {
              id: "weekly",              tag: "Weekly Rental",              price: "$280",              period: "/week",              description: "Best for extended trips and business travel",              button: { text: "Book Now", href: "contact" },
              featuresTitle: "What's Included:",              features: [
                "Unlimited mileage",                "Premium insurance with zero deductible",                "GPS navigation & Wi-Fi hotspot",                "Priority customer support",                "Free fuel tank on return"
              ]
            },
            {
              id: "monthly",              tag: "Monthly Rental",              price: "$999",              period: "/month",              description: "Premium plan for long-term rentals and corporate use",              button: { text: "Book Now", href: "contact" },
              featuresTitle: "What's Included:",              features: [
                "Unlimited mileage",                "Full comprehensive insurance",                "Concierge service",                "Vehicle upgrade options",                "Free maintenance & repairs",                "Dedicated account manager"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardThirteen
          title="What Our Customers Say"
          description="Join thousands of satisfied customers who trust Speed for their rental needs"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="slide-up"
          showRating={true}
          testimonials={[
            {
              id: "1",              name: "Sarah Anderson",              handle: "@sarahtravel",              testimonial: "Speed made my vacation unforgettable! The booking process was seamless, and the vehicle was in perfect condition. Highly recommended!",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/happy-business-woman-standing-outdoors_1262-20546.jpg",              imageAlt: "Sarah Anderson"
            },
            {
              id: "2",              name: "Michael Chen",              handle: "@michaelbiz",              testimonial: "As a frequent business traveler, Speed has become my go-to rental company. Reliable, professional, and always on time.",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-corporate-woman-looks-dreamy-smiles-stands-outside-street-leans-her-head-hands-d_1258-122007.jpg",              imageAlt: "Michael Chen"
            },
            {
              id: "3",              name: "Emily Rodriguez",              handle: "@emilyonwheels",              testimonial: "The customer service team went above and beyond to help me. Outstanding experience from start to finish!",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/positive-young-businesswoman-pointing-camera_1262-5406.jpg",              imageAlt: "Emily Rodriguez"
            },
            {
              id: "4",              name: "David Kumar",              handle: "@davidjourney",              testimonial: "Best car rental experience ever. Wide selection, transparent pricing, and no hidden fees. That's the Speed difference!",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-blonde-businesswoman-formal-dressed-isolated-dark-textured-background_613910-5399.jpg",              imageAlt: "David Kumar"
            },
            {
              id: "5",              name: "Jessica Martinez",              handle: "@jessicaspeeds",              testimonial: "Speed offers unbeatable value. Their fleet is modern, clean, and well-maintained. Worth every penny!",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/casual-smile-street-style-background-spring_1139-777.jpg",              imageAlt: "Jessica Martinez"
            },
            {
              id: "6",              name: "James Wilson",              handle: "@jamesdrive",              testimonial: "I've tried many rental companies, but Speed stands out with their exceptional service and quality vehicles.",              rating: 5,
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-successful-entrepreneur_1098-3855.jpg",              imageAlt: "James Wilson"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardFourteen
          title="Trusted by thousands of travelers worldwide, Speed delivers premium car rental experiences with industry-leading reliability and customer satisfaction."
          tag="Our Impact"
          useInvertedBackground="invertDefault"
          metrics={[
            {
              id: "1",              value: "50K+",              description: "Happy customers who have experienced Speed's premium service and reliability"
            },
            {
              id: "2",              value: "500+",              description: "Carefully maintained vehicles in our premium fleet across multiple locations"
            }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqBase
          title="Frequently Asked Questions"
          description="Find answers to common questions about booking, policies, and our services"
          textboxLayout="default"
          useInvertedBackground="noInvert"
          animationType="smooth"
          faqs={[
            {
              id: "1",              title: "What is the minimum age requirement to rent a car?",              content: "You must be at least 21 years old to rent from Speed. Drivers under 25 may be subject to a young driver surcharge. A valid driver's license and credit card are required for all rentals."
            },
            {
              id: "2",              title: "Do you offer insurance coverage?",              content: "Yes, we offer comprehensive insurance options including basic coverage, premium insurance with zero deductible, and full coverage. Insurance is available for all rental periods and can be selected during booking."
            },
            {
              id: "3",              title: "Can I cancel my reservation?",              content: "Absolutely! We offer free cancellation up to 48 hours before your rental start date. Cancellations made within 48 hours may incur a small fee depending on your rental plan."
            },
            {
              id: "4",              title: "Are there any hidden fees?",              content: "No hidden fees at Speed! We believe in transparent pricing. All costs, including taxes and insurance, are clearly displayed during the booking process. What you see is what you pay."
            },
            {
              id: "5",              title: "How do I extend my rental?",              content: "You can extend your rental through our website, mobile app, or by calling our customer support team at any time. Extensions are subject to vehicle availability and may incur additional charges."
            },
            {
              id: "6",              title: "What should I do if I get into an accident?",              content: "Contact our 24/7 emergency support team immediately at the number provided in your rental agreement. We'll guide you through the process and arrange for immediate assistance and vehicle replacement if needed."
            }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Ready to Hit the Road?"
          ctaDescription="Get started with Speed today. Our team is ready to help you find the perfect vehicle for your next adventure."
          ctaIcon={Phone}
          ctaButton={{ text: "Book Your Rental", href: "https://speed-rentals.example.com/booking" }}
          animationType="slide-up"
          accordionAnimationType="smooth"
          faqs={[
            {
              id: "1",              title: "How quickly can I book a car?",              content: "Our streamlined booking process takes just 2-3 minutes. Select your dates, vehicle type, and payment method, then you're all set! Instant confirmation is sent to your email."
            },
            {
              id: "2",              title: "What documents do I need for pickup?",              content: "Bring your valid driver's license, passport (for international rentals), credit card in your name, and your booking confirmation. We also accept alternative ID documents - ask our team for details."
            },
            {
              id: "3",              title: "Do you offer delivery service?",              content: "Yes! We offer convenient delivery to airports, hotels, and specified locations. Delivery fees may apply based on location. Select this option during booking for seamless service."
            }
          ]}
          useInvertedBackground="noInvert"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="https://img.b2bpic.net/free-photo/car-winding-road-mountains_23-2151976524.jpg"
          imageAlt="Open road driving"
          logoText="Speed"
          copyrightText="© 2025 Speed Car Rentals. All rights reserved."
          columns={[
            {
              title: "Company",              items: [
                { label: "About Us", href: "#about" },
                { label: "Blog", href: "#blog" },
                { label: "Careers", href: "#careers" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Services",              items: [
                { label: "Daily Rentals", href: "#pricing" },
                { label: "Weekly Rates", href: "#pricing" },
                { label: "Monthly Plans", href: "#pricing" },
                { label: "Corporate", href: "#corporate" }
              ]
            },
            {
              title: "Support",              items: [
                { label: "Help Center", href: "#help" },
                { label: "Insurance Info", href: "#insurance" },
                { label: "Privacy Policy", href: "#privacy" },
                { label: "Terms & Conditions", href: "#terms" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}