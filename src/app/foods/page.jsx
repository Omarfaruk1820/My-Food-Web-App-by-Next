import FoodCard from "../../components/FoodCard";

const Foods = async () => {
  const res = await fetch(
    "https://phi-lab-server.vercel.app/api/v1/lab/foods",
    { cache: "force-cache" },
  );
  if (!res.ok) {
    throw new Error("Failed to fetch food data");
  }
  const food = await res.json();
  const data = food.data;

  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
            Our Food Collection
          </span>

          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
            Discover Delicious Foods
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-base-content/60 sm:text-base">
            Explore our collection of delicious meals prepared with fresh
            ingredients and amazing flavors.
          </p>
        </div>

        {/* Responsive Food Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
          {data?.map((item) => (
            <FoodCard key={item.id} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Foods;
