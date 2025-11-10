import { DateInput, Create, SimpleForm, TextInput } from 'react-admin';

export const ProfileCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="UserName" />
            <TextInput source="EmailAddress" />
            <TextInput source="FirstName" />
            <TextInput source="Surname" />
            <TextInput source="Country" />
            <DateInput source="UserDOB" />
            <TextInput source="Pronouns" />
            <TextInput source="ReviewerRating" />
            <TextInput source="Bio" />
            <TextInput source="PrivacyStatus" />
            <TextInput source="User_ID" />
            <TextInput source="ProfilePicture" />
            <TextInput source="Role" />
        </SimpleForm>
    </Create>
);