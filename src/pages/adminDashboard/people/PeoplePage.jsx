import { useState } from "react";
import { Box, TextField, MenuItem, Grid } from "@mui/material";
import PageHeader from "../../../components/adminCommon/PageHeader"
import PeopleList from "./PeopleList";

const sampleData = [
  {
    id: 1,
    name: "Ahmed Hassan",
    email: "ahmed@example.com",
    phone: "+92 300 1234567",
    location: "Karachi, Pakistan",
    type: "customer",
    addedOn: "2024-01-15"
  },
  {
    id: 2,
    name: "Sara Ahmed",
    email: "sara@example.com",
    phone: "+92 345 1111111",
    location: "Faisalabad, Pakistan",
    type: "customer",
    addedOn: "2024-01-25"
  },
  {
    id: 3,
    name: "Vendor Example",
    email: "vendor@example.com",
    phone: "+92 311 9999999",
    location: "Lahore, Pakistan",
    type: "vendor",
    addedOn: "2024-02-05"
  },
  {
    id: 4,
    name: "Contact Person",
    email: "contact@example.com",
    phone: "+92 322 8888888",
    location: "Islamabad, Pakistan",
    type: "contact",
    addedOn: "2024-02-10"
  }
];

const PeoplePage = () => {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Filtered data
  const filteredData = sampleData.filter((p) => {
    const matchesType = filter === "all" || p.type === filter;
    const matchesSearch =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase()) ||
      p.phone.includes(search);
    return matchesType && matchesSearch;
  });

  return (
    <Box>
      <PageHeader
        title="People"
        subtitle="Manage customers, vendors, and contacts"
        rightSection={
          <Box display="flex" gap={2}>
            {/* Live Chip */}
            <span style={{ color: "green", fontWeight: "500" }}>● Live</span>

            {/* Add Button */}
            <button
              style={{
                backgroundColor: "#1976d2",
                color: "white",
                border: "none",
                padding: "6px 12px",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              + Add Person
            </button>
          </Box>
        }
      />

      {/* Search & Filter */}
      <Box display="flex" gap={2} mb={3}>
        <TextField
          placeholder="Search by name, email, or phone..."
          variant="outlined"
          size="small"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <TextField
          select
          label="Filter"
          size="small"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <MenuItem value="all">All</MenuItem>
          <MenuItem value="customer">Customers</MenuItem>
          <MenuItem value="vendor">Vendors</MenuItem>
          <MenuItem value="contact">Contacts</MenuItem>
        </TextField>
      </Box>

      {/* List */}
      <PeopleList data={filteredData} />
    </Box>
  );
};

export default PeoplePage;
