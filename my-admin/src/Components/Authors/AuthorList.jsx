import { DataTable, DateField, List } from 'react-admin';

export const AuthorList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="AuthorName" />
            <DataTable.Col source="AuthorSurname" />
            <DataTable.Col source="AuthorBio" />
            <DataTable.Col source="AuthorDOB">
                <DateField source="AuthorDOB" />
            </DataTable.Col>
            <DataTable.Col source="DateOfDeath">
                <DateField source="DateOfDeath" />
            </DataTable.Col>
            <DataTable.Col source="ProfilePicture" />
            <DataTable.Col source="Nationality" />
            <DataTable.NumberCol source="AverageRating" />
            <DataTable.Col source="Pronouns" />
            <DataTable.NumberCol source="FollowerCount" />
        </DataTable>
    </List>
);