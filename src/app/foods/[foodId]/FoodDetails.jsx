import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const FoodDetails = async ({ params }) => {
  const { foodId } = await params;

  const response = await fetch(
    `https://phi-lab-server.vercel.app/api/v1/lab/foods/${encodeURIComponent(foodId)}`,
    {
      cache: "no-store",
    },
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Failed to fetch food details");
  }

  const result = await response.json();
  const food = result?.data;

  if (!food || String(food.id) !== String(foodId)) {
    notFound();
  }

  const nutrition = food.approximate_nutrition_per_serving;
  const dhakaPrices = food.possible_price_in_dhaka;

  const nutritionItems = [
    {
      label: "Calories",
      value: nutrition?.calories,
      icon: "🔥",
    },
    {
      label: "Protein",
      value: nutrition?.protein,
      icon: "💪",
    },
    {
      label: "Carbs",
      value: nutrition?.carbohydrates,
      icon: "🌾",
    },
    {
      label: "Fat",
      value: nutrition?.fat,
      icon: "🥑",
    },
    {
      label: "Fiber",
      value: nutrition?.fiber,
      icon: "🥬",
    },
  ];

  const priceItems = [
    {
      label: "Home Cooked",
      value: dhakaPrices?.home_cooked,
      description: "Prepared at home",
      icon: "🏠",
    },
    {
      label: "Street Food",
      value: dhakaPrices?.street_food_or_small_restaurant,
      description: "Local restaurants",
      icon: "🍽️",
    },
    {
      label: "Healthy Cafe",
      value: dhakaPrices?.cafe_or_healthy_eatery,
      description: "Premium dining",
      icon: "☕",
    },
  ];

  return (
    <main className="min-h-screen bg-base-100 text-base-content">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#10251d] text-white">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          {/* Breadcrumb */}
          <div className="mb-8 flex flex-wrap items-center gap-2 text-sm text-white/60">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/foods" className="transition hover:text-white">
              Foods
            </Link>
            <span>/</span>
            <span className="max-w-[180px] truncate text-emerald-300">
              {food.dish_name}
            </span>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* Hero Content */}
            <div className="order-2 lg:order-1">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  {food.category || "Fresh Food"}
                </span>

                <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm">
                  <span className="text-amber-400">★</span>
                  <span className="font-semibold">{food.rating}</span>
                  <span className="text-white/60">Rating</span>
                </span>
              </div>

              <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl xl:text-6xl">
                {food.dish_name}
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                {food.origin_and_popularity}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-white/75">
                <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                  <span>🌿</span>
                  Healthy Choice
                </span>

                <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2">
                  <span>🍋</span>
                  Fresh Ingredients
                </span>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/50">
                    Menu Price
                  </p>
                  <p className="mt-1 text-3xl font-bold text-emerald-300">
                    ৳{food.price}
                  </p>
                </div>

                <div className="h-12 w-px bg-white/20" />

                <div>
                  <p className="text-xs uppercase tracking-widest text-white/50">
                    Cuisine
                  </p>
                  <p className="mt-1 max-w-[220px] text-sm font-medium text-white">
                    {food.cuisine}
                  </p>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  href="/foods"
                  className="btn border-0 bg-emerald-500 px-7 text-white shadow-lg shadow-emerald-900/30 hover:bg-emerald-400"
                >
                  Explore More Foods
                  <span aria-hidden="true">→</span>
                </Link>

                <Link
                  href="/"
                  className="btn btn-outline border-white/30 text-white hover:border-white hover:bg-white hover:text-[#10251d]"
                >
                  Back to Home
                </Link>
              </div>

              <p className="mt-7 text-xs text-white/40">Food ID: {food.id}</p>
            </div>

            {/* Hero Image */}
            <div className="order-1 lg:order-2">
              <div className="relative mx-auto w-full max-w-xl">
                <div className="absolute -inset-3 rounded-[2rem] bg-emerald-400/20 blur-2xl" />

                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-2xl">
                  <Image
                    src={food.image_link}
                    alt={food.dish_name}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                    className="object-cover transition duration-700 hover:scale-105"
                  />

                  <div className="absolute bottom-4 left-4 rounded-2xl border border-white/20 bg-black/50 px-4 py-3 text-white backdrop-blur-md">
                    <p className="text-xs text-white/70">Customer Rating</p>
                    <p className="mt-1 text-lg font-bold">
                      ★ {food.rating} / 5
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl space-y-20 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        {/* Nutrition Section */}
        <section>
          <div className="mb-8 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
              Nutrition Facts
            </span>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              What's Inside Your Meal?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-base-content/60">
              Approximate nutritional information per serving to help you make
              smarter food choices.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {nutritionItems.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-base-300 bg-base-200/50 p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-lg sm:p-6"
              >
                <div className="text-3xl">{item.icon}</div>
                <p className="mt-4 text-xs font-medium text-base-content/60 sm:text-sm">
                  {item.label}
                </p>
                <p className="mt-2 text-lg font-bold text-emerald-600 sm:text-xl">
                  {item.value || "N/A"}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Ingredients Section */}
        <section>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
                Fresh & Natural
              </span>
              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                Main Ingredients
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-base-content/60">
              Carefully selected ingredients come together to create a delicious
              and balanced meal.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {food.main_ingredients?.map((ingredient, index) => (
              <div
                key={`${index}-${ingredient}`}
                className="group flex items-start gap-4 rounded-2xl border border-base-300 bg-base-100 p-5 transition duration-300 hover:border-emerald-500/50 hover:bg-emerald-500/5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 font-bold text-emerald-600 transition group-hover:bg-emerald-500 group-hover:text-white">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <p className="text-sm leading-6 text-base-content/80">
                  {ingredient}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cooking Steps */}
        <section>
          <div className="mb-10 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
              From Kitchen
            </span>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              How It's Prepared
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-base-content/60">
              Follow the preparation process to understand how this delicious
              meal comes together.
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
              {food.cooking_steps?.map((step, index) => (
                <li key={`${index}-${step}`}>
                  <div className="timeline-middle">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-white shadow-lg shadow-emerald-500/20">
                      {index + 1}
                    </div>
                  </div>

                  <div
                    className={`${
                      index % 2 === 0
                        ? "timeline-start md:text-end"
                        : "timeline-end"
                    } mb-10`}
                  >
                    <div className="rounded-2xl border border-base-300 bg-base-200/50 p-5 text-left shadow-sm sm:p-6">
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-emerald-600">
                        Step {index + 1}
                      </p>
                      <p className="text-sm leading-7 text-base-content/75">
                        {step}
                      </p>
                    </div>
                  </div>

                  <hr className="bg-emerald-500/30" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Dhaka Price Section */}
        <section className="rounded-3xl bg-base-200/70 p-5 sm:p-8 lg:p-10">
          <div className="mb-8">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
              Local Price Guide
            </span>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Estimated Price in Dhaka
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-base-content/60">
              Compare the approximate cost of enjoying this meal across
              different dining options in Dhaka.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {priceItems.map((item, index) => (
              <div
                key={item.label}
                className={`rounded-2xl border bg-base-100 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  index === 2
                    ? "border-emerald-500/50 shadow-lg shadow-emerald-500/5"
                    : "border-base-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{item.icon}</span>

                  {index === 2 && (
                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600">
                      Premium
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-lg font-bold">{item.label}</h3>

                <p className="mt-1 text-xs text-base-content/50">
                  {item.description}
                </p>

                <p className="mt-5 text-2xl font-bold text-emerald-600">
                  {item.value || "Not available"}
                </p>

                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-base-300">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${(index + 1) * 33.33}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs leading-5 text-base-content/50">
            Note: These are approximate market estimates and actual prices may
            vary depending on location, restaurant and portion size.
          </p>
        </section>

        {/* Alternative Names */}
        <section>
          <div className="mb-6">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
              Also Known As
            </span>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Alternative Names
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            {food.alternative_names?.map((name) => (
              <span
                key={name}
                className="rounded-full border border-base-300 bg-base-200/60 px-4 py-3 text-sm text-base-content/70 transition hover:border-emerald-500/50 hover:text-emerald-600"
              >
                {name}
              </span>
            ))}
          </div>
        </section>

        {/* Origin & Cuisine */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-base-300 p-6 sm:p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-2xl">
              🌍
            </div>
            <h3 className="text-xl font-bold">Cuisine & Flavor</h3>
            <p className="mt-4 text-sm leading-7 text-base-content/65">
              {food.cuisine}
            </p>
          </div>

          <div className="rounded-3xl border border-base-300 p-6 sm:p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-2xl">
              🍃
            </div>
            <h3 className="text-xl font-bold">Food Background</h3>
            <p className="mt-4 text-sm leading-7 text-base-content/65">
              {food.origin_and_popularity}
            </p>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="relative overflow-hidden rounded-3xl bg-[#10251d] px-6 py-12 text-center text-white sm:px-10 sm:py-16">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
          <div className="relative">
            <span className="text-4xl">🥗</span>
            <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
              Discover More Delicious Meals
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/60">
              Explore our food collection and find your next favorite dish made
              with fresh and delicious ingredients.
            </p>

            <Link
              href="/foods"
              className="btn mt-7 border-0 bg-emerald-500 px-8 text-white hover:bg-emerald-400"
            >
              Explore All Foods
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
};

export default FoodDetails;
