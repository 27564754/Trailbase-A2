import { DateInput, Edit, NumberInput, SimpleForm, TextInput } from 'react-admin';

export const AuthorEdit = () => (
    <Edit>
        <SimpleForm>
            <TextInput source="id" />
            <TextInput source="AuthorName" />
            <TextInput source="AuthorSurname" />
            <TextInput source="AuthorBio" />
            <DateInput source="AuthorDOB" />
            <DateInput source="DateOfDeath" />
            <TextInput source="ProfilePicture" />
            <TextInput source="Nationality" />
            <NumberInput source="AverageRating" />
            <TextInput source="Pronouns" />
            <NumberInput source="FollowerCount" />
        </SimpleForm>
    </Edit>
);