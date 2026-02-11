"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import ProductCatalog from "@/components/ecommerce/productCatalog/ProductCatalog";
import { useProductCatalog } from "@/hooks/useProductCatalog";
import { useState } from "react";

export default function ShopPage() {
    const [cartOpen, setCartOpen] = useState(false);
    const {
        products,
        isLoading,
        search,
        setSearch,
        filters,
    } = useProductCatalog({ basePath: "/shop" });

    if (isLoading) {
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
                    <div id="navbar" data-section="navbar">
                        <NavbarStyleFullscreen
                            navItems={[
                                { name: "Home", id: "/" },
                                { name: "Contact", id: "contact" },
                                { name: "Shop", id: "/shop" }
                            ]}
                            brandName="Speed"
                            bottomLeftText="Premium Car Rental"
                            bottomRightText="hello@speedrentals.com"
                            button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                        />
                    </div>
                    <main className="min-h-screen flex items-center justify-center pt-20">
                        <p className="text-foreground">Loading products...</p>
                    </main>
                    <div id="footer" data-section="footer">
                        <FooterMedia
                            imageSrc="https://img.b2bpic.net/free-photo/car-winding-road-mountains_23-2151976524.jpg"
                            imageAlt="Open road driving"
                            logoText="Speed"
                            copyrightText="© 2025 Speed Car Rentals. All rights reserved."
                            columns={[
                                {
                                    title: "Company",                                    items: [
                                        { label: "About Us", href: "#about" },
                                        { label: "Blog", href: "#blog" },
                                        { label: "Careers", href: "#careers" },
                                        { label: "Contact", href: "#contact" }
                                    ]
                                },
                                {
                                    title: "Services",                                    items: [
                                        { label: "Daily Rentals", href: "#pricing" },
                                        { label: "Weekly Rates", href: "#pricing" },
                                        { label: "Monthly Plans", href: "#pricing" },
                                        { label: "Corporate", href: "#corporate" }
                                    ]
                                },
                                {
                                    title: "Support",                                    items: [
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
                <div id="navbar" data-section="navbar">
                    <NavbarStyleFullscreen
                        navItems={[
                            { name: "Home", id: "/" },
                            { name: "Contact", id: "contact" },
                            { name: "Shop", id: "/shop" }
                        ]}
                        brandName="Speed"
                        bottomLeftText="Premium Car Rental"
                        bottomRightText="hello@speedrentals.com"
                        button={{ text: "Cart", onClick: () => setCartOpen(true) }}
                    />
                </div>
                <div id="product-catalog" data-section="product-catalog">
                    <ProductCatalog
                        layout="page"
                        products={products}
                        searchValue={search}
                        onSearchChange={setSearch}
                        searchPlaceholder="Search products..."
                        filters={filters}
                        emptyMessage="No products found"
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