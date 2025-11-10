import { DateInput, Create, NumberInput, SimpleForm, TextInput } from 'react-admin';

export const ReviewCreate = () => (
    <Create>
        <SimpleForm>
            <TextInput source="id" />
            <DateInput source="PublicationDate" />
            <TextInput source="ReviewTitle" />
            <NumberInput source="ReviewRating" />
            <TextInput source="ReviewBody" />
            <NumberInput source="ReviewLength" />
            <NumberInput source="LikeCount" />
            <NumberInput source="CommentCount" />
            <NumberInput source="ISBN" />
            <NumberInput source="UserID" />
        </SimpleForm>
    </Create>
);