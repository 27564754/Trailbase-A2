import { DataTable, List, ReferenceField } from 'react-admin';

export const Book_shelfList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="user_id">
                <ReferenceField source="user_id" reference="users" />
            </DataTable.Col>
            <DataTable.Col source="title" />
            <DataTable.Col source="description" />
            <DataTable.Col source="cover_image_url" />
            <DataTable.Col source="theme" />
            <DataTable.Col source="colour" />
            <DataTable.Col source="privacy_setting" />
            <DataTable.NumberCol source="date_created" />
        </DataTable>
    </List>
);