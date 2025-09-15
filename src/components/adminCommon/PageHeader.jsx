import { Box, Typography, Button, Chip, Stack } from "@mui/material";

const PageHeader = ({ title, subtitle, rightSection }) => {
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="space-between"
      borderBottom="1px solid #e0e0e0"
      pb={2}
      mb={3}
    >
      <Box>
        <Typography variant="h6" fontWeight="600" color="text.primary">
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>

      <Stack direction="row" spacing={2} alignItems="center">
        {rightSection}
      </Stack>
    </Box>
  );
};

export default PageHeader;
