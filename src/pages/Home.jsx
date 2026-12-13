
import React from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Flower2,
  Sparkles,
  Truck,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const categories = [
  {
    title: "Premium Tents",
    subtitle: "Beautiful tents for every occasion",
    image:
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=900&q=85",
    path: "/tents",
  },
  {
    title: "Artificial Flowers",
    subtitle: "Timeless beauty for every space",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=85",
    path: "/flowers",
  },
  {
    title: "Wedding Decor",
    subtitle: "Make your special day unforgettable",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85",
    path: "/wedding-decor",
  },
  {
    title: "Lighting",
    subtitle: "Give your celebrations a magical glow",
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=85",
    path: "/lighting",
  },
];

const tentProducts = [
  {
    name: "Luxury Outdoor Tent",
    category: "Premium Tent Collection",
    price: "₹8,999",
    oldPrice: "₹11,999",
    image:
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Elegant Wedding Canopy",
    category: "Wedding Tent",
    price: "₹12,499",
    oldPrice: "₹15,999",
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Garden Party Tent",
    category: "Outdoor Collection",
    price: "₹6,499",
    oldPrice: "₹8,499",
    image:
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=800&q=85",
  },
];

const flowerProducts = [
  {
    name: "Pink Rose Arrangement",
    category: "Artificial Flowers",
    price: "₹899",
    oldPrice: "₹1,299",
    image:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Elegant White Bouquet",
    category: "Flower Bouquet",
    price: "₹1,199",
    oldPrice: "₹1,499",
    image:
      "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Colorful Floral Decor",
    category: "Decorative Flowers",
    price: "₹1,499",
    oldPrice: "₹1,899",
    image:
      "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=800&q=85",
  },
];

