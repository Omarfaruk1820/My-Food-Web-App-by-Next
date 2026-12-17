import { Suspense } from "react";
import FoodDetails from "../[foodId]/FoodDetails";

const FoodById = ({ params }) => {
  return (
    <div>
      <Suspense fallback={<div>Food Loading...</div>}>
        <FoodDetails params={params}></FoodDetails>
      </Suspense>
    </div>
  );
};

export default FoodById;
