import {
    Card,
    CardContent,
    Typography,
    Avatar,
    Box,
    IconButton,
    Chip
  } from "@mui/material";
  import { Visibility, Edit, Delete } from "@mui/icons-material";
  
  const PeopleCard = ({ person }) => {
    return (
      <Card variant="outlined" sx={{ borderRadius: 2 }}>
        <CardContent>
          {/* Avatar + Name */}
          <Box display="flex" alignItems="center" gap={2} mb={1}>
            <Avatar>{person.name[0] + person.name.split(" ")[1][0]}</Avatar>
            <Box>
              <Typography fontWeight="600">{person.name}</Typography>
              <Chip
                label={person.type}
                color={
                  person.type === "customer"
                    ? "success"
                    : person.type === "vendor"
                    ? "primary"
                    : "default"
                }
                size="small"
              />
            </Box>
          </Box>
  
          {/* Details */}
          <Typography variant="body2">{person.email}</Typography>
          <Typography variant="body2">{person.phone}</Typography>
          <Typography variant="body2">{person.location}</Typography>
          <Typography variant="caption" color="text.secondary">
            Added {new Date(person.addedOn).toLocaleDateString()}
          </Typography>
  
          {/* Actions */}
          <Box mt={1} display="flex" gap={1}>
            <IconButton size="small">
              <Visibility fontSize="small" />
            </IconButton>
            <IconButton size="small">
              <Edit fontSize="small" />
            </IconButton>
            <IconButton size="small" color="error">
              <Delete fontSize="small" />
            </IconButton>
          </Box>
        </CardContent>
      </Card>
    );
  };
  
  export default PeopleCard;
  