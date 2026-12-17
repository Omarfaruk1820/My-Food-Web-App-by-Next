import { notFound } from "next/navigation";

const Postdetails = async ({ params }) => {
  // Step 1: Get dynamic post ID
  const { postId } = await params;

  // Step 2: Fetch specific post from API
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${postId}`,
    {
      cache: "force-cache",
    },
  );

  // Step 3: Handle API errors
  if (!res.ok) {
    if (res.status === 404) {
      notFound();
    }

    throw new Error("Failed to fetch post data");
  }

  // Step 4: Convert response into JSON
  const postData = await res.json();

  // Step 5: Display post data
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{postData.title}</h1>

      <p className="text-gray-600">{postData.body}</p>

      <p className="mt-4 text-sm">Post ID: {postData.id}</p>
    </div>
  );
};

export default Postdetails;
