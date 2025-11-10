import { DateInput, Create, NumberInput, SimpleForm, TextInput } from 'react-admin';

export const AuthorCreate = () => (
    <Create>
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
    </Create>
);