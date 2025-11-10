import { Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import {
  List,
  useListContext,
  useRedirect,
  Show,
  SimpleShowLayout,
  TextField,
  NumberField,
  DateField,
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
  DateInput,
  Create,
} from "react-admin";
import { Card, CardContent, Typography } from "@mui/material";

import React, { useState } from 'react';
import { useGetIdentity } from 'react-admin';
import { useNavigate } from 'react-router-dom';

//Bookcard
const BookCard = ({ record }) => {
  const redirect = useRedirect();

  if (!record) return null;

  return (
    <Card
      onClick={() => redirect("show", "Books", record.id)}
      sx={{
        cursor: "pointer",
        borderRadius: 2,
        overflow: "hidden",
        boxShadow: 3,
        transition: "0.2s",
        "&:hover": { boxShadow: 6, transform: "scale(1.03)" },
      }}
    >
      <img
        src={record.CoverImage}
        alt={record.BookTitle}
        style={{ width: "100%", height: 280, objectFit: "cover", display: "block" }}
        onError={(e) => { e.target.src = "/default-cover.jpg"; }}
      />
      <CardContent>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={(e) => {
            e.stopPropagation();
            redirect('/user_book/create?book_id=' + record.id);
          }}
        >
          Add to Shelf
        </Button>
        <Typography variant="subtitle1" noWrap>{record.BookTitle}</Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {record.BookLanguage} • {record.AverageRating ?? "N/A"} ★
        </Typography>
      </CardContent>
    </Card>
  );
};

 

export const BookList = () => (
  <List pagination={false} perPage={100}>
    <BookGrid />
  </List>
);

// Alternative Grid View for Books with Search Functionality


const BookGrid = () => {
  const { data, isLoading } = useListContext();
  const [search, setSearch] = useState(""); // local state for search

  if (isLoading) return <p>Loading...</p>;
  if (!data) return null;

  // Filter books by title using local state
  const filtered = data.filter((book) =>
    book.BookTitle.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        backgroundColor: "#C8D5BC",
        padding: "20px",
        minHeight: "100vh",
      }}
    >
      {/* Search bar */}
      <input
        type="text"
        placeholder="Search books by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          padding: "10px 15px",
          width: "300px",
          borderRadius: "8px",
          border: "1px solid #7A956B",
          marginBottom: "20px",
          fontSize: "16px",
        }}
      />

      {/* Book cards grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {filtered.length > 0 ? (
          filtered.map((record) => <BookCard key={record.id} record={record} />)
        ) : (
          <p>No books found matching "{search}"</p>
        )}
      </div>
    </div>
  );
};


