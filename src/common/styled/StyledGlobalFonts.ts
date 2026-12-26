import { createGlobalStyle } from "styled-components";
import { poppins } from "../../utils/fonts/fonts";
import { theme } from "../../utils/theme";

export const StyledGlobalFonts = createGlobalStyle`
  ${poppins.regular}
  ${poppins.medium}

  body {
    font-family: ${theme.typography.fontFamily};
  }
`;
