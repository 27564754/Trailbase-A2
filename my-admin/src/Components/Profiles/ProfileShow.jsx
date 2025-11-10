import { DateField, Show, SimpleShowLayout, TextField } from 'react-admin';

export const ProfileShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="UserName" />
            <TextField source="EmailAddress" />
            <TextField source="FirstName" />
            <TextField source="Surname" />
            <TextField source="Country" />
            <DateField source="UserDOB" />
            <TextField source="Pronouns" />
            <TextField source="ReviewerRating" />
            <TextField source="Bio" />
            <TextField source="PrivacyStatus" />
            <TextField source="User_ID" />
            <TextField source="ProfilePicture" />
            <TextField source="Role" />
        </SimpleShowLayout>
    </Show>
);