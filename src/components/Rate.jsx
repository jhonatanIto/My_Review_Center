import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";
function Rate(props) {
  const [rating, setRating] = useState(props.value);
  useEffect(() => {
    setRating(props.value);
  }, [props.value]);

  const { setRate } = props;

  return (
    <div className="cursor-pointer mt-1.5 text-2xl  flex">
      {[...Array(5)].map((star, index) => {
        const currentRate = index + 1;
        return (
          <div key={currentRate}>
            <label>
              <input
                className="hidden"
                type="radio"
                name={currentRate}
                value={currentRate}
                onClick={() => {
                  if (props.disabled) return;
                  setRating(currentRate);
                  setRate(currentRate);
                }}
              />
              <FaStar
                size={25}
                color={currentRate <= rating ? "yellow" : "grey"}
              />
            </label>
          </div>
        );
      })}
    </div>
  );
}

export default Rate;
