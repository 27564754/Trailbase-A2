import { DataTable, DateField, List } from 'react-admin';

export const ProfileList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.Col source="UserName" />
            <DataTable.Col source="EmailAddress" />
            <DataTable.Col source="FirstName" />
            <DataTable.Col source="Surname" />
            <DataTable.Col source="Country" />
            <DataTable.Col source="UserDOB">
                <DateField source="UserDOB" />
            </DataTable.Col>
            <DataTable.Col source="Pronouns" />
            <DataTable.Col source="ReviewerRating" />
            <DataTable.Col source="Bio" />
            <DataTable.Col source="PrivacyStatus" />
            <DataTable.Col source="User_ID" />
            <DataTable.Col source="ProfilePicture" />
            <DataTable.Col source="Role" />
        </DataTable>
    </List>
);