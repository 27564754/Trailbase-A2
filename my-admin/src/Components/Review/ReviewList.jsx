

import { DataTable, DateField, List } from 'react-admin';

export const ReviewList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="PublicationDate">
                <DateField source="PublicationDate" />
            </DataTable.Col>
            <DataTable.Col source="ReviewTitle" />
            <DataTable.NumberCol source="ReviewRating" />
            <DataTable.Col source="ReviewBody" />
            <DataTable.NumberCol source="ReviewLength" />
            <DataTable.NumberCol source="LikeCount" />
            <DataTable.NumberCol source="CommentCount" />
            <DataTable.NumberCol source="ISBN" />
            <DataTable.NumberCol source="UserID" />
        </DataTable>
    </List>
);