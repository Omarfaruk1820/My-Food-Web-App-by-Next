import Image from "next/image";
import Link from "next/link";

const FoodCard = ({ item }) => {
  const {
    id,
    dish_name,
    price,
    image_link,
    category,
    rating,
    cuisine,
    origin_and_popularity,
  } = item;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-emerald-500/40 hover:shadow-xl">
      {/* Food Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-base-200">
        <Image
          src={image_link}
          alt={dish_name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-70" />

        {/* Category Badge */}
        <div className="absolute left-4 top-4">
          <span className="rounded-full border border-white/30 bg-black/45 px-3 py-1.5 text-xs font-semibold capitalize text-white shadow backdrop-blur-md">
            {category || "Fresh Food"}
          </span>
        </div>

        {/* Rating Badge */}
        {rating != null && (
          <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-sm font-bold text-gray-900 shadow-md">
            <span className="text-amber-500">★</span>
            {rating}
          </div>
        )}

        {/* Price Badge */}
        <div className="absolute bottom-4 left-4 rounded-xl border border-white/20 bg-black/50 px-4 py-2 text-white shadow-lg backdrop-blur-md">
          <p className="text-[10px] font-medium uppercase tracking-wider text-white/70">
            Starting from
          </p>
          <p className="text-xl font-bold">৳{price}</p>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Cuisine */}
        {cuisine && (
          <p className="mb-2 line-clamp-1 text-xs font-bold uppercase tracking-wider text-emerald-600">
            {cuisine}
          </p>
        )}

        {/* Food Name */}
        <h2 className="line-clamp-2 min-h-[3.5rem] text-lg font-bold leading-7 text-base-content transition-colors group-hover:text-emerald-600 sm:text-xl">
          {dish_name}
        </h2>

        {/* Description */}
        <p className="mt-3 line-clamp-2 min-h-12 text-sm leading-6 text-base-content/60">
          {origin_and_popularity ||
            "Discover this delicious meal, prepared with carefully selected ingredients."}
        </p>

        {/* Divider */}
        <div className="my-5 border-t border-base-300" />

        {/* Food Info */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-base-content/60">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
              🌿
            </span>
            <span>Quality Ingredients</span>
          </div>

          <span className="text-xs font-medium text-base-content/40">
            #{id}
          </span>
        </div>

        {/* Actions */}
        <div className="mt-auto grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href={`/foods/${id}`}
            className="btn min-h-11 border-0 bg-emerald-600 text-white shadow-sm transition-all hover:bg-emerald-700"
          >
            View Details
            <span aria-hidden="true">→</span>
          </Link>

          <button
            type="button"
            disabled
            title="Ordering functionality is not available yet"
            className="btn min-h-11 border border-base-300 bg-base-200 text-base-content/50"
          >
            Coming Soon
          </button>
        </div>
      </div>
    </article>
  );
};

export default FoodCard;
