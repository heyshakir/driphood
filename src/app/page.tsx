import Hero from "@/components/home/hero";
import NewDrops from "@/components/home/new-drops";
import FeaturedCollection from "@/components/home/featured-collection";
import BrandStory from "@/components/home/brand-story";

export default function Home() {
  return (
    <>
      <Hero />
      <NewDrops />
      <FeaturedCollection />
      <BrandStory />
      
      {/* Newsletter / Why shop with us section from image */}
      <section className="py-24 bg-secondary">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Quality First",
                desc: "Premium fabrics and meticulous construction for long-lasting wear.",
              },
              {
                title: "Free Delivery",
                desc: "Complimentary shipping on all orders over $150. Global reach.",
              },
              {
                title: "Secure Payment",
                desc: "100% secure checkout with encrypted payment methods.",
              },
            ].map((item, i) => (
              <div key={i} className="text-center md:text-left">
                <h3 className="text-lg font-black uppercase tracking-tighter mb-4">{item.title}</h3>
                <p className="text-sm text-accent max-w-xs uppercase tracking-widest font-bold">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
