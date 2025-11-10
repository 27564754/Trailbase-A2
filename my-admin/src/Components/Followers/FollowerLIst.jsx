import { DataTable, DateField, List } from 'react-admin';

export const FollowerList = () => (
    <List>
        <DataTable>
            <DataTable.Col source="id" />
            <DataTable.NumberCol source="FollowED_ID" />
            <DataTable.NumberCol source="FollowER_ID" />
            <DataTable.Col source="FollowerDate">
                <DateField source="FollowerDate" />
            </DataTable.Col>
            <DataTable.Col source="RequestStatus" />
        </DataTable>
    </List>
);