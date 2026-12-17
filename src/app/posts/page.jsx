import Link from "next/link";

const Posts = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    cache: "force-cache",
  });

  if (!res.ok) {
    throw new error("fail to fatch post data");
  }
  const postData = await res.json();
  console.log("here show the post data", postData);
  return (
    <div>
      <h2 className="text-2xl">
        This is the post data show here:::{postData.length}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {postData.map((item) => (
            <div key={item.id}>
              <div className="card bg-base-100  shadow-sm">
                <figure>
                  <img
                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                    alt="Shoes"
                  />
                </figure>
                <div className="card-body">
                  <h2 className="card-title">
                    Card Title
                    <div className="badge badge-secondary">NEW</div>
                  </h2>
                  <p>
                    A card component has a figure, a body part, and inside body
                    there are title and actions parts
                  </p>
                  <div className="card-actions justify-end">
                    <div className="badge badge-outline">Fashion</div>

                    <button className="btn btn-primary">
                      {" "}
                      <Link href={`/posts/${item.id}`}>View Details</Link>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </h2>
    </div>
  );
};

export default Posts;