function SectionHeading({ eyebrow, title, description, link, path }) {
  return (
    <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-[#A98ABF]">
          {eyebrow}
        </p>
        <h2 className="font-serif text-3xl font-bold text-[#493451] sm:text-4xl">
          {title}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-7 text-[#817487]">
          {description}
        </p>
      </div>

      {link && (
        <Link
          to={path}
          className="group inline-flex w-fit items-center gap-2 text-sm font-bold text-[#493451] transition hover:text-[#A98ABF]"
        >
          {link}
          <ArrowRight
            size={17}
            className="transition group-hover:translate-x-1"
          />
        </Link>
      )}
    </div>
  );
}

function ProductCard({ product }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-[#EEE5F1] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#493451]/10">
      <div className="relative h-64 overflow-hidden bg-[#F0E8F5]">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#493451]">
          Featured
        </span>

        <Link
          to="/decor"
          aria-label={`View ${product.name}`}
          className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-white text-[#493451] opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight size={20} />
        </Link>
      </div>

      <div className="p-5">
        <p className="text-xs font-medium text-[#A98ABF]">
          {product.category}
        </p>

        <h3 className="mt-2 font-serif text-lg font-bold text-[#493451]">
          {product.name}
        </h3>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-[#493451]">
              {product.price}
            </span>
            <span className="text-xs text-[#A99EAA] line-through">
              {product.oldPrice}
            </span>
          </div>

          <Link
            to="/tent"
            className="rounded-full border border-[#493451] px-4 py-2 text-xs font-bold text-[#493451] transition hover:bg-[#493451] hover:text-white"
          >
            Explore
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#FBF8FC]">

      {/* HERO BACKGROUND IMAGE */}
      <section className="relative flex min-h-[540px] items-center sm:min-h-[620px] lg:min-h-[680px]">

        <img
          src="https://images.unsplash.com/photo-1686550119102-f57c5afb5199?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt="Beautiful outdoor event tent"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* DARK OVERLAY FOR TEXT VISIBILITY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#25172D]/90 via-[#493451]/65 to-[#493451]/10" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:px-12">
          <div className="max-w-2xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider text-white backdrop-blur-sm">
              <Sparkles size={15} />
              BEAUTIFUL SPACES, BEAUTIFUL MOMENTS
            </div>

            <h1 className="font-serif text-4xl font-bold leading-[1.15] text-white sm:text-5xl lg:text-7xl">
              Create Beautiful
              <span className="mt-2 block italic text-[#E5D2F0]">
                Moments & Spaces.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-white/85 sm:text-base">
              Discover elegant tents, artificial flowers and beautiful
              decorations. Everything you need to make every celebration
              unforgettable.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/tents"
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#493451] transition hover:bg-[#E8D9F0]"
              >
                Explore Collection
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/flowers"
                className="rounded-full border border-white/60 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Discover More
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-9 border-t border-white/30 pt-7">
              <div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  100+
                </h3>
                <p className="mt-1 text-xs text-white/75">Decor Products</p>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  20+
                </h3>
                <p className="mt-1 text-xs text-white/75">Design Styles</p>
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-white">
                  Premium
                </h3>
                <p className="mt-1 text-xs text-white/75">Collections</p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-[#FBF8FC] to-transparent" />
      </section>

      {/* FEATURES */}
      <section className="border-y border-[#EEE5F1] bg-white px-4 py-7 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-7 md:grid-cols-4">
          {[
            { icon: Truck, title: "Free Shipping", sub: "Above ₹999" },
            { icon: ShieldCheck, title: "Secure Payments", sub: "Safe checkout" },
            { icon: Sparkles, title: "Premium Quality", sub: "Carefully selected" },
            { icon: Headphones, title: "Customer Support", sub: "Here to help you" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0E8F5] text-[#493451]">
                <item.icon size={21} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#493451]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[10px] text-[#817487] sm:text-xs">
                  {item.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-4 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Explore Our World"
            title="Shop By Collection"
            description="Find the perfect pieces to transform your celebrations, events and everyday spaces."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((item, index) => (
              <Link
                key={item.title}
                to={item.path}
                className={`group relative h-[330px] overflow-hidden rounded-2xl ${
                  index % 2 === 1 ? "lg:mt-8" : ""
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#25172D]/90 via-[#493451]/15 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-serif text-2xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-white/80">
                    {item.subtitle}
                  </p>
                  <div className="mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#493451] transition group-hover:w-12 group-hover:bg-[#DCC8E9]">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TENT COLLECTION */}
      <section className="bg-white px-4 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Our Tent Collection"
            title="Find Your Perfect Tent"
            description="Explore stylish outdoor tents and elegant event setups designed for memorable occasions."
            link="View All Tents"
            path="/tents"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tentProducts.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl bg-[#F0E8F5] md:grid md:grid-cols-2">
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A98ABF]">
                Made For Celebrations
              </p>
              <h3 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#493451] sm:text-4xl">
                Give Your Events
                <span className="block italic">A Beautiful Setting.</span>
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-[#817487]">
                From intimate garden gatherings to grand celebrations,
                discover tent styles that bring your vision to life.
              </p>
              <Link
                to="/tents"
                className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-[#493451] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#62466D]"
              >
                Explore Tents <ArrowRight size={17} />
              </Link>
            </div>

            <img
              src="https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=85"
              alt="Outdoor event tent"
              className="h-full min-h-[270px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FLOWER COLLECTION */}
      <section className="px-4 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="A Touch Of Nature"
            title="Beautiful Artificial Flowers"
            description="Add everlasting charm to your home, wedding celebrations and special occasions with our floral collection."
            link="View All Flowers"
            path="/flowers"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {flowerProducts.map((product) => (
              <ProductCard key={product.name} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* WEDDING DECOR */}
      <section className="px-4 pb-20 sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px]">
          <img
            src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=90"
            alt="Wedding decoration setup"
            className="h-[430px] w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#302039]/90 via-[#493451]/55 to-transparent" />

          <div className="absolute inset-y-0 left-0 flex max-w-xl flex-col justify-center px-7 sm:px-14">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E1CFEA]">
              Special Moments Deserve Special Decor
            </p>
            <h2 className="mt-5 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              Make Your Wedding
              <span className="block italic text-[#E1CFEA]">
                Truly Magical.
              </span>
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/80">
              Discover beautiful wedding decorations, floral arrangements
              and elegant event essentials.
            </p>
            <Link
              to="/wedding-decor"
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#493451] transition hover:bg-[#E8D9F0]"
            >
              Explore Wedding Decor <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* LIGHTING */}
      <section className="bg-[#493451] px-4 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#DCC8E9]">
              Light Up Your Celebrations
            </p>
            <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
              Create A Magical
              <span className="block italic text-[#DCC8E9]">
                Atmosphere.
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/70">
              Explore decorative lighting options that add warmth,
              elegance and charm to your special spaces.
            </p>
            <Link
              to="/lighting"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#493451] transition hover:bg-[#E8D9F0]"
            >
              Explore Lighting <ArrowRight size={17} />
            </Link>
          </div>

          <img
            src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1100&q=85"
            alt="Decorative ambient lighting"
            className="h-[300px] w-full rounded-2xl object-cover sm:h-[360px]"
          />
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-4 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A98ABF]">
            The DecorNest Promise
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#493451] sm:text-4xl">
            Why Choose DecorNest?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#817487]">
            We believe every space deserves a little beauty and every
            celebration deserves something special.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Flower2,
                title: "Beautiful Designs",
                text: "Thoughtfully selected designs for every occasion.",
              },
              {
                icon: ShieldCheck,
                title: "Quality Products",
                text: "Products selected with care and attention.",
              },
              {
                icon: Truck,
                title: "Easy Shopping",
                text: "A convenient shopping experience from start to finish.",
              },
              {
                icon: Headphones,
                title: "Helpful Support",
                text: "We're here to help with your shopping queries.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#EEE5F1] bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#493451]/10"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0E8F5] text-[#493451]">
                  <item.icon size={26} />
                </div>
                <h3 className="mt-5 font-serif text-lg font-bold text-[#493451]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#817487]">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL BANNER */}
      <section className="px-4 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#F0E8F5] px-6 py-12 text-center sm:px-12">
          <Sparkles className="mx-auto text-[#A98ABF]" size={30} />
          <h2 className="mt-4 font-serif text-3xl font-bold text-[#493451]">
            Make Every Moment Beautiful
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#817487]">
            Explore our collections and find something special for your
            home, events and celebrations.
          </p>
          <Link
            to="/decor"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#493451] px-8 py-3.5 text-sm font-bold text-white transition hover:bg-[#62466D]"
          >
            Start Exploring <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#302039] px-4 pb-8 pt-14 text-white sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" className="inline-flex items-center gap-2">
              <Flower2 size={32} className="text-[#DCC8E9]" />
              <span className="font-serif text-2xl font-bold">
                DecorNest
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              Discover beautiful decor, elegant tents and artificial
              flowers for every special occasion.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/60">
              <Link className="hover:text-white" to="/">Home</Link>
              <Link className="hover:text-white" to="/about">About Us</Link>
              <Link className="hover:text-white" to="/contact">Contact</Link>
              <Link className="hover:text-white" to="/shipping">Shipping</Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Our Collections</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-white/60">
              <Link className="hover:text-white" to="/tents">Tents</Link>
              <Link className="hover:text-white" to="/flowers">Flowers</Link>
              <Link className="hover:text-white" to="/wedding-decor">Wedding Decor</Link>
              <Link className="hover:text-white" to="/lighting">Lighting</Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Customer Support</h3>
            <p className="mt-5 text-sm leading-7 text-white/60">
              Have questions about our products or orders? Visit our
              contact page and we'll be happy to help.
            </p>
            <Link
              to="/contact"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#DCC8E9] hover:text-white"
            >
              Contact Us <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/15 pt-6 text-center text-xs text-white/45">
          © {new Date().getFullYear()} DecorNest. All Rights Reserved.
        </div>
      </footer>
    </main>
  );
}
