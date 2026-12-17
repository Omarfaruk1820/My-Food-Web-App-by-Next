import { Suspense } from "react";

import Postdetails from "../[postId]/postdetails";
const PostId = ({ data }) => {
  return (
    <div>
      <Suspense
        fallback={
          <div>
            <h className="text-3xl">Post data loading...</h>
          </div>
        }
      >
        <Postdetails data={data}></Postdetails>
      </Suspense>
    </div>
  );
};

export default PostId;
