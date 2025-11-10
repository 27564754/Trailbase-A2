
import { DateField, NumberField, Show, SimpleShowLayout, TextField } from 'react-admin';

export const AuthorShow = () => (
    <Show>
        <SimpleShowLayout>
            <TextField source="id" />
            <TextField source="AuthorName" />
            <TextField source="AuthorSurname" />
            <TextField source="AuthorBio" />
            <DateField source="AuthorDOB" />
            <DateField source="DateOfDeath" />
            <TextField source="ProfilePicture" />
            <TextField source="Nationality" />
            <NumberField source="AverageRating" />
            <TextField source="Pronouns" />
            <NumberField source="FollowerCount" />
        </SimpleShowLayout>
    </Show>
);