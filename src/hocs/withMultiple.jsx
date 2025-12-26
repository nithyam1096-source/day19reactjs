import withLogger from "./withLogger";
import withStyle from "./withStyle";

const withMultiple = (Component) => {
  return withLogger(withStyle(Component));
};

export default withMultiple;