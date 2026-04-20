"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeMediumTitles"
        background="none"
        cardStyle="gradient-radial"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Koleksiyon",
          id: "gallery",
        },
        {
          name: "İletişim",
          id: "contact",
        },
      ]}
      brandName="KARADAYI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "plain",
      }}
      title="KARADAYI"
      description="Modern Klasik Erkek Giyimin Dijital Vitrini - Since 2024"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-smiley-man-posing_23-2148895207.jpg",
          alt: "man portrait smiling style",
        },
        {
          src: "http://img.b2bpic.net/free-photo/joyful-business-woman-with-coffee-cup_23-2148095746.jpg",
          alt: "woman elegant business portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cheerful-brunette-man-eyeglasses-smiles-widely-outside-happy-guy-black-jacket-white-tshirt-poses-near-airport_197531-27123.jpg",
          alt: "young professional man smile",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-stylish-woman-posing-fashionable-outfit_23-2149021803.jpg",
          alt: "modern classic fashion model portrait",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-wearing-trucker-hat_23-2149432329.jpg",
          alt: "Young woman wearing trucker hat",
        },
      ]}
      avatarText="15K+ Stil Sahibi Beyefendi"
      buttons={[
        {
          text: "Hızlı Sipariş",
          href: "https://wa.me/message/CXJKHTV7TTBV01",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Premium Kumaşlar",
        },
        {
          type: "text",
          text: "Zamansız Tasarım",
        },
        {
          type: "text",
          text: "Global Kargo",
        },
        {
          type: "text",
          text: "Terzi İşçiliği",
        },
        {
          type: "text",
          text: "Özel Koleksiyon",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={true}
      title="Marka Vizyonumuz"
      description="Casual Kombin ve Takım Elbise üzerine uzmanlaşmış, dünya çapında kargo imkanı sunan modern bir vizyon. Amasya'dan global vitrine uzanan yolculuğumuzda, on binlerce stil sahibi beyefendi tarafından tercih edilmenin gururunu yaşıyoruz."
      bulletPoints={[
        {
          title: "Dünya Çapında Kargo",
          description: "Stilimiz sınır tanımıyor.",
        },
        {
          title: "Modern Klasik",
          description: "Zamansız tasarımlar.",
        },
        {
          title: "15K+ Mutlu Müşteri",
          description: "Güvenle tercih ediliyor.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/fashion-designer-s-studio-with-essential-elements_23-2150414738.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="gallery" data-section="gallery">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "g1",
          name: "Nehir Kenarı Şıklığı",
          price: "1.250 TL",
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-beard-coat-autumn-leaves_23-2152015394.jpg",
        },
        {
          id: "g2",
          name: "Modern Deri Ceket",
          price: "1.850 TL",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-holding-trumpet_23-2149324226.jpg",
        },
        {
          id: "g3",
          name: "Ofis Klasikleri",
          price: "950 TL",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-young-man-sitting-desk_273609-11219.jpg",
        },
        {
          id: "g4",
          name: "Kafe Kombini",
          price: "1.100 TL",
          imageSrc: "http://img.b2bpic.net/free-photo/hipster-with-stylish-haircut-beard-sits-table-holding-phone-lunch-roadside-cafe_613910-4893.jpg",
        },
        {
          id: "g5",
          name: "Park Stili Takım",
          price: "2.400 TL",
          imageSrc: "http://img.b2bpic.net/free-photo/confident-young-man-walking-european-city-street_158595-4728.jpg",
        },
        {
          id: "g6",
          name: "Özel Koleksiyon",
          price: "2.100 TL",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-businessman-holding-scooter_23-2148577326.jpg",
        },
      ]}
      title="En Yeni Koleksiyonlar"
      description="Seçkin parçalarla stilinizi yeniden tanımlayın."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Hızlı Kargo",
          description: "Dünyanın her yerine hızlı teslimat.",
          tag: "Lojistik",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-with-cell-phone-hand-standing-near-bicycle_23-2148042546.jpg",
        },
        {
          id: "f2",
          title: "Kişiye Özel",
          description: "Detaylı ölçü ve tasarım danışmanlığı.",
          tag: "Danışmanlık",
          imageSrc: "http://img.b2bpic.net/free-photo/male-fashion-designer-holding-coat-with-his-customer-sitting-chair-shop_23-2148180341.jpg",
        },
        {
          id: "f3",
          title: "7/24 Destek",
          description: "WhatsApp üzerinden her an yanınızdayız.",
          tag: "Destek",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-businessman-going-work-with-coffee_158595-4705.jpg",
        },
      ]}
      title="Neden Karadayı?"
      description="Stilinizi bir üst seviyeye taşıyacak detaylar."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Ahmet Y.",
          imageSrc: "http://img.b2bpic.net/free-photo/african-guy-wears-trendy-wristwatch-posing-with-smile-near-beige-wall-outdoor-portrait-black-man-good-mood-standing-with-arms-crossed_197531-21794.jpg",
        },
        {
          id: "t2",
          name: "Mehmet S.",
          imageSrc: "http://img.b2bpic.net/free-photo/studio-portrait-blond-female-dressed-white-shirt-red-eyeglasses_613910-14657.jpg",
        },
        {
          id: "t3",
          name: "Can K.",
          imageSrc: "http://img.b2bpic.net/free-photo/successful-young-man-stylish-hat-relaxing-alone-cozy-cafeteria-lunch-break-looking-with-happy-expression_273609-1935.jpg",
        },
        {
          id: "t4",
          name: "Murat Ç.",
          imageSrc: "http://img.b2bpic.net/free-photo/charming-blonde-curly-lady-red-sunglasses-beige-trench-coat-bright-silk-skirt-looks-up-sits-windowsill-near-window_197531-28389.jpg",
        },
        {
          id: "t5",
          name: "Deniz A.",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-bearded-man-wearing-blue-suit-standing-with-measure-tape-wardrobe_171337-19177.jpg",
        },
      ]}
      cardTitle="Müşteri Yorumları"
      cardTag="Güvenilir Stil"
      cardAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Hızlı Sipariş"
      title="Bize Ulaşın"
      description="En özel kombinleriniz ve siparişleriniz için 7/24 hizmetinizdeyiz. 0537 497 08 75 numarasından veya WhatsApp üzerinden detaylı bilgi alabilirsiniz."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Cd5N122ytSDxzm0HxxRkpzUqzS/uploaded-1776702580740-9tw4n9rv.png"
      logoText="KARADAYI"
      columns={[
        {
          title: "Hızlı Linkler",
          items: [
            {
              label: "Koleksiyon",
              href: "#gallery",
            },
            {
              label: "WhatsApp Sipariş",
              href: "https://wa.me/message/CXJKHTV7TTBV01",
            },
          ],
        },
        {
          title: "Sosyal Medya",
          items: [
            {
              label: "@karadayigiyim",
              href: "https://instagram.com/karadayigiyim",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
