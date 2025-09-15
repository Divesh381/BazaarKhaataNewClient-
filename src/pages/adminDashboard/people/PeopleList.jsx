import { Grid } from "@mui/material";
import PeopleCard from "./PeopleCard";

const PeopleList = ({ data }) => {
  return (
    <Grid container spacing={3}>
      {data.map((person) => (
        <Grid item xs={12} sm={6} md={4} key={person.id}>
          <PeopleCard person={person} />
        </Grid>
      ))}
    </Grid>
  );
};

export default PeopleList;
