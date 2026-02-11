"use client";

import ReactLenis from "lenis/react";
import BlogCardTwo from '@/components/sections/blog/BlogCardTwo';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import { useBlogPosts } from "@/hooks/useBlogPosts";

export default function BlogPage() {
    const { posts, isLoading } = useBlogPosts();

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
            <ReactLenis root>
                <div id="nav" data-section="nav">
                    <NavbarStyleFullscreen
                        navItems={[
                            { name: "Home", id: "/" },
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

                {isLoading ? (
                    <div className="w-content-width mx-auto py-20 text-center">
                        <p className="text-foreground">Loading posts...</p>
                    </div>
                ) : (
                    <div id="blog" data-section="blog">
                        <BlogCardTwo
                            blogs={posts}
                            title="Speed Car Rental Blog"
                            description="Stay updated with the latest car rental tips, travel guides, and automotive insights from our expert team"
                            tag="Blog"
                            textboxLayout="default"
                            useInvertedBackground="noInvert"
                            animationType="slide-up"
                            carouselMode="buttons"
                        />
                    </div>
                )}

                <div id="footer" data-section="footer">
                    <FooterMedia
                        imageSrc="https://img.b2bpic.net/free-photo/car-winding-road-mountains_23-2151976524.jpg"
                        imageAlt="Open road driving"
                        logoText="Speed"
                        copyrightText="© 2025 Speed Car Rentals. All rights reserved."
                        columns={[
                            {
                                title: "Company",                                items: [
                                    { label: "About Us", href: "#about" },
                                    { label: "Blog", href: "#blog" },
                                    { label: "Careers", href: "#careers" },
                                    { label: "Contact", href: "#contact" }
                                ]
                            },
                            {
                                title: "Services",                                items: [
                                    { label: "Daily Rentals", href: "#pricing" },
                                    { label: "Weekly Rates", href: "#pricing" },
                                    { label: "Monthly Plans", href: "#pricing" },
                                    { label: "Corporate", href: "#corporate" }
                                ]
                            },
                            {
                                title: "Support",                                items: [
                                    { label: "Help Center", href: "#help" },
                                    { label: "Insurance Info", href: "#insurance" },
                                    { label: "Privacy Policy", href: "#privacy" },
                                    { label: "Terms & Conditions", href: "#terms" }
                                ]
                            }
                        ]}
                    />
                </div>
            </ReactLenis>
        </ThemeProvider>
    );
}