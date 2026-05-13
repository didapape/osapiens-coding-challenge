import React from "react";
import { useTranslation } from "react-i18next";
import { MenuItem, Select, FormControl, InputBase, styled, Box } from "@mui/material";

const StyledInput = styled(InputBase)(({ theme }) => ({
  color: theme.palette.common.white,
  "& .MuiInputBase-input": {
    padding: theme.spacing(1),
    fontSize: "0.875rem",
    fontWeight: 500,
  },
}));

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const handleChange = (event: any) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <Box sx={{ display: "flex", alignItems: "center", mr: 2 }}>
      <FormControl variant="standard" size="small">
        <Select
          value={i18n.language}
          onChange={handleChange}
          input={<StyledInput />}
          sx={{
            "& .MuiSelect-icon": { color: "white" },
          }}
        >
          <MenuItem value="en">EN</MenuItem>
          <MenuItem value="de">DE</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default LanguageSwitcher;
