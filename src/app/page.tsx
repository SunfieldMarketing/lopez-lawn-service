import Navbar from "@/components/Navbar";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[900px] flex items-center pt-24 overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Manicured lawn"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxBK3sufkbYdAbHrQBkvO6zuFkwse8sRyywVQ3l3hGPUXKMMdTpZCX8OesmO2NmzrMdFs1sxgo0jV1yGj2XTgsX8ihpq-iSCDyIkKYdGbZe_KML_KfXRAA3ivqbQbC8hK4oE83CP21xrScdyqy9JdlDQsEp7NVPdvgGc5xEVdhdP85ocSC-YdjOutBI0-_7Fu2e1CI2idd8SQmiEXmR_WMv7RjeB97A9-mz_hzY-V-4K923Qg8SDF2lJ_9bBmzZ5-HWz0jlMfpAeb_"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent md:via-background/60"></div>
          </div>
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 px-4 py-1 bg-secondary-container text-on-secondary-container rounded-full mb-4 shadow-sm border border-secondary/20">
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider font-bold">
                    5.0 Stars on Yelp
                  </span>
                </div>
                <h1 className="font-display-lg text-display-lg md:text-[64px] leading-tight mb-4 text-on-background drop-shadow-md">
                  Expert Lawn Care <br />
                  <span className="text-primary">for Fresno Homes</span>
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-lg drop-shadow-sm font-medium">
                  Elevate your curb appeal with precision mowing, sod
                  installation, and professional irrigation repair. We deliver
                  Pro-Max quality for property owners who demand excellence.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    className="px-8 py-4 bg-primary text-on-primary rounded-xl font-headline-md text-center shadow-lg hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
                    href="#quote"
                  >
                    Get a Free Quote
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                  <a
                    className="px-8 py-4 bg-surface/90 backdrop-blur-sm border-2 border-primary text-primary text-center rounded-xl font-headline-md hover:bg-primary/5 transition-all flex items-center justify-center gap-2"
                    href="#portfolio"
                  >
                    View Portfolio
                    <span className="material-symbols-outlined">photo_library</span>
                  </a>
                </div>
              </div>
              {/* Hero Lead Form */}
              <div className="hidden lg:block">
                <div className="bg-surface-container-lowest/95 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white/50 max-w-md ml-auto">
                  <h3 className="font-headline-md text-headline-md mb-2 text-primary">
                    Get Your Free Quote
                  </h3>
                  <p className="font-body-md text-on-surface-variant mb-6">
                    Transform your lawn today.
                  </p>
                  <form className="space-y-4">
                    <div>
                      <label
                        className="block font-label-md text-on-surface mb-1 font-semibold"
                        htmlFor="hero-name"
                      >
                        Full Name
                      </label>
                      <input
                        className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                        id="hero-name"
                        placeholder="John Doe"
                        type="text"
                      />
                    </div>
                    <div>
                      <label
                        className="block font-label-md text-on-surface mb-1 font-semibold"
                        htmlFor="hero-phone"
                      >
                        Phone Number
                      </label>
                      <input
                        className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                        id="hero-phone"
                        placeholder="(559) 000-0000"
                        type="tel"
                      />
                    </div>
                    <div>
                      <label
                        className="block font-label-md text-on-surface mb-1 font-semibold"
                        htmlFor="hero-service"
                      >
                        Desired Service
                      </label>
                      <select
                        className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                        id="hero-service"
                      >
                        <option>Sod Installation</option>
                        <option>Irrigation Repair</option>
                        <option>Weekly Maintenance</option>
                        <option>Other Service</option>
                      </select>
                    </div>
                    <div>
                      <label
                        className="block font-label-md text-on-surface mb-1 font-semibold"
                        htmlFor="hero-desc"
                      >
                        Project Description
                      </label>
                      <textarea
                        className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-2 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                        id="hero-desc"
                        placeholder="Briefly tell us about your lawn needs..."
                        rows={2}
                      ></textarea>
                    </div>
                    <button
                      type="button"
                      className="w-full py-3 bg-primary text-on-primary rounded-xl font-headline-md shadow-lg hover:bg-primary/90 hover:-translate-y-0.5 transition-all active:scale-95 mt-2"
                    >
                      Get My Free Quote
                    </button>
                    <div className="flex items-center justify-center gap-1 mt-4 py-2 px-3 bg-primary/10 text-primary rounded-lg">
                      <span className="material-symbols-outlined text-sm">
                        bolt
                      </span>
                      <span className="font-label-sm">
                        Typically respond in under 2 hours
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Us Section */}
        <section className="py-20 bg-surface" id="about">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    alt="Professional landscape gardener in Fresno"
                    className="w-full h-auto object-cover"
                    src="https://lh3.googleusercontent.com/aida/ADBb0ugmOUsx9LTnsnhhNAUWTenO5Xd836Mwf--CFwMzon6i0fwKcC-WK03YEiB91WssGvYwglAoTY7GP24esh12xkuLVYZCRs1Vr0w6quCMWVXf8nvsVwvUb1kCzK9BeRYBuL3tRRnXH85mLstTqyO5D3OmcLQZVwhqsP7yZA9Qhcy32XMtcyznBYlJZ_V3NxNtoP8pHC-h82dSbsqlQfu2d58z3Y7ahVMRR_1yc8Cufv-v_lgLY11ziqCYR-Vo"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-primary text-on-primary p-6 rounded-xl shadow-xl hidden md:block border-2 border-white">
                  <div className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-[40px]">
                      family_history
                    </span>
                    <div>
                      <p className="font-headline-md leading-tight text-white">
                        Family Owned
                      </p>
                      <p className="font-label-sm opacity-90 text-white">
                        Valley Values Since 2003
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <h2 className="font-display-lg text-headline-lg text-primary">
                  Rooted in Fresno Excellence
                </h2>
                <p className="font-body-lg text-on-surface-variant leading-relaxed">
                  At Lopez Lawn Service, we don&apos;t just cut grass—we cultivate
                  beauty for our neighbors. As a family-owned business born and
                  raised in the heart of the Valley, we understand the unique
                  challenges of Fresno&apos;s climate.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                  <div className="flex gap-4 bg-surface-container-low p-4 rounded-xl border border-outline-variant/20 hover:border-primary/30 transition-colors">
                    <span className="material-symbols-outlined text-primary flex-shrink-0 text-[28px]">
                      check_circle
                    </span>
                    <div>
                      <h4 className="font-headline-md text-[18px] text-on-surface">
                        Professional Precision
                      </h4>
                      <p className="font-body-md text-on-surface-variant text-sm mt-1">
                        Pro-Max quality standards on every single project, from
                        mowing to major repairs.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-4 bg-surface-container-low p-4 rounded-xl border border-outline-variant/20 hover:border-primary/30 transition-colors">
                    <span className="material-symbols-outlined text-primary flex-shrink-0 text-[28px]">
                      check_circle
                    </span>
                    <div>
                      <h4 className="font-headline-md text-[18px] text-on-surface">
                        Reliability Guaranteed
                      </h4>
                      <p className="font-body-md text-on-surface-variant text-sm mt-1">
                        We show up on time, every time, treating your property
                        with the respect it deserves.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comprehensive Services Section */}
        <section className="py-20 bg-surface-container-lowest" id="services">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display-lg text-headline-lg mb-4 text-on-surface">
                Premium Lawn Solutions
              </h2>
              <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
                From essential maintenance to complex irrigation repairs, we
                treat every lawn like a masterpiece.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Sod Installation",
                  icon: "grass",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvkZlQqNb9WrthZk8_AU45Nuk72O4nHu_26UIHAkOfMrRf2Qp62n40P50tz5ROxyQl9_NzPlICPELVqwLazDCVMLGLQRWNx1xQJOTCDE3Qn_vzJtMrh45dv_tH8dWcWtglD5rrq70ZRkD4HS7A2CChlCz54YxPIaC20ZEwmatY_OxL0eSd7FZkJCXImLCwNzvAAqDV5V55iasoCq59H2nL4r8uIEgSLbRtNGQqpC3AOnQZPtP-xjo5twJPN6SfwJD0YlX0sCF7wpkU",
                  desc: 'Instant curb appeal with premium "Nice dark green tall fescue." Expert soil prep and leveling included for a flawless finish.',
                },
                {
                  title: "Sprinkler Repair",
                  icon: "settings",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQfch5e-SVPNlc_xYtEcc8jn6D_8Yh2d2B5isHhhmsCnTRz7HaPrP95m2xY5GFtwmeazUpVljQNVxYXRUgoa3R44GkZCzz3dPNHhkzapqtbEu2l94JcrDUVSb7y4x_U55IG61MHs8lmqghLZFclpAEa0Ee8OBk95UF9kjbbXQkGj2-J9JcSvHX0-ZjmCAxrzof78l6UMMBHsh-DKEZoz5rHzv5oBAU2q0-0l6T_f1W-Hpi2aiinXyNvPemJgnYK9WB_QUDk4GBbBU7",
                  desc: "Valve replacements, leak detection, and timer optimization to keep Fresno lawns green year-round without wasting water.",
                },
                {
                  title: "Mowing & Edging",
                  icon: "content_cut",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVk2M0BTMWoyNjJCaTGG9qFeyJDXjTeIxugrdYbJClAHaT9q3Q_56Oz_fdF45dPNOTORTcmK8mj3J7ujMUrVSj6SZwqX1Q-dU5DhUtbIrr-rI6ksiUYhXLxExV34zQEnxhEwhSzJRI1m_1iOUsOgzxwSqS6wGXodIgyAvx39vnYv6zvmvLdiTptY5ZxzAqIdCPgNm3xD5HRKp1eL3vrqe1ws4qG2Ou7v99tlyezhJic4rSKwJ5rhUwoFwYWFQO0Yk9YvLfU2snzEw3",
                  desc: "Precise patterns and razor-sharp edges for that professional golf course look. Weekly and bi-weekly plans available.",
                },
                {
                  title: "Fertilizer & Weeding",
                  icon: "science",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiOib0xcIuJUL627NVQMIX-jD-bCq234NOXdZCR3r9uadD5f14pjj1uUOoYMgB7FdnSlu9xlv_SuuS5m7n9v7j0BJ8QA8JFirCmDPHnIDzp93K_YNyUl1XQqvaiVplCt0RPVCP-nMZXtUx2O-5eW9U4EIOZTumirSYFh_zZCNBlZqA3sXFyMJfuaejNvAJ1KZl5f97PDidCj9fjJ8dVRbWVKfM6C4fKCIkiLfB7cY4UGUFOeGys0bHLqsUN0TOBlxyLiEjvh9zn4Pf",
                  desc: "Scientific nutrient application and proactive weeding to ensure your soil remains healthy and your turf remains pure.",
                },
              ].map((svc, i) => (
                <div
                  key={i}
                  className="flex flex-col bg-surface rounded-2xl overflow-hidden border border-outline-variant hover:border-primary transition-all duration-300 shadow-sm group hover:shadow-lg"
                >
                  <div className="h-48 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt={svc.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      src={svc.img}
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="material-symbols-outlined text-primary text-[28px]">
                        {svc.icon}
                      </span>
                      <h3 className="font-headline-md text-[20px] text-on-surface">
                        {svc.title}
                      </h3>
                    </div>
                    <p className="font-body-md text-on-surface-variant mb-6 flex-grow leading-relaxed">
                      {svc.desc}
                    </p>
                    <a
                      href="#quote"
                      className="text-primary font-label-md flex items-center gap-1 hover:gap-2 transition-all font-semibold"
                    >
                      Learn More
                      <span className="material-symbols-outlined text-sm">
                        arrow_forward
                      </span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <a
                href="#quote"
                className="inline-block px-8 py-4 bg-primary text-on-primary rounded-xl font-headline-md shadow-md hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                Request Pricing for All Services
              </a>
            </div>
          </div>
        </section>

        {/* Service Area Section */}
        <section className="py-20 bg-surface-container-low" id="area">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display-lg text-headline-lg mb-6 text-primary">
                  Serving the Heart of the Valley
                </h2>
                <p className="font-body-lg text-on-surface-variant mb-8 leading-relaxed">
                  We provide premium lawn care to homeowners across the greater
                  Central Valley. We cover all zip codes within a 30-mile radius
                  of Fresno, bringing our expert services right to your doorstep.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    { city: "Fresno", zips: "93701 - 93730" },
                    { city: "Clovis", zips: "93611, 93612, 93619" },
                    { city: "Madera", zips: "93636, 93637, 93638" },
                    { city: "Sanger", zips: "93657" },
                    { city: "Fowler", zips: "93625" },
                    { city: "Selma", zips: "93662" },
                  ].map((area) => (
                    <div
                      key={area.city}
                      className="flex items-center justify-start gap-4 p-4 bg-surface rounded-xl border border-outline-variant/30 hover:border-primary/50 hover:bg-primary/5 transition-colors"
                    >
                      <span className="material-symbols-outlined text-primary text-[28px]">
                        location_on
                      </span>
                      <div>
                        <span className="block font-headline-md text-lg font-semibold text-on-surface leading-tight">
                          {area.city}
                        </span>
                        <span className="block font-body-md text-sm text-on-surface-variant">
                          {area.zips}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-video lg:aspect-square bg-surface rounded-3xl border-4 border-white shadow-2xl overflow-hidden relative group">
                  <iframe
                    title="Service Area Map"
                    allowFullScreen
                    className="w-full h-full border-0 transition-all duration-700"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://maps.google.com/maps?q=Fresno,CA&t=&z=9&ie=UTF8&iwloc=&output=embed"
                  ></iframe>
                  <div className="absolute bottom-4 left-4 bg-surface/90 backdrop-blur p-4 rounded-xl border border-outline-variant/30 hidden sm:flex items-center justify-between shadow-lg">
                    <div>
                      <p className="font-label-sm text-[10px] uppercase text-primary font-bold tracking-wider">
                        Base of Operations
                      </p>
                      <p className="font-body-md font-bold text-on-surface">
                        N. Blackstone Ave, Fresno
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-primary ml-4 text-[28px]">
                      explore
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 glass-card p-4 rounded-xl shadow-xl border border-primary/20 bg-surface/95">
                    <div className="text-center">
                      <p className="text-headline-lg text-primary font-bold leading-none text-4xl">
                        15+
                      </p>
                      <p className="font-label-sm text-[10px] uppercase font-bold text-on-surface-variant tracking-wider mt-1">
                        Years in Fresno
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section with Interactive Slider */}
        <section className="py-20 bg-surface" id="portfolio">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
              <div>
                <h2 className="font-display-lg text-headline-lg mb-2 text-on-surface">
                  Results You Can See
                </h2>
                <p className="font-body-lg text-on-surface-variant">
                  We specialize in complete lawn restorations. Drag the slider to see how we turn neglected properties into vibrant, healthy landscapes.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="px-6 py-2 glass-card rounded-lg flex items-center gap-2 bg-primary/5 border-primary/20">
                  <span className="material-symbols-outlined text-primary text-[24px]">
                    verified
                  </span>
                  <span className="font-label-md font-semibold text-primary">
                    Licensed & Insured
                  </span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <BeforeAfterSlider />
              <div className="space-y-8">
                <div className="bg-surface-container-lowest p-8 rounded-2xl border border-outline-variant/50 shadow-lg">
                  <h4 className="font-headline-md text-headline-md text-primary mb-4">
                    The Lopez Difference
                  </h4>
                  <p className="font-body-md text-on-surface-variant mb-8 leading-relaxed text-lg">
                    Our signature &quot;Nice dark green tall fescue&quot;
                    installation includes specialized irrigation valve
                    replacements to ensure optimal hydration in Fresno&apos;s
                    valley climate. A healthy lawn is more resilient to heat and requires less water in the long run.
                  </p>
                  <div className="flex flex-col gap-4">
                    <a
                      className="w-full px-8 py-4 bg-primary text-on-primary text-center rounded-xl font-headline-md shadow hover:bg-primary/90 transition-all flex justify-center items-center gap-2"
                      href="#quote"
                    >
                      Get a Free Quote Today
                      <span className="material-symbols-outlined">
                        calendar_today
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-surface-container" id="reviews">
          <div className="max-w-7xl mx-auto px-6 md:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display-lg text-headline-lg mb-4 text-on-surface">
                What Your Neighbors Say
              </h2>
              <p className="font-body-lg text-on-surface-variant">
                Don&apos;t just take our word for it. We&apos;ve earned a 5-star
                reputation in Fresno.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  text: "Lopez Lawn Service transformed my yard in just two days. The sprinkler repair was perfect and the new sod is incredibly dark and lush.",
                  name: "James T.",
                  role: "Fresno Homeowner",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuApJ1cgNHHPJesdX5jjDevekSP46szNCV7Ub6Lm8qsPqCtyCPUYBhIiN70Nk-xd9Q1Z7nTkBdLdRC0VnLpFgM7JzBfOA9lC-DEtFzwnhsHQef00uoSttt0d04XPO2wsCSso9TQMR4nPqHYIYI7cyFLv4YcuyyzS3Np4VbXlgg7GYGaOvdIJrzs-OqilTRFJ8CKTe9GGHu9VFeWqAFGQugpZQbcgy9xSsVpyB5E1CJYWVwZmGMRiBWTAuic9Sgrtwp8aUXcgqklCgnco",
                },
                {
                  text: "Reliable and professional. They show up on time every week and the edging is razor-sharp. Best mowing service in Clovis hands down.",
                  name: "Maria R.",
                  role: "Clovis Resident",
                  img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBLy-h9WXRcJLYgGsEcolkfjeEWSwme31xD79ZWQTQiSIJog2FFWuL0MFV0_4dUckJjluXc8hUFfFChBlyIekQTfTcJTMJSoBgP0IIUOhtMzqwGcaeN2DV8EPu4AMIuKAYd3V9Ul2JGtNutdZjfaPCTkvV_5MMlPz-Qtz07pdWYAnl2Wk5vtzQJ5lNzQipOlMcHf8aDW_zjYgfIwRXtlSSESkr4M0w8sGjIRXZqtRHPPHpDKX0Vjb7P8_UYh4Je97CGs71GiMjparaz",
                },
                {
                  text: "I had a major leak in my irrigation system and they fixed it the same day I called. Very reasonable pricing and expert work.",
                  name: "David T.",
                  role: "North Fresno Homeowner",
                  initials: "DT",
                },
              ].map((rev, i) => (
                <div
                  key={i}
                  className="bg-surface p-8 rounded-2xl shadow-sm border border-outline-variant/30 flex flex-col hover:shadow-md transition-shadow"
                >
                  <div className="flex text-primary mb-6 gap-1">
                    {[...Array(5)].map((_, j) => (
                      <span
                        key={j}
                        className="material-symbols-outlined text-[20px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-body-md text-on-surface italic mb-8 flex-grow leading-relaxed">
                    &quot;{rev.text}&quot;
                  </p>
                  <div className="flex items-center gap-4 pt-6 border-t border-outline-variant/20">
                    {rev.img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        alt={rev.name}
                        className="w-12 h-12 rounded-full object-cover shadow-sm border border-outline-variant/30"
                        src={rev.img}
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg shadow-sm border border-primary/20">
                        {rev.initials}
                      </div>
                    )}
                    <div>
                      <p className="font-label-md font-bold text-on-surface">
                        {rev.name}
                      </p>
                      <p className="text-[12px] text-on-surface-variant font-medium">
                        {rev.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-surface" id="faq">
          <div className="max-w-3xl mx-auto px-6 md:px-8">
            <div className="text-center mb-12">
              <h2 className="font-display-lg text-headline-lg mb-4 text-on-surface">
                Frequently Asked Questions
              </h2>
              <p className="font-body-lg text-on-surface-variant">
                Got questions? We&apos;ve got answers.
              </p>
            </div>
            <div className="space-y-4">
              {[
                {
                  q: "What is the best time of year to install new sod in Fresno?",
                  a: "In the Central Valley, both spring and fall are ideal for fescue installation. We avoid the extreme summer heat to ensure the roots can establish without excessive stress.",
                },
                {
                  q: "Do you provide free estimates?",
                  a: "Yes! We offer 100% free, no-obligation quotes for all our services, from routine mowing to full landscaping renovations.",
                },
                {
                  q: "How often should I have my lawn mowed?",
                  a: "For Fresno's tall fescue, we recommend weekly mowing during the peak growing seasons (Spring/Fall) and bi-weekly during slower periods.",
                },
                {
                  q: "Can you help with broken sprinkler valves?",
                  a: "Absolutely. Irrigation repair is one of our specialties. We handle valve replacements, head adjustments, and timer troubleshooting.",
                },
              ].map((faq, i) => (
                <details
                  key={i}
                  className="group bg-surface-container-low rounded-xl border border-outline-variant/30 overflow-hidden"
                >
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none font-headline-md text-[18px] font-semibold text-on-surface hover:bg-surface-container transition-colors">
                    {faq.q}
                    <span className="material-symbols-outlined faq-icon faq-transition text-primary">
                      expand_more
                    </span>
                  </summary>
                  <div className="px-6 pb-6 font-body-md text-on-surface-variant leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Footer Lead Section */}
        <section
          className="py-20 bg-primary-container/10 border-y border-outline-variant/20 relative overflow-hidden"
          id="quote"
        >
          {/* Decorative background elements */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-display-lg text-headline-lg mb-6 text-primary">
                  Ready for Greener Pastures?
                </h2>
                <p className="font-body-lg text-on-surface-variant mb-12 leading-relaxed text-lg">
                  Join hundreds of satisfied Fresno homeowners. Submit your
                  project details below and we&apos;ll get back to you with a
                  personalized, free quote within hours.
                </p>
                <div className="space-y-8">
                  <div className="flex items-center gap-6 bg-surface/50 p-4 rounded-xl">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[28px]">
                        verified_user
                      </span>
                    </div>
                    <div>
                      <p className="font-headline-md text-[20px] text-on-surface">
                        Satisfaction Guaranteed
                      </p>
                      <p className="font-body-md text-on-surface-variant text-base mt-1">
                        We&apos;re not finished until you&apos;re thrilled.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 bg-surface/50 p-4 rounded-xl">
                    <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                      <span className="material-symbols-outlined text-[28px]">
                        support_agent
                      </span>
                    </div>
                    <div>
                      <p className="font-headline-md text-[20px] text-on-surface">
                        Expert Consultation
                      </p>
                      <p className="font-body-md text-on-surface-variant text-base mt-1">
                        Our lawn specialists help you choose the best turf for
                        your soil.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-surface p-8 md:p-10 rounded-3xl shadow-xl border border-outline-variant/50 relative">
                {/* Form header accent */}
                <div className="absolute top-0 left-0 w-full h-2 bg-primary rounded-t-3xl"></div>
                <h3 className="font-headline-md text-2xl mb-6 text-on-surface">
                  Request Your Estimate
                </h3>
                <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      className="block font-label-md text-on-surface mb-2 font-semibold"
                      htmlFor="foot-name"
                    >
                      Full Name
                    </label>
                    <input
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      id="foot-name"
                      placeholder="John Doe"
                      type="text"
                    />
                  </div>
                  <div>
                    <label
                      className="block font-label-md text-on-surface mb-2 font-semibold"
                      htmlFor="foot-phone"
                    >
                      Phone Number
                    </label>
                    <input
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      id="foot-phone"
                      placeholder="(559) 000-0000"
                      type="tel"
                    />
                  </div>
                  <div>
                    <label
                      className="block font-label-md text-on-surface mb-2 font-semibold"
                      htmlFor="foot-service"
                    >
                      Service Requested
                    </label>
                    <select
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
                      id="foot-service"
                    >
                      <option>Sod Installation</option>
                      <option>Irrigation Repair</option>
                      <option>Mowing & Edging</option>
                      <option>Full Renovation</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      className="block font-label-md text-on-surface mb-2 font-semibold"
                      htmlFor="foot-desc"
                    >
                      Project Description
                    </label>
                    <textarea
                      className="w-full rounded-xl border border-outline-variant bg-surface-container-low px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
                      id="foot-desc"
                      placeholder="Describe your project size, condition, or any specific concerns..."
                      rows={4}
                    ></textarea>
                  </div>
                  <div className="sm:col-span-2 pt-4">
                    <button
                      type="button"
                      className="w-full py-4 bg-primary text-on-primary rounded-xl font-headline-md shadow-lg hover:bg-primary/90 hover:-translate-y-0.5 transition-all active:scale-95 flex items-center justify-center gap-2 text-lg"
                    >
                      Get My Free Quote
                      <span className="material-symbols-outlined">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest dark:bg-inverse-surface border-t border-outline-variant/20 full-width">
        <div className="w-full px-6 md:px-8 py-16 flex flex-col md:flex-row justify-between items-start gap-12 max-w-7xl mx-auto">
          <div className="max-w-xs">
            <div className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed-dim mb-4">
              Lopez Lawn Service
            </div>
            <p className="font-body-md text-on-surface-variant dark:text-surface-variant mb-4 leading-relaxed">
              Fresno&apos;s premier lawn care specialists. Licensed, insured,
              and dedicated to greening the valley one lawn at a time.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 w-full md:w-auto">
            <div>
              <h5 className="font-label-sm text-label-sm uppercase text-primary mb-4 font-bold tracking-wider">
                Services
              </h5>
              <ul className="space-y-3">
                <li>
                  <a
                    className="font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors font-medium"
                    href="#"
                  >
                    Sod Installation
                  </a>
                </li>
                <li>
                  <a
                    className="font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors font-medium"
                    href="#"
                  >
                    Irrigation Repair
                  </a>
                </li>
                <li>
                  <a
                    className="font-body-md text-on-surface-variant dark:text-surface-variant hover:text-primary transition-colors font-medium"
                    href="#"
                  >
                    Mowing & Maintenance
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-label-sm text-label-sm uppercase text-primary mb-4 font-bold tracking-wider">
                Quick Links
              </h5>
              <ul className="space-y-3 text-body-md text-on-surface-variant dark:text-surface-variant">
                <li className="flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined text-[20px]">
                    schedule
                  </span>{" "}
                  Mon-Fri: 7:30 AM - 4:00 PM
                </li>
                <li className="flex items-center gap-2 font-semibold text-primary">
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    grade
                  </span>{" "}
                  5.0 Stars on Yelp
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-6 border-t border-outline-variant/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-label-sm text-label-sm text-on-surface-variant dark:text-surface-variant font-medium">
            © {new Date().getFullYear()} Lopez Lawn Service Fresno. Licensed & Insured.
          </p>
          <div className="flex gap-6">
            <a
              className="text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined">share</span>
            </a>
            <a
              className="text-on-surface-variant hover:text-primary transition-colors"
              href="#"
            >
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
