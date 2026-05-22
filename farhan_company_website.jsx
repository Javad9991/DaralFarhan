import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle, Truck, Store, Leaf, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function FarhanCompanyWebsite() {
  const branches = [];

  const services = [
    {
      icon: <Store className="w-7 h-7" />,
      title: "Supermarket Fruit & Vegetable Management",
      text: "Complete operation of fresh produce sections inside supermarkets with professional display, pricing coordination, and daily stock control.",
    },
    {
      icon: <Truck className="w-7 h-7" />,
      title: "Daily Supply & Delivery",
      text: "Reliable sourcing, purchasing, transport, and replenishment to keep displays full and fresh throughout the day.",
    },
    {
      icon: <Leaf className="w-7 h-7" />,
      title: "Fresh Quality Produce",
      text: "Carefully selected fruits and vegetables with attention to freshness, country of origin, and customer satisfaction.",
    },
    {
      icon: <ShieldCheck className="w-7 h-7" />,
      title: "Compliance & Documentation",
      text: "Invoices, country of origin details, and product documentation maintained clearly for branch and inspection requirements.",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <header className="bg-white/90 backdrop-blur border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight">Dar Al Farhan</h1>
            <p className="text-xs md:text-sm text-zinc-500">Vegetables & Fruits Company</p>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#about" className="hover:text-green-700">About</a>
            <a href="#services" className="hover:text-green-700">Services</a>
            <a href="#branches" className="hover:text-green-700">Branches</a>
            <a href="#contact" className="hover:text-green-700">Contact</a>
          </nav>
          <Button className="rounded-2xl bg-green-700 hover:bg-green-800">Contact Us</Button>
        </div>
      </header>

      <section className="relative min-h-screen overflow-hidden bg-zinc-950 text-white">
        <img
          src="/mnt/data/a_professional_website_homepage_hero_banner_screen.png"
          alt="Fresh fruits and vegetables"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-4xl font-bold tracking-tight">DAR AL FARHAN</h1>
              <p className="text-sm md:text-base font-semibold text-white/90">FRUITS & VEGETABLES TRADING</p>
            </div>
            <nav className="hidden lg:flex gap-8 text-sm font-bold uppercase">
              <a href="#about" className="text-lime-400">Home</a>
              <a href="#about" className="hover:text-lime-400">About Us</a>
              <a href="#branches" className="hover:text-lime-400">Our Branches</a>
              <a href="#services" className="hover:text-lime-400">Products</a>
              <a href="#contact" className="hover:text-lime-400">Contact Us</a>
            </nav>
            <Button className="hidden md:flex rounded-xl bg-lime-600 hover:bg-lime-700 font-bold">
              <Phone className="w-4 h-4 mr-2" /> Contact Us
            </Button>
          </div>

          <div className="min-h-[72vh] flex items-center">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-2xl">
              <p className="uppercase text-lime-400 font-bold tracking-wide mb-5">Freshness You Can Trust</p>
              <h2 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 drop-shadow-lg">
                Premium Fruits & Vegetables Trading Across UAE
              </h2>
              <p className="text-lg md:text-xl text-white/90 leading-8 mb-8 max-w-xl drop-shadow">
                Dar Al Farhan is a leading name in fresh fruits and vegetables trading, committed to quality, freshness, and customer satisfaction.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-xl bg-lime-600 hover:bg-lime-700 font-bold">Our Products</Button>
                <Button size="lg" variant="outline" className="rounded-xl border-white text-white hover:bg-white hover:text-zinc-900 font-bold">Our Branches</Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="about" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-green-700 font-semibold mb-3">About Us</p>
            <h3 className="text-3xl md:text-4xl font-bold mb-5">A trusted fresh produce operator for supermarket branches</h3>
            <p className="text-zinc-600 leading-8">
              Dar Al Farhan Vegetables & Fruits Company specializes in operating fruit and vegetable sections inside supermarkets. Our team focuses on freshness, strong displays, proper documentation, and reliable daily supply to support branch performance and customer satisfaction.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Card className="rounded-3xl shadow-sm"><CardContent className="p-6"><p className="text-4xl font-bold text-green-700">7+</p><p className="text-zinc-600 mt-2">Managed Branches</p></CardContent></Card>
            <Card className="rounded-3xl shadow-sm"><CardContent className="p-6"><p className="text-4xl font-bold text-green-700">50+</p><p className="text-zinc-600 mt-2">Team Members</p></CardContent></Card>
            <Card className="rounded-3xl shadow-sm"><CardContent className="p-6"><p className="text-4xl font-bold text-green-700">Daily</p><p className="text-zinc-600 mt-2">Fresh Supply</p></CardContent></Card>
            <Card className="rounded-3xl shadow-sm"><CardContent className="p-6"><p className="text-4xl font-bold text-green-700">UAE</p><p className="text-zinc-600 mt-2">Based Operations</p></CardContent></Card>
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-green-700 font-semibold mb-3">What We Do</p>
            <h3 className="text-3xl md:text-4xl font-bold">Fresh produce operations built for performance</h3>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {services.map((service) => (
              <Card key={service.title} className="rounded-3xl shadow-sm hover:shadow-lg transition-shadow">
                <CardContent className="p-7">
                  <div className="w-14 h-14 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center mb-5">{service.icon}</div>
                  <h4 className="font-bold text-lg mb-3">{service.title}</h4>
                  <p className="text-zinc-600 leading-7 text-sm">{service.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      

      <section className="bg-green-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-5">Looking for a reliable fresh produce partner?</h3>
          <p className="text-green-50 max-w-2xl mx-auto mb-8">
            We are ready to support supermarket branches with strong operations, daily supply, attractive displays, and professional coordination.
          </p>
          <Button size="lg" className="rounded-2xl bg-white text-green-800 hover:bg-zinc-100">Contact Dar Al Farhan</Button>
        </div>
      </section>

      <footer id="contact" className="bg-zinc-950 text-white py-14">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-2xl font-bold">Dar Al Farhan</h4>
            <p className="text-zinc-400 mt-2">Vegetables & Fruits Company</p>
          </div>
          <div className="space-y-3 text-zinc-300">
            <p className="flex items-center gap-3"><Phone className="w-5 h-5" /> +971 50 158 2993</p>
            <div className="space-y-2">
              <p className="flex items-center gap-3"><Mail className="w-5 h-5" /> info@daralfarhan.com</p>
              <p className="flex items-center gap-3"><Mail className="w-5 h-5" /> accounts@daralfarhan.com</p>
            </div>
            <p className="flex items-center gap-3"><MapPin className="w-5 h-5" /> Abu Dhabi, United Arab Emirates</p>
          </div>
          <div className="text-zinc-400 md:text-right">
            <p>© 2026 Dar Al Farhan Vegetables & Fruits Company.</p>
            <p>All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
