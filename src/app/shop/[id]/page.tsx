"use client";

import { use, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import ProductDetailCard from "@/components/ecommerce/productDetail/ProductDetailCard";
import ProductCart from "@/components/ecommerce/cart/ProductCart";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useCart } from "@/hooks/useCart";
import { useCheckout } from "@/hooks/useCheckout";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
    const { id } = use(params);
    const router = useRouter();
    const [cartOpen, setCartOpen] = useState(false);

    const {
        product,
        isLoading,
        images,
        meta,
        variants,
        quantityVariant,
        selectedQuantity,
        createCartItem,
    } = useProductDetail(id);

    const {
        items: cartItems,
        isOpen,
        setIsOpen,
        addItem,
        updateQuantity,
        removeItem,
        total: cartTotal,
        getCheckoutItems,
    } = useCart();

    const { buyNow, checkout, isLoading: isCheckoutLoading } = useCheckout();

    const handleAddToCart = useCallback(() => {
        const item = createCartItem();
        if (item) {
            addItem(item);
        }
    }, [createCartItem, addItem]);

    const handleBuyNow = useCallback(() => {
        if (product) {
            buyNow(product, selectedQuantity);
        }
    }, [product, selectedQuantity, buyNow]);

    const handleCheckout = useCallback(async () => {
        if (cartItems.length === 0) return;

        const currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set("success", "true");

        await checkout(getCheckoutItems(), { successUrl: currentUrl.toString() });
    }, [cartItems, checkout, getCheckoutItems]);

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
                        <p className="text-foreground">Loading product...</p>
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

    if (!product) {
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
                        <div className="text-center">
                            <p className="text-foreground mb-4">Product not found</p>
                            <button
                                onClick={() => router.push("/shop")}
                                className="primary-button px-6 py-2 rounded-theme"
                            >
                                Back to Shop
                            </button>
                        </div>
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
                <div id="product-detail-card" data-section="product-detail-card">
                    <ProductDetailCard
                        layout="page"
                        name={product.name}
                        price={product.price}
                        salePrice={meta.salePrice}
                        rating={product.rating || 0}
                        description={product.description}
                        images={images}
                        variants={variants.length > 0 ? variants : undefined}
                        quantity={quantityVariant}
                        ribbon={meta.ribbon}
                        inventoryStatus={meta.inventoryStatus}
                        inventoryQuantity={meta.inventoryQuantity}
                        sku={meta.sku}
                        buttons={[
                            { text: "Add To Cart", onClick: handleAddToCart },
                            { text: "Buy Now", onClick: handleBuyNow },
                        ]}
                    />
                </div>
                <div id="product-cart" data-section="product-cart">
                    <ProductCart
                        isOpen={cartOpen}
                        onClose={() => setCartOpen(false)}
                        items={cartItems}
                        onQuantityChange={updateQuantity}
                        onRemove={removeItem}
                        total={`$${cartTotal}`}
                        buttons={[
                            {
                                text: isCheckoutLoading ? "Processing..." : "Check Out",                                onClick: handleCheckout,
                            },
                        ]}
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